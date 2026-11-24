/**
 * Fixed-window, in-memory limiter. On Vercel each serverless instance keeps its
 * own counter, so the effective limit is "per instance"; it blunts casual abuse
 * but is not a hard guarantee. Swap the Map for a shared store (e.g. Upstash
 * Redis) if the form is attacked.
 */
type Entry = { count: number; resetAt: number };

const hits = new Map<string, Entry>();
const MAX_KEYS = 5000;

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { ok: true } | { ok: false; retryAfterSec: number } {
  const now = Date.now();

  if (hits.size > MAX_KEYS) {
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
    if (hits.size > MAX_KEYS) hits.clear();
  }

  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }
  if (entry.count >= limit) {
    return { ok: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count += 1;
  return { ok: true };
}
