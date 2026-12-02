import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { fmtDate, guidePath, guides, newsList, newsPath, NEWS_LANGS, plain, type NewsLang } from "../lib/content";
import { LANG_INFO, LANGS, SITE, SITE_KIND } from "../site";

/** Contenido completo en texto plano: novedades, guías y preguntas frecuentes en cada idioma (inglés y español primero). */
export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const parts: string[] = [
    `# ${SITE.brand} — full content / contenido completo

Source: ${site?.href}
Summary: ${abs("/llms.txt")}
Status: live with real money. Exchange for any crypto ↔ Monero (XMR) with no account and no KYC, comparing up to 14 instant exchanges via Trocador; instant swaps carry the MoneroP2P Guarantee (if you do not receive what you bought and the exchange does not refund you, MoneroP2P pays back what you sent; claim within 30 days via Telegram /support; conditions: ${abs("/en/terms/#guarantee")}). Non-custodial USDT ↔ XMR atomic swaps on Arbitrum One since October 26, 2026 (maximum 100 USDT per swap; contract verified with Halmos, Aderyn and Slither and published on Sourcify; no external audit yet). P2P Fiat market: ${SITE.fiatUrl}
Estado: en funcionamiento con dinero real. Exchange de cualquier cripto ↔ Monero (XMR) sin cuenta ni KYC que compara hasta 14 exchanges instantáneos vía Trocador; los intercambios instantáneos tienen la Garantía MoneroP2P: si no recibes lo que compraste y el exchange no te reembolsa, MoneroP2P te devuelve lo que enviaste (condiciones: ${abs("/es/terminos/#guarantee")}). Atomic swaps USDT ↔ XMR sin custodia en Arbitrum One desde el 26 de octubre de 2026 (máximo 100 USDT por swap).
Languages / idiomas: ${LANGS.join(", ")}.
`,
  ];
  // Los títulos del cuerpo bajan a nivel 4 para no romper la estructura idioma → sección → página.
  const sub = (md?: string) => plain(md ?? "").replace(/^#{1,3} /gm, "#### ");
  const faqs = await getCollection("faq");
  // Inglés y español primero; luego el resto en el orden del sitio.
  const order = ["en", "es", ...LANGS.filter((l) => l !== "en" && l !== "es")] as typeof LANGS;
  for (const lang of order) {
    const name = LANG_INFO[lang].name;
    parts.push(`\n\n# ${name} (${lang})\n`);
    // Las novedades viven en el sitio principal.
    if (SITE_KIND === "main" && (NEWS_LANGS as readonly string[]).includes(lang)) {
      const news = await newsList(lang as NewsLang);
      if (news.length) parts.push(`\n## News — ${name}\n`);
      for (const n of news) {
        const faq = n.data.faq?.length ? `\n\nFAQ:\n${n.data.faq.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}` : "";
        parts.push(`\n### ${n.data.title}\nURL: ${abs(newsPath(n))}\nPublished: ${n.data.published.toISOString().slice(0, 10)}\n${n.data.description}\n\n${sub(n.body)}${faq}\n`);
      }
    }
    const gs = await guides(lang);
    if (gs.length) parts.push(`\n## Guides — ${name}\n`);
    for (const g of gs) {
      parts.push(`\n### ${g.data.title}\nURL: ${abs(guidePath(g))}\nUpdated: ${fmtDate(g.data.updated, lang)}\n\n${sub(g.body)}\n`);
    }
    const faq = faqs.find((f) => f.data.lang === lang);
    if (faq) {
      parts.push(`\n## FAQ — ${name}\n`);
      for (const f of faq.data.items) parts.push(`\nQ: ${f.q}\nA: ${f.a}\n`);
    }
  }
  return new Response(parts.join(""), { headers: { "content-type": "text/plain; charset=utf-8" } });
};
