import { getCollection, type CollectionEntry } from "astro:content";
import { ATOMIC_GUIDES, LANG_INFO, PATHS, SITE_KIND, crossHref, type Lang, type SiteKind } from "../site";

export type Guide = CollectionEntry<"guides">;

/** Sitio al que pertenece una guía: las del swap atómico viven en atomic.monerop2p.app. */
export const guideSite = (g: Guide): SiteKind => (ATOMIC_GUIDES.has(g.data.key) ? "atomic" : "main");
/** ¿Este build genera la guía? */
export const guideHere = (g: Guide) => guideSite(g) === SITE_KIND;

/** Guías de un idioma. Por defecto solo las de este sitio; `all` incluye las del otro (con URL absoluta). */
export async function guides(lang: Lang, all = false): Promise<Guide[]> {
  return (await getCollection("guides", (g) => g.data.lang === lang && (all || guideHere(g)))).sort((a, b) => a.data.order - b.data.order);
}

/** Ruta de la guía dentro de su propio sitio (sin dominio). */
export function guideLocalPath(g: Guide): string {
  return `${PATHS.guides![g.data.lang]}${g.data.slug}/`;
}

/** Enlace a la guía: relativo si es de este sitio, absoluto si es del otro. */
export function guidePath(g: Guide): string {
  return crossHref(guideSite(g), guideLocalPath(g));
}

/** Rutas equivalentes de una guía en ambos idiomas (para hreflang). */
export async function guideAlternates(key: string): Promise<Partial<Record<Lang, string>>> {
  const all = await getCollection("guides", (g) => g.data.key === key);
  return Object.fromEntries(all.map((g) => [g.data.lang, guidePath(g)]));
}

export type News = CollectionEntry<"news">;

/** Idiomas con novedades propias; los demás enlazan a las de inglés. */
export const NEWS_LANGS = ["es", "en", "pt", "ru", "de", "fr", "it", "tr", "vi", "id"] as const;
export type NewsLang = (typeof NEWS_LANGS)[number];
export const newsLang = (lang: Lang): NewsLang => ((NEWS_LANGS as readonly string[]).includes(lang) ? (lang as NewsLang) : "en");
export const newsIndex = (lang: Lang): string => {
  const l = newsLang(lang);
  return l === "es" ? "/es/novedades/" : `/${l}/news/`;
};

export function newsPath(n: News): string {
  return `${newsIndex(n.data.lang)}${n.data.slug}/`;
}

/** Enlace a las novedades (solo existen en el sitio principal). */
export const newsHref = (lang: Lang): string => crossHref("main", newsIndex(lang));

export async function newsList(lang: NewsLang): Promise<News[]> {
  return (await getCollection("news", (n) => n.data.lang === lang)).sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

export async function newsAlternates(key: string): Promise<Partial<Record<Lang, string>>> {
  const all = await getCollection("news", (n) => n.data.key === key);
  return Object.fromEntries(all.map((n) => [n.data.lang, newsPath(n)]));
}

export const fmtDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(LANG_INFO[lang].locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** Markdown → texto plano aproximado (para llms-full.txt). */
export function plain(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
