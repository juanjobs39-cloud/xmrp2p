import { ATOMIC_GUIDES as SPLIT_ATOMIC_GUIDES, ATOMIC_KEYS as SPLIT_ATOMIC_KEYS, BASE as SPLIT_BASE, SHARED_KEYS as SPLIT_SHARED_KEYS } from "./site-split.mjs";

/** Datos del sitio. Los valores entre corchetes se reemplazan desde config/xmrp2p.example.toml. */
export const SITE = {
  brand: import.meta.env?.PUBLIC_BRAND ?? "MoneroP2P",
  email: import.meta.env?.PUBLIC_CONTACT_EMAIL ?? "[EMAIL_CONTACTO]",
  repo: "https://github.com/juanjobs39-cloud/xmrp2p",
  apiUrl: import.meta.env?.PUBLIC_API_URL ?? "",
  /** Sitio de P2P Fiat (compra y venta de XMR con dinero fiat, de persona a persona). */
  fiatUrl: (import.meta.env?.PUBLIC_FIAT_SITE_URL as string | undefined) ?? "https://fiat.monerop2p.app",
};

/** Página de P2P Fiat en el idioma pedido (ese sitio existe en español, inglés, portugués, ruso, alemán, francés e italiano). */
export const fiatHref = (lang: string) => `${SITE.fiatUrl}/${["es", "pt", "ru", "de", "fr", "it", "tr", "uk"].includes(lang) ? lang : "en"}/`;

export type Lang = "es" | "en" | "pt" | "ru" | "de" | "fr" | "it" | "tr" | "vi" | "id" | "uk" | "zh" | "ja" | "ko" | "hi" | "fa";
export const LANGS: Lang[] = ["en", "es", "pt", "ru", "de", "fr", "it", "tr", "vi", "id", "uk", "zh", "ja", "ko", "hi", "fa"];

/** Nombre de cada idioma en su propio idioma (selector), locale de Open Graph y de fechas. */
export const LANG_INFO: Record<Lang, { name: string; og: string; locale: string; rtl?: boolean }> = {
  en: { name: "English", og: "en_US", locale: "en-US" },
  es: { name: "Español", og: "es_419", locale: "es-419" },
  pt: { name: "Português", og: "pt_BR", locale: "pt-BR" },
  ru: { name: "Русский", og: "ru_RU", locale: "ru-RU" },
  de: { name: "Deutsch", og: "de_DE", locale: "de-DE" },
  fr: { name: "Français", og: "fr_FR", locale: "fr-FR" },
  it: { name: "Italiano", og: "it_IT", locale: "it-IT" },
  tr: { name: "Türkçe", og: "tr_TR", locale: "tr-TR" },
  vi: { name: "Tiếng Việt", og: "vi_VN", locale: "vi-VN" },
  id: { name: "Bahasa Indonesia", og: "id_ID", locale: "id-ID" },
  uk: { name: "Українська", og: "uk_UA", locale: "uk-UA" },
  zh: { name: "中文", og: "zh_CN", locale: "zh-CN" },
  ja: { name: "日本語", og: "ja_JP", locale: "ja-JP" },
  ko: { name: "한국어", og: "ko_KR", locale: "ko-KR" },
  hi: { name: "हिन्दी", og: "hi_IN", locale: "hi-IN" },
  fa: { name: "فارسی", og: "fa_IR", locale: "fa-IR", rtl: true },
};

const BASE: Record<string, { es: string; en: string }> = SPLIT_BASE;

/**
 * Dos sitios desde src/: el principal (exchange, monerop2p.app) y el del swap atómico (atomic.monerop2p.app),
 * que se construye con PUBLIC_SITE=atomic. Cada ruta pertenece a uno de los dos o a ambos; los enlaces a una
 * ruta del otro sitio salen con su URL absoluta, así el menú y el contenido no cambian de un build a otro.
 */
export type SiteKind = "main" | "atomic";
export const SITE_KIND: SiteKind = (import.meta.env?.PUBLIC_SITE as string | undefined) === "atomic" ? "atomic" : "main";
export const MAIN_URL = ((import.meta.env?.PUBLIC_SITE_URL as string | undefined) ?? "https://monerop2p.app").replace(/\/$/, "");
export const ATOMIC_URL = ((import.meta.env?.PUBLIC_ATOMIC_SITE_URL as string | undefined) ?? "https://atomic.monerop2p.app").replace(/\/$/, "");
/** Rutas que viven en el sitio del swap atómico. */
export const ATOMIC_KEYS = new Set(SPLIT_ATOMIC_KEYS);
/** Rutas que existen en los dos sitios (cada uno con su propia versión). */
export const SHARED_KEYS = new Set(SPLIT_SHARED_KEYS);
/** Sitio dueño de una ruta ("both" si existe en los dos). */
export const siteOf = (key: string): SiteKind | "both" => (SHARED_KEYS.has(key) ? "both" : ATOMIC_KEYS.has(key) ? "atomic" : "main");
/** ¿Este build genera la ruta? */
export const onThisSite = (key: string) => siteOf(key) === "both" || siteOf(key) === SITE_KIND;
/** Origen del sitio dado. */
export const originOf = (kind: SiteKind) => (kind === "atomic" ? ATOMIC_URL : MAIN_URL);
/** Ruta relativa si es de este sitio; si es del otro, URL absoluta. */
export const crossHref = (kind: SiteKind, path: string) => (kind === SITE_KIND ? path : originOf(kind) + path);

/** Rutas equivalentes entre idiomas, sin dominio (para generar páginas y redirecciones). */
export const PATHS: Record<string, Record<Lang, string>> = Object.fromEntries(
  Object.entries(BASE).map(([k, r]) => [
    k,
    Object.fromEntries(LANGS.map((l) => [l, l === "es" ? r.es : r.en.replace(/^\/en\//, `/${l}/`)])) as Record<Lang, string>,
  ]),
);

/** Rutas equivalentes entre idiomas (para hreflang, el selector de idioma y los enlaces): absolutas si son del otro sitio. */
export const ROUTES: Record<string, Record<Lang, string>> = Object.fromEntries(
  Object.entries(PATHS).map(([k, byLang]) => {
    const owner = siteOf(k);
    return [k, owner === "both" ? byLang : (Object.fromEntries(LANGS.map((l) => [l, crossHref(owner, byLang[l])])) as Record<Lang, string>)];
  }),
);

/** Portada del otro sitio en el idioma pedido. */
export const atomicHref = (lang: Lang) => crossHref("atomic", PATHS.home[lang]);
export const mainHref = (lang: Lang, key: keyof typeof PATHS = "home") => crossHref("main", PATHS[key]![lang]);

/** Guías que viven en el sitio del swap atómico (por `key`, en todos los idiomas). */
export const ATOMIC_GUIDES = new Set(SPLIT_ATOMIC_GUIDES);

/**
 * Menú de cada sitio: textos en español e inglés; los demás idiomas se traducen con makeT (src/i18n/ui.ts).
 * `key` es una ruta de ROUTES (relativa o absoluta según el sitio dueño).
 */
export const NAV: { key: keyof typeof ROUTES; es: string; en: string }[] =
  SITE_KIND === "atomic"
    ? [
        { key: "home", es: "Inicio", en: "Home" },
        { key: "how", es: "Cómo funciona", en: "How it works" },
        { key: "security", es: "Seguridad", en: "Security" },
        { key: "guides", es: "Guías del swap", en: "Swap guides" },
        { key: "maker", es: "Cómo ser maker", en: "How to be a maker" },
      ]
    : [
        { key: "home", es: "Inicio", en: "Home" },
        { key: "buy", es: "Comprar Monero", en: "Buy Monero" },
        { key: "guides", es: "Guías", en: "Guides" },
        { key: "faq", es: "Preguntas", en: "FAQ" },
      ];

/**
 * Extensión MoneroP2P Wallet. Los enlaces de las tiendas se llenan cuando cada tienda la publique;
 * mientras estén vacíos, la página /wallet muestra "Próximamente" en ese botón.
 */
export const WALLET = {
  version: "0.3.0",
  chrome: "", // Chrome Web Store (sirve para Chrome, Brave, Opera y Vivaldi)
  firefox: "", // addons.mozilla.org
  edge: "", // Microsoft Edge Add-ons
  source: "https://github.com/juanjobs39-cloud/xmrp2p/tree/main/wallet",
};
