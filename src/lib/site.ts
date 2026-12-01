/**
 * Canonical public site URL used across metadata, robots.txt, sitemap.xml, and structured data.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://devanshguptaportfolio.vercel.app"
).replace(/\/$/, "");
