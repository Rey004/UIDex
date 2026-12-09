interface RateWindow {
  timestamps: number[];
}

const WINDOWS = new Map<string, RateWindow>();
const MAX_REQUESTS_PER_MINUTE = 60;
const WINDOW_MS = 60_000;

export function checkMcpRateLimit(clientKey: string): {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const cutoff = now - WINDOW_MS;

  // Periodic cleanup to avoid unbounded memory growth
  if (WINDOWS.size > 2000) {
    for (const [key, entry] of WINDOWS.entries()) {
      const fresh = entry.timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) {
        WINDOWS.delete(key);
      } else {
        entry.timestamps = fresh;
      }
    }
  }

  const entry = WINDOWS.get(clientKey) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => t > cutoff);

  if (entry.timestamps.length >= MAX_REQUESTS_PER_MINUTE) {
    const oldest = entry.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + WINDOW_MS - now) / 1000)
    );
    WINDOWS.set(clientKey, entry);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  entry.timestamps.push(now);
  WINDOWS.set(clientKey, entry);

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS_PER_MINUTE - entry.timestamps.length),
    retryAfterSeconds: 0,
  };
}

