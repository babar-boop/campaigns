import { headers } from "next/headers";

/**
 * Resolves the active site origin dynamically:
 * 1. Explicit env override (`NEXT_PUBLIC_SITE_URL` or `SITE_URL`) when configured.
 * 2. Incoming request `x-forwarded-host` / `host` header (automatically resolves
 *    to http://localhost:3000 locally and the active domain when deployed).
 * 3. Vercel system environment URL fallback (`VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`).
 * 4. Local development fallback (`http://localhost:3000`).
 */
export async function getBaseUrl(): Promise<string> {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/+$/, "");
  }

  try {
    const h = await headers();
    const forwardedHost = h.get("x-forwarded-host")?.split(",")[0]?.trim();
    const host = forwardedHost || h.get("host")?.trim();
    if (host) {
      const isLocal =
        host.startsWith("localhost") ||
        host.startsWith("127.0.0.1") ||
        host.startsWith("192.168.") ||
        host.startsWith("10.");
      const proto =
        h.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
        (isLocal ? "http" : "https");
      return `${proto}://${host}`.replace(/\/+$/, "");
    }
  } catch {
    // Request headers are unavailable outside a request context.
  }

  const vercelUrl =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    const clean = vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "");
    return `https://${clean}`;
  }

  return "http://localhost:3000";
}

