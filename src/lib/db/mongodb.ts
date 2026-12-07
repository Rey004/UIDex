import { MongoClient, type Db, type Collection, type Document } from "mongodb";

declare global {
  var __mongoClientPromise: Promise<MongoClient> | undefined;
  var __mongoIndexesReady: Promise<void> | undefined;
}

function getMongoUri(): string {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI environment variable is missing. Configure it in .env.local."
    );
  }
  return uri;
}

function getDbName(): string {
  return process.env.MONGODB_DB || "atlasui";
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

export async function getCollection<T extends Document>(
  name: "libraries" | "submissions"
): Promise<Collection<T>> {
  const db = await getDb();
  return db.collection<T>(name);
}
