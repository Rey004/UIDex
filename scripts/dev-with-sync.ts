import { spawn, spawnSync } from "node:child_process";
import { loadEnvFiles } from "../src/lib/db/sync";

loadEnvFiles();

const hasLocal = Boolean(process.env.MONGODB_URI_LOCAL?.trim());
const hasProd = Boolean(process.env.MONGODB_URI_PRODUCTION?.trim());

if (hasLocal && hasProd) {
  console.log("[uidex:dev] Running pre-dev database sync check...");
  const syncRes = spawnSync(
    "npx",
    ["tsx", "scripts/sync-database.ts", "--if-stale", "--allow-offline"],
    {
      stdio: "inherit",
      shell: true,
    }
  );
  if (syncRes.status !== 0) {
    console.warn(
      "[uidex:dev] Pre-dev sync exited non-zero; continuing with existing local database."
    );
  }
} else {
  console.log(
    "[uidex:dev] Tip: Set MONGODB_URI_LOCAL and read-only MONGODB_URI_PRODUCTION in .env.local to enable automatic local sync."
  );
}

const nextProc = spawn("npx", ["next", "dev"], {
  stdio: "inherit",
  shell: true,
});

nextProc.on("exit", (code) => {
  process.exit(code ?? 0);
});

