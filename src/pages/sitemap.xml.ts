import type { APIRoute } from "astro";
import { papers } from "../data/papers";
import { SITE } from "../data/site";

const staticPaths = [
  "/",
  "/research/",
  "/ideas/",
  "/publications/",
  "/teaching/",
  "/cv/",
  "/zh/",
  "/bankruptcy-mm/",
];

export const GET: APIRoute = () => {
  const urls = [
    ...staticPaths,
    ...papers.map((p) => `/research/${p.slug}/`),
  ]
    .map(
      (path) =>
        `  <url>\n    <loc>${new URL(path, SITE.url).toString()}</loc>\n    <lastmod>${SITE.lastUpdated}</lastmod>\n  </url>`,
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
