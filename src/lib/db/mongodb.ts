import { MongoClient, type Db, type Collection, type Document } from "mongodb";

declare global {
  var __mongoClientPromise: Promise<MongoClient> | undefined;
  var __mongoIndexesReady: Promise<void> | undefined;
}

export function resolveRuntimeMongoConfig(): {
  uri: string;
  dbName: string;
  target: "local" | "primary";
} {
  const isDev = process.env.NODE_ENV !== "production";
  const localUri = process.env.MONGODB_URI_LOCAL?.trim();
  const primaryUri = process.env.MONGODB_URI?.trim();

  if (isDev && localUri) {
    return {
      uri: localUri,
      dbName:
        process.env.MONGODB_DB_LOCAL?.trim() ||
        process.env.MONGODB_DB?.trim() ||
        "uidex",
      target: "local",
    };
  }

  if (!primaryUri) {
    throw new Error(
      "MONGODB_URI (or MONGODB_URI_LOCAL in development) environment variable is missing. Configure it in .env.local."
    );
  }

  return {
    uri: primaryUri,
    dbName: process.env.MONGODB_DB?.trim() || "uidex",
    target: "primary",
  };
}

function getMongoUri(): string {
  return resolveRuntimeMongoConfig().uri;
}

function getDbName(): string {
  return resolveRuntimeMongoConfig().dbName;
}

async function getClient(): Promise<MongoClient> {
  if (!globalThis.__mongoClientPromise) {
    const client = new MongoClient(getMongoUri(), {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
    globalThis.__mongoClientPromise = client.connect();
  }
  return globalThis.__mongoClientPromise;
}

async function ensureIndexes(db: Db): Promise<void> {
  if (!globalThis.__mongoIndexesReady) {
    globalThis.__mongoIndexesReady = (async () => {
      const libraries = db.collection("libraries");
      await Promise.all([
        libraries.createIndex({ slug: 1 }, { unique: true }),
        libraries.createIndex({ normalizedUrl: 1 }, { unique: true }),
        libraries.createIndex({ status: 1, featured: -1, createdAt: -1 }),
        libraries.createIndex({ status: 1, popularityScore: -1, views: -1 }),
        libraries.createIndex({ categories: 1 }),
        libraries.createIndex({ frameworks: 1 }),
        libraries.createIndex({ styling: 1 }),
        libraries.createIndex({ pricing: 1 }),
        libraries.createIndex({ tags: 1 }),
        libraries.createIndex(
          { name: "text", tagline: "text", description: "text" },
          { weights: { name: 10, tagline: 4, description: 2 } }
        ),
      ]);

      const submissions = db.collection("submissions");
      await Promise.all([
        submissions.createIndex({ status: 1, createdAt: -1 }),
        submissions.createIndex({ normalizedUrl: 1 }),
      ]);

      const skills = db.collection("skills");
      await Promise.all([
        skills.createIndex({ slug: 1 }, { unique: true }),
        skills.createIndex({ status: 1, category: 1, updatedAt: -1 }),
        skills.createIndex({ tags: 1 }),
        skills.createIndex({ compatibility: 1 }),
        skills.createIndex(
          { name: "text", description: "text", tags: "text", instructions: "text" },
          { weights: { name: 10, tags: 5, description: 3, instructions: 1 } }
        ),
      ]);
    })();
  }
  return globalThis.__mongoIndexesReady;
}

export async function getDb(): Promise<Db> {
  const client = await getClient();
  const db = client.db(getDbName());
  await ensureIndexes(db);
  return db;
}

export type CollectionName =
  | "libraries"
  | "submissions"
  | "skills"
  | "sync_meta";

export async function getCollection<T extends Document>(
  name: CollectionName
): Promise<Collection<T>> {
  const db = await getDb();
  return db.collection<T>(name);
}
