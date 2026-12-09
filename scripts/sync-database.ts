import { loadEnvFiles, syncProductionToLocal } from "../src/lib/db/sync";

loadEnvFiles();

async function run() {
  const args = new Set(process.argv.slice(2));
  const allowOffline = args.has("--allow-offline");
  const ifStale = args.has("--if-stale");

  if (
    ifStale &&
    (!process.env.MONGODB_URI_LOCAL || !process.env.MONGODB_URI_PRODUCTION)
  ) {
    console.log(
      "[uidex:sync] Separate MONGODB_URI_LOCAL / MONGODB_URI_PRODUCTION not configured; skipping auto-sync."
    );
    return;
  }

  const summary = await syncProductionToLocal({
    allowOffline,
    ifStaleMs: ifStale ? 10 * 60 * 1000 : undefined,
    batchSize: 50,
  });

  if (summary.offlineFallback) {
    console.warn(`[uidex:sync] ${summary.message}`);
    return;
  }

  if (summary.message) {
    console.log(`[uidex:sync] ${summary.message}`);
    return;
  }

  console.log(
    `[uidex:sync] Complete (${summary.lastSyncedAt}): libraries inserted=${summary.inserted}, updated=${summary.updated}, skipped=${summary.skipped}, deactivated=${summary.deactivated}`
  );
}

run().catch((err) => {
  console.error("[uidex:sync] Failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});

