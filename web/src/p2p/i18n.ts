/**
 * Idiomas de la app de P2P Fiat. Los textos se escriben en español e inglés, t("Hola", "Hello");
 * los demás idiomas salen de src/p2p/i18n/<idioma>.json, buscados por el texto en inglés.
 * Si el texto lleva datos (`Tope: ${x} USD`), la clave del diccionario es la plantilla «Cap: {0} USD».
 * test/p2p-i18n.test.ts falla si algún texto nuevo no está en todos los diccionarios.
 */
export type Lang = "es" | "en" | "pt" | "ru" | "de" | "fr" | "it" | "tr" | "uk";
export const APP_LANGS: readonly Lang[] = ["es", "en", "pt", "ru", "de", "fr", "it", "tr", "uk"];
export const asLang = (l: string | undefined): Lang => (APP_LANGS.includes(l as Lang) ? (l as Lang) : "en");

type Dict = Record<string, string>;
const loaders = import.meta.glob<Dict>("./i18n/*.json", { import: "default" });
let dict: Dict = {};
let tpls: { re: RegExp; out: string }[] = [];
const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Carga el diccionario del idioma (una sola vez, antes de pintar la app). */
export async function loadDict(lang: Lang): Promise<void> {
  const load = loaders[`./i18n/${lang}.json`];
  if (!load) return;
  try {
    dict = await load();
  } catch {
    dict = {};
  }
  tpls = Object.entries(dict)
    .filter(([k]) => /\{\d+\}/.test(k))
    .sort(([a], [b]) => b.length - a.length)
    .map(([k, out]) => ({
      re: new RegExp("^" + k.split(/\{(\d+)\}/).map((p, i) => (i % 2 ? `(?<g${p}>[\\s\\S]*?)` : escRe(p))).join("") + "$"),
      out,
    }));
}

/** Traduce el texto en inglés con el diccionario cargado; si no está, deja el inglés. */
export function fromDict(en: string): string {
  const hit = dict[en];
  if (hit !== undefined) return hit;
  for (const { re, out } of tpls) {
    const m = en.match(re);
    if (m) return out.replace(/\{(\d+)\}/g, (_, i: string) => m.groups?.["g" + i] ?? "");
  }
  return en;
}

/** Moneda que se propone al abrir el mercado según el idioma. */
export const DEFAULT_FIAT: Record<Lang, string> = { es: "MXN", en: "USD", pt: "BRL", ru: "RUB", de: "EUR", fr: "EUR", it: "EUR", tr: "TRY", uk: "UAH" };
