/**
 * The public origin of the site, or undefined if none is configured.
 *
 * No domain is assumed. It comes from, in order:
 *   1. NEXT_PUBLIC_SITE_URL, set explicitly once the domain is confirmed;
 *   2. VERCEL_PROJECT_PRODUCTION_URL, which Vercel provides for the production domain.
 * Without either, canonicals stay relative, the sitemap is empty, and structured data omits URLs.
 */
export function getSiteUrl(): string | undefined {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const raw = explicit || (vercel ? `https://${vercel}` : undefined);
  if (!raw) return undefined;
  try {
    return new URL(raw).origin;
  } catch {
    return undefined;
  }
}

/** Absolute URL for a site path, or undefined when no site URL is configured. */
export function absoluteUrl(path: string): string | undefined {
  const base = getSiteUrl();
  return base ? new URL(path, base).toString() : undefined;
}
