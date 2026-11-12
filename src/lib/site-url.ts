/**
 * Absolute site URL for metadata, sitemap and robots (server/build only).
 *
 * Order: NEXT_PUBLIC_SITE_URL (set this for your real domain)
 *      → Vercel production URL (provided automatically on Vercel)
 *      → Cloudflare Pages deployment URL (provided automatically on Pages)
 *      → localhost for local development.
 *
 * `npm run build` prints a warning when none of these is available
 * (see scripts/check-config.mjs).
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  const pages = process.env.CF_PAGES_URL;
  if (pages) return pages;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl().replace(/\/$/, "");
