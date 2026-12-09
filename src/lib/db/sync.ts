import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { MongoClient, type Document } from "mongodb";

export interface SyncSummary {
  inserted: number;
  updated: number;
  skipped: number;
  deactivated: number;
  lastSyncedAt: string;
  offlineFallback?: boolean;
  message?: string;
}

export interface SyncCheckReport {
  configured: boolean;
  localTarget: string;
  productionPublishedCount: number;
  localPublishedCount: number;
  localDraftOrArchivedCount: number;
  missingLocally: string[];
  outdatedLocally: string[];
  unpublishedOnProdStillActiveLocally: string[];
  lastSyncedAt: string | null;
  inSync: boolean;
}

const LOCK_PATH = path.join(os.tmpdir(), "uidex-db-sync.lock");
const LOCK_STALE_MS = 5 * 60 * 1000;

export function loadEnvFiles(): void {
  for (const filename of [".env.local", ".env"]) {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) continue;
    const content = fs.readFileSync(filePath, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

function normalizeMongoHostAndDb(uri: string, dbName: string): string {
  try {
    const cleaned = uri.replace(/^mongodb(\+srv)?:\/\//, "https://");
    const parsed = new URL(cleaned);
    return `${parsed.host.toLowerCase()}/${dbName.toLowerCase()}`;
  } catch {
    return `${uri.toLowerCase()}/${dbName.toLowerCase()}`;
  }
}

export function resolveSyncConfig(): {
  localUri: string;
  localDb: string;
  prodUri: string;
  prodDb: string;
} {
  const localUri = process.env.MONGODB_URI_LOCAL?.trim() || "";
  const prodUri = process.env.MONGODB_URI_PRODUCTION?.trim() || "";
  const localDb =
    process.env.MONGODB_DB_LOCAL?.trim() ||
    process.env.MONGODB_DB?.trim() ||
    "uidex";
  const prodDb =
    process.env.MONGODB_DB_PRODUCTION?.trim() ||
    process.env.MONGODB_DB?.trim() ||
    "uidex";

  if (!localUri) {
    throw new Error(
      "MONGODB_URI_LOCAL is missing. Refusing to sync without an explicit local database URI."
    );
  }
  if (!prodUri) {
    throw new Error(
      "MONGODB_URI_PRODUCTION is missing. Configure a read-only production URI to sync from."
    );
  }

  const localKey = normalizeMongoHostAndDb(localUri, localDb);
  const prodKey = normalizeMongoHostAndDb(prodUri, prodDb);
  if (localKey === prodKey) {
    throw new Error(
      "Safety abort: MONGODB_URI_LOCAL resolves to the same cluster/database as MONGODB_URI_PRODUCTION."
    );
  }

  const isLocalHost =
    localUri.includes("127.0.0.1") || localUri.includes("localhost");
  if (!isLocalHost && process.env.ALLOW_NON_LOCAL_SYNC_TARGET !== "true") {
    throw new Error(
      "Safety abort: MONGODB_URI_LOCAL must point to localhost / 127.0.0.1 to prevent writing to remote databases."
    );
  }

  return { localUri, localDb, prodUri, prodDb };
}

function acquireSyncLock(): () => void {
  if (fs.existsSync(LOCK_PATH)) {
    const stat = fs.statSync(LOCK_PATH);
    if (Date.now() - stat.mtimeMs < LOCK_STALE_MS) {
      throw new Error("Another database sync process is already running.");
    }
    fs.unlinkSync(LOCK_PATH);
  }
  fs.writeFileSync(LOCK_PATH, String(process.pid), { flag: "wx" });
  return () => {
    try {
      if (fs.existsSync(LOCK_PATH)) fs.unlinkSync(LOCK_PATH);
    } catch {
      // ignore unlock errors
    }
  };
}

function getUpdatedAtMs(doc: Document): number {
  const val = doc.updatedAt;
  if (val instanceof Date) return val.getTime();
  if (typeof val === "string") return new Date(val).getTime() || 0;
  return 0;
}

async function syncCollectionBatch(options: {
  prodClient: MongoClient;
  prodDb: string;
  localClient: MongoClient;
  localDb: string;
  collectionName: "libraries" | "skills";
  batchSize: number;
}): Promise<{
  inserted: number;
  updated: number;
  skipped: number;
  deactivated: number;
}> {
  const prodCol = options.prodClient
    .db(options.prodDb)
    .collection(options.collectionName);
  const localCol = options.localClient
    .db(options.localDb)
    .collection(options.collectionName);

  const cursor = prodCol
    .find({ status: "published" })
    .batchSize(options.batchSize);

  let inserted = 0;
  let updated = 0;
  let skipped = 0;
  let deactivated = 0;

  const activeProdSlugs = new Set<string>();
  const prodDocsCount = await prodCol.countDocuments({ status: "published" });

  for await (const prodDoc of cursor) {
    const slug = String(prodDoc.slug || "").trim();
    if (!slug) continue;
    activeProdSlugs.add(slug);

    const existing = await localCol.findOne({ slug });
    const { _id: prodId, ...rest } = prodDoc;

    if (!existing) {
      try {
        await localCol.insertOne({ _id: prodId, ...rest });
      } catch {
        // Fallback if local _id collides
        await localCol.replaceOne({ slug }, rest, { upsert: true });
      }
      inserted++;
      continue;
    }

    const prodUpdated = getUpdatedAtMs(prodDoc);
    const localUpdated = getUpdatedAtMs(existing);
    const statusChanged = existing.status !== "published";

    if (prodUpdated > localUpdated || statusChanged) {
      await localCol.updateOne(
        { _id: existing._id },
        {
          $set: {
            ...rest,
            updatedAt:
              prodDoc.updatedAt instanceof Date
                ? prodDoc.updatedAt
                : new Date(),
          },
        }
      );
      updated++;
    } else {
      skipped++;
    }
  }

  // Safely mark removed/unpublished production items as draft locally (never wipe on empty prod guard)
  if (prodDocsCount > 0) {
    const localPublished = await localCol
      .find({ status: "published" }, { projection: { _id: 1, slug: 1 } })
      .toArray();
    for (const localDoc of localPublished) {
      const slug = String(localDoc.slug || "");
      if (slug && !activeProdSlugs.has(slug)) {
        await localCol.updateOne(
          { _id: localDoc._id },
          { $set: { status: "draft", updatedAt: new Date() } }
        );
        deactivated++;
      }
    }
  }

  return { inserted, updated, skipped, deactivated };
}

export async function syncProductionToLocal(options?: {
  allowOffline?: boolean;
  ifStaleMs?: number;
  batchSize?: number;
}): Promise<SyncSummary> {
  const { localUri, localDb, prodUri, prodDb } = resolveSyncConfig();
  const batchSize = options?.batchSize ?? 50;

  const releaseLock = acquireSyncLock();
  const localClient = new MongoClient(localUri, {
    maxPoolSize: 5,
    serverSelectionTimeoutMS: 5000,
  });
  const prodClient = new MongoClient(prodUri, {
    maxPoolSize: 3,
    serverSelectionTimeoutMS: 6000,
    readPreference: "secondaryPreferred",
  });

  try {
    await localClient.connect();
    const syncMetaCol = localClient.db(localDb).collection("sync_meta");

    if (options?.ifStaleMs) {
      const meta = await syncMetaCol.findOne({ _id: "production_sync" } as Document);
      const lastMs = meta?.lastSyncedAt
        ? new Date(meta.lastSyncedAt as string | Date).getTime()
        : 0;
      if (lastMs > 0 && Date.now() - lastMs < options.ifStaleMs) {
        const localCount = await localClient
          .db(localDb)
          .collection("libraries")
          .countDocuments({ status: "published" });
        if (localCount > 0) {
          return {
            inserted: 0,
            updated: 0,
            skipped: localCount,
            deactivated: 0,
            lastSyncedAt: new Date(lastMs).toISOString(),
            message: `Local DB already synced recently (${new Date(lastMs).toISOString()}).`,
          };
        }
      }
    }

    try {
      await prodClient.connect();
    } catch (prodErr) {
      if (options?.allowOffline) {
        const meta = await syncMetaCol.findOne({ _id: "production_sync" } as Document);
        const lastSynced = meta?.lastSyncedAt
          ? new Date(meta.lastSyncedAt as string | Date).toISOString()
          : "never";
        return {
          inserted: 0,
          updated: 0,
          skipped: 0,
          deactivated: 0,
          lastSyncedAt: lastSynced,
          offlineFallback: true,
          message: `Production DB unreachable (${
            prodErr instanceof Error ? prodErr.message : "connection error"
          }). Continuing in offline local-data mode (last synced: ${lastSynced}).`,
        };
      }
      throw prodErr;
    }

    const libRes = await syncCollectionBatch({
      prodClient,
      prodDb,
      localClient,
      localDb,
      collectionName: "libraries",
      batchSize,
    });

    const nowIso = new Date().toISOString();
    const summary: SyncSummary = {
      inserted: libRes.inserted,
      updated: libRes.updated,
      skipped: libRes.skipped,
      deactivated: libRes.deactivated,
      lastSyncedAt: nowIso,
    };

    await syncMetaCol.replaceOne(
      { _id: "production_sync" } as Document,
      {
        _id: "production_sync",
        lastSyncedAt: new Date(nowIso),
        summary,
      } as Document,
      { upsert: true }
    );

    return summary;
  } finally {
    await Promise.allSettled([prodClient.close(), localClient.close()]);
    releaseLock();
  }
}

export async function checkDatabaseSync(): Promise<SyncCheckReport> {
  const { localUri, localDb, prodUri, prodDb } = resolveSyncConfig();

  const localClient = new MongoClient(localUri, {
    maxPoolSize: 3,
    serverSelectionTimeoutMS: 5000,
  });
  const prodClient = new MongoClient(prodUri, {
    maxPoolSize: 3,
    serverSelectionTimeoutMS: 6000,
    readPreference: "secondaryPreferred",
  });

  try {
    await Promise.all([localClient.connect(), prodClient.connect()]);

    const prodLibs = await prodClient
      .db(prodDb)
      .collection("libraries")
      .find({ status: "published" }, { projection: { slug: 1, updatedAt: 1 } })
      .toArray();

    const localLibs = await localClient
      .db(localDb)
      .collection("libraries")
      .find({}, { projection: { slug: 1, status: 1, updatedAt: 1 } })
      .toArray();

    const meta = await localClient
      .db(localDb)
      .collection("sync_meta")
      .findOne({ _id: "production_sync" } as Document);

    const localBySlug = new Map(localLibs.map((d) => [String(d.slug), d]));
    const prodSlugs = new Set(prodLibs.map((d) => String(d.slug)));

    const missingLocally: string[] = [];
    const outdatedLocally: string[] = [];
    const unpublishedOnProdStillActiveLocally: string[] = [];

    for (const p of prodLibs) {
      const slug = String(p.slug);
      const l = localBySlug.get(slug);
      if (!l || l.status !== "published") {
        missingLocally.push(slug);
      } else if (getUpdatedAtMs(p) > getUpdatedAtMs(l)) {
        outdatedLocally.push(slug);
      }
    }

    for (const l of localLibs) {
      const slug = String(l.slug);
      if (l.status === "published" && !prodSlugs.has(slug)) {
        unpublishedOnProdStillActiveLocally.push(slug);
      }
    }

    const localPublishedCount = localLibs.filter(
      (d) => d.status === "published"
    ).length;

    return {
      configured: true,
      localTarget: `${localDb} (${localUri.includes("127.0.0.1") ? "127.0.0.1" : "localhost"})`,
      productionPublishedCount: prodLibs.length,
      localPublishedCount,
      localDraftOrArchivedCount: localLibs.length - localPublishedCount,
      missingLocally,
      outdatedLocally,
      unpublishedOnProdStillActiveLocally,
      lastSyncedAt: meta?.lastSyncedAt
        ? new Date(meta.lastSyncedAt as string | Date).toISOString()
        : null,
      inSync:
        missingLocally.length === 0 &&
        outdatedLocally.length === 0 &&
        unpublishedOnProdStillActiveLocally.length === 0,
    };
  } finally {
    await Promise.allSettled([prodClient.close(), localClient.close()]);
  }
}

