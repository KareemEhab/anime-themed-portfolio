const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public address of the site. Set NEXT_PUBLIC_SITE_URL when hosting outside Vercel. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (host ? `https://${host}` : "http://localhost:3000");
