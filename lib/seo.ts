/**
 * Public site URL, used for canonical links, sitemap and social cards.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://pawly.com) in production.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

/** Routes listed in the sitemap, with their relative importance. */
export const ROUTES = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/features", priority: 0.9, changeFrequency: "monthly" },
  { path: "/pets", priority: 0.8, changeFrequency: "monthly" },
  { path: "/app-screens", priority: 0.8, changeFrequency: "monthly" },
  { path: "/demo", priority: 0.7, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.8, changeFrequency: "monthly" },
  { path: "/vets", priority: 0.7, changeFrequency: "monthly" },
  { path: "/stories", priority: 0.6, changeFrequency: "monthly" },
] as const;
