import { checkDatabaseSync, loadEnvFiles } from "../src/lib/db/sync";

loadEnvFiles();

async function run() {
  const report = await checkDatabaseSync();
  console.log("[uidex:sync:check]", JSON.stringify(report, null, 2));
  if (!report.inSync) {
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error(
    "[uidex:sync:check] Failed:",
    err instanceof Error ? err.message : err
  );
  process.exit(1);
});

