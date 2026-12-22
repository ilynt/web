// Guards and field cleaning shared by the form endpoints. No app imports, so
// `pnpm test` can run it directly in Node.

export const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
/** Single-line fields end up in subjects and headers: strip control characters. */
export const line = (v: unknown, max: number) =>
  clean(typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]+/g, " ") : v, max);
export const isEmail = (v: string) => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(v);

/** Browsers send Origin with every POST; anything not from this site is refused. */
export function foreignOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host !== request.headers.get("host");
  } catch {
    return true;
  }
}

const MAX_BODY = 20_000;

/** The body as a JSON object, or null when it is too large or not an object. */
export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  if (Number(request.headers.get("content-length")) > MAX_BODY) return null;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return null;
    const value: unknown = JSON.parse(text);
    return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_TRACKED = 5000;
const hits = new Map<string, number[]>();

/** Best-effort, per-instance rate limit keyed by form and client IP. */
export function rateLimited(request: Request, form: string, now = Date.now()) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const key = `${form} ${ip}`;
  if (hits.size > MAX_TRACKED) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    if (hits.size > MAX_TRACKED) hits.clear();
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  recent.push(now);
  hits.set(key, recent);
  return false;
}
