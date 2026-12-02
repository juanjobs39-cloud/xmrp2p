import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { NEWS_LANGS, guideHere, guideLocalPath, newsIndex, newsPath } from "../lib/content";
import { PATHS, SITE_KIND, onThisSite, type Lang } from "../site";

/** sitemap.xml con hreflang (xhtml:link) para cada par de páginas equivalentes. Cada sitio lista solo lo suyo. */
export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const pagesUpdated = new Map<string, Date>();
  for (const p of await getCollection("pages")) pagesUpdated.set(PATHS[p.data.key]![p.data.lang], p.data.updated);

  const groups: { urls: Partial<Record<Lang, string>>; lastmod?: Date }[] = [];
  for (const key of Object.keys(PATHS)) {
    if (!onThisSite(key)) continue;
    groups.push({ urls: PATHS[key]!, lastmod: pagesUpdated.get(PATHS[key]!.es) });
  }
  const byKey = new Map<string, { urls: Partial<Record<Lang, string>>; lastmod?: Date }>();
  for (const g of await getCollection("guides", guideHere)) {
    const e = byKey.get(g.data.key) ?? { urls: {} };
    e.urls[g.data.lang] = guideLocalPath(g);
    if (!e.lastmod || g.data.updated > e.lastmod) e.lastmod = g.data.updated;
    byKey.set(g.data.key, e);
  }
  groups.push(...byKey.values());
  const newsByKey = new Map<string, { urls: Partial<Record<Lang, string>>; lastmod?: Date }>();
  for (const n of SITE_KIND === "main" ? await getCollection("news") : []) {
    const e = newsByKey.get(n.data.key) ?? { urls: {} };
    e.urls[n.data.lang] = newsPath(n);
    const d = n.data.updated ?? n.data.published;
    if (!e.lastmod || d > e.lastmod) e.lastmod = d;
    newsByKey.set(n.data.key, e);
  }
  groups.push(...newsByKey.values());
  if (SITE_KIND === "main") groups.push({ urls: Object.fromEntries(NEWS_LANGS.map((l) => [l, newsIndex(l)])) });

  const entries = groups.flatMap(({ urls, lastmod }) =>
    (Object.entries(urls) as [Lang, string][]).map(([, path]) => {
      const alts = (Object.entries(urls) as [Lang, string][])
        .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(p)}"/>`)
        .concat(urls.en ?? urls.es ? [`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs((urls.en ?? urls.es)!)}"/>`] : [])
        .join("\n");
      return `  <url>\n    <loc>${abs(path)}</loc>\n${lastmod ? `    <lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>\n` : ""}${alts}\n  </url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
};
