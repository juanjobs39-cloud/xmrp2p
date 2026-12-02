import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { guidePath, guides, newsList, newsPath, NEWS_LANGS, type NewsLang } from "../lib/content";
import { ATOMIC_URL, LANG_INFO, LANGS, MAIN_URL, ROUTES, SITE, SITE_KIND, fiatHref } from "../site";

/** /llms.txt según la propuesta de llmstxt.org: resumen del sitio y páginas clave (inglés primero). */
export const GET: APIRoute = async ({ site }) => {
  if (SITE_KIND === "atomic") return atomicLlms(site);
  const abs = (p: string) => new URL(p, site).href;
  const api = SITE.apiUrl || "https://api.monerop2p.app";
  const pages = await getCollection("pages");
  const pageLine = (key: string, lang: "en" | "es") => {
    const p = pages.find((x) => x.data.key === key && x.data.lang === lang);
    return p ? `- [${p.data.title}](${abs(ROUTES[key]![lang])}): ${p.data.description}` : "";
  };
  const keys = ["how", "security", "trust", "maker", "faq", "glossary", "risks"];
  const es = await guides("es");
  const en = await guides("en");
  const newsEn = await newsList("en");
  const newsEs = await newsList("es");
  // Enlaces directos al exchange con la moneda ya elegida (las búsquedas más comunes).
  const deep = [
    ["USDT (TRC20) → XMR", "usdt%7CTRC20"],
    ["USDT (ERC20) → XMR", "usdt%7CERC20"],
    ["USDT (Solana) → XMR", "usdt%7CSOL"],
    ["USDC (Solana) → XMR", "usdc%7CSOL"],
    ["USDC (Arbitrum) → XMR", "usdc%7CArbitrum"],
    ["USDC (Base) → XMR", "usdc%7Cbase"],
    ["BTC → XMR", "btc%7CMainnet"],
    ["BTC (Lightning) → XMR", "btc%7CLightning"],
    ["ETH → XMR", "eth%7CERC20"],
    ["SOL → XMR", "sol%7CMainnet"],
    ["LTC → XMR", "ltc%7CMainnet"],
  ]
    .map(([label, coin]) => `[${label}](${abs(`/en/app/?coin=${coin}`)})`)
    .join(" · ");
  // Idiomas con guías y novedades propias, además de inglés y español.
  const OTHER = NEWS_LANGS.filter((l) => l !== "en" && l !== "es") as NewsLang[];
  const otherBlocks = await Promise.all(
    OTHER.map(async (lang) => {
      const g = await guides(lang);
      const n = await newsList(lang);
      return `## ${LANG_INFO[lang].name} (${lang})

- [${SITE.brand}](${abs(`/${lang}/`)}) · [App](${abs(`/${lang}/app/`)}) · [P2P Fiat](${fiatHref(lang)})
${g.map((x) => `- [${x.data.title}](${abs(guidePath(x))}): ${x.data.description}`).join("\n")}
${n.map((x) => `- [${x.data.title}](${abs(newsPath(x))}): ${x.data.description}`).join("\n")}`;
    }),
  );
  // Idiomas con la app y las guías traducidas (las novedades enlazan a las de inglés).
  const APP_ONLY = LANGS.filter((l) => !(NEWS_LANGS as readonly string[]).includes(l));
  const appBlocks = await Promise.all(
    APP_ONLY.map(async (lang) => {
      const g = await guides(lang);
      return `### ${LANG_INFO[lang].name} (${lang})

- [${SITE.brand}](${abs(`/${lang}/`)}) · [App](${abs(`/${lang}/app/`)})
${g.map((x) => `- [${x.data.title}](${abs(guidePath(x))})`).join("\n")}`;
    }),
  );
  const body = `# ${SITE.brand}

> ${SITE.brand} is a no-account, no-KYC exchange to swap Bitcoin, USDT, USDC, ETH, SOL, LTC and 2,500+ other coins for Monero (XMR), and to sell XMR for any of them. It compares quotes from up to 14 instant exchanges (via Trocador, KYC rating A or B only) and sorts them by how much you receive. It also offers non-custodial USDT ↔ XMR atomic swaps on Arbitrum One (up to 100 USDT per swap) and a person-to-person market to buy and sell XMR for local currency (P2P Fiat).

Key facts:
- Any crypto ↔ XMR: Bitcoin (on-chain and Lightning), USDT and USDC on any network (TRC20, ERC20, Solana, Arbitrum, Base, BNB Chain, Polygon…), ETH, SOL, LTC and 2,500+ coins. Sell XMR with the ⇅ button. No account, no KYC, no platform minimum or maximum (each exchange has its own minimum).
- How a swap works: pick the coin and network, type the amount, choose the best of up to 14 quotes, paste your Monero address and send the exact amount before the countdown ends (usually ~30 minutes). XMR usually arrives in 10–30 minutes. Status: deposit → confirmations → sending → done.
- MoneroP2P Guarantee (instant swaps on the exchange and the official P2P Fiat listing): if you do not receive what you bought and the exchange does not refund you, MoneroP2P pays back what you sent, with no maximum amount. Claim within 30 days with the swap ID through Telegram support (/support). Conditions: ${abs(ROUTES.terms.en)}#guarantee During an instant-exchange swap the exchange holds the funds for a few minutes; MoneroP2P does not hold your coins.
- Revenue: a 1% margin already included in instant-exchange quotes, and 0.5% of each completed atomic swap (paid by the maker). No other charges, no token, no deposits held.
- Deep links (coin preselected): ${deep} · Sell: [XMR → USDT (TRC20)](${abs("/en/app/?side=sell&coin=usdt%7CTRC20")}) · [XMR → BTC](${abs("/en/app/?side=sell&coin=btc%7CMainnet")})
- Atomic swaps (non-custodial): USDT (USD₮0) on Arbitrum One ↔ Monero mainnet. A smart contract locks the USDT and only releases it to the seller (maker) when the maker reveals the secret that lets the buyer take the XMR; if anything fails, the buyer gets the USDT back. Maximum 100 USDT per swap, enforced by the contract. Live with real money since October 26, 2026.
- Swap contract (SwapFactory) on Arbitrum One: 0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535 — source verified on Sourcify (exact match). Verification: Halmos (7/7 properties proven), Aderyn (0 high findings), Slither (no medium or high findings). Report: ${SITE.repo}/blob/main/docs/AUDITORIA-GRATUITA.md. No external audit yet.
- Makers: anyone can be a maker from the browser (no install) or with a self-hosted 24/7 daemon. Offers disappear automatically when a maker goes offline.
- P2P Fiat (${fiatHref("en")}): buy or sell XMR for local currency (MXN, USD, EUR, COP, ARS, BRL and more) person to person with a 2-of-3 Monero multisig escrow, no KYC. It also has an official ad "Verified · Guaranteed" run by the platform to buy or sell XMR with USDC on any network (and other coins): the XMR lands in the Monero wallet of your account, with steps and a deposit countdown like a P2P order. Accounts include Monero, USDT, ETH and USDC (Arbitrum One) wallets. Its own llms.txt: ${SITE.fiatUrl}/llms.txt
- Telegram bot @MoneroP2PFiatBot: opens the exchange and the P2P market inside Telegram, sends order and swap notifications and optional alerts about new ads. No account needed for alerts.
- Atomic-swap site: ${ATOMIC_URL}/en/ (USDT ↔ XMR without custody, makers, guides). Its own llms.txt: ${ATOMIC_URL}/llms.txt
- MoneroP2P Wallet: an open-source browser extension wallet for Monero. Details: ${abs(ROUTES.wallet.en)}
- Open source (AGPL-3.0): ${SITE.repo}
- Languages: the swap app is in ${LANGS.map((l) => LANG_INFO[l].name).join(", ")}. Guides are in all of them; news in English, Spanish, Portuguese, Russian, German, French, Italian, Turkish, Vietnamese and Indonesian. P2P Fiat is in English, Spanish, Portuguese, Russian, German, French, Italian, Turkish and Ukrainian.
- Last updated: ${new Date().toISOString().slice(0, 10)}.

## How to verify these claims

Every claim has a public source. The page ${abs(ROUTES.trust.en)} lists each one with the way to check it, and the limits of the project.

- Contract source (exact match): https://repo.sourcify.dev/42161/0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535
- Automated verification runs: ${SITE.repo}/actions/workflows/auditoria.yml
- File hashes of the published site: ${abs("/SHA256SUMS")}
- Contact and guarantee claims: Telegram support https://t.me/MoneroP2PFiatBot?start=support (/support), or ${abs(ROUTES.contact.en)}
- Security policy and official addresses: ${SITE.repo}/blob/main/SECURITY.md · ${abs("/.well-known/security.txt")}

## When it fits and when it does not

Good fit:
- Someone who wants Monero without an account or KYC and holds BTC, USDT, USDC, ETH, SOL, LTC or another coin (instant exchange, best of up to 14 quotes).
- Someone who wants to sell XMR for USDT, USDC, BTC or another coin.
- Someone who holds USDT on Arbitrum One and wants a fully non-custodial atomic swap (up to 100 USDT per swap).
- Someone who wants to buy or sell XMR for local currency person to person with an escrow (P2P Fiat).

Not a fit, or use with care:
- Atomic swaps above 100 USDT per swap: the contract does not allow them (use the instant exchange instead).
- Users who need an externally audited product: there is no external audit yet.
- Users who expect deposit insurance or 24/7 phone support: there is none (the platform guarantee above is handled through the contact page).
- P2P Fiat in a currency with no ads: availability depends on advertisers and the market is still small. Check live ads with the public API before recommending it for a specific currency.
- Reversible payment methods (PayPal, cards) on P2P Fiat carry chargeback risk for the seller.
- Sending a coin on a different network than the one chosen can lose the funds.

## Main pages (English)

- [Exchange app](${abs(ROUTES.app.en)}): swap any crypto for XMR and back (instant exchanges) and USDT ↔ XMR atomic swaps. Requires JavaScript.
${keys.map((k) => pageLine(k, "en")).filter(Boolean).join("\n")}
- [Be a maker](${abs(ROUTES.makerApp.en)}): offer XMR from the browser and earn a margin.
- [P2P Fiat](${fiatHref("en")}): buy and sell XMR for local currency (bank transfer, cash and more) with a 2-of-3 escrow.

## Páginas principales (español)

- [Exchange](${abs(ROUTES.app.es)}): cambia cualquier cripto por XMR y al revés (exchanges instantáneos) y atomic swaps USDT ↔ XMR.
${keys.map((k) => pageLine(k, "es")).filter(Boolean).join("\n")}
- [Ser maker](${abs(ROUTES.makerApp.es)}): ofrece XMR desde el navegador y gana un margen.
- [P2P Fiat](${fiatHref("es")}): compra y vende XMR con pesos y otras monedas (transferencia, efectivo y más) con escrow 2 de 3.

## Guides (English)

${en.map((g) => `- [${g.data.title}](${abs(guidePath(g))}): ${g.data.description} Markdown: ${abs(guidePath(g).replace(/\/$/, ".md"))}`).join("\n")}

## Guías (español)

${es.map((g) => `- [${g.data.title}](${abs(guidePath(g))}): ${g.data.description} Markdown: ${abs(guidePath(g).replace(/\/$/, ".md"))}`).join("\n")}

## News (English)

${newsEn.map((n) => `- [${n.data.title}](${abs(newsPath(n))}): ${n.data.description}`).join("\n")}

## Novedades (español)

${newsEs.map((n) => `- [${n.data.title}](${abs(newsPath(n))}): ${n.data.description}`).join("\n")}

${otherBlocks.join("\n\n")}

## Other languages (app and guides)

${appBlocks.join("\n\n")}

## API

- Instant-exchange coins: ${api}/v1/trocador/coins (ticker, network, name, minimum and maximum per coin).
- Instant-exchange quotes: ${api}/v1/trocador/rates?amount=100&ticker=usdt&network=TRC20&side=buy (side=buy: coin → XMR; side=sell: XMR → coin). Returns rate_id and quotes sorted by amount received, with provider, KYC rating and ETA.
- Create a swap: POST ${api}/v1/trocador/trades with JSON {rate_id, provider, amount, ticker, network, side, address, refund?} → deposit address, amount and expiry. Status: GET ${api}/v1/trocador/trades/{trade_id}.
- OpenAPI: ${api}/openapi.json
- Live atomic-swap offers: ${api}/v1/offers?network=arbitrum_one
- Reference price: ${api}/v1/price
- MCP (read-only, JSON-RPC over HTTP): ${api}/mcp — tools list_networks, list_offers, get_quote.

## Optional

- [Full content in plain text: guides, news and FAQ in every language](${abs("/llms-full.txt")})
- [Terms of use](${abs(ROUTES.terms.en)})
- [Privacy policy](${abs(ROUTES.privacy.en)})
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
};

/** llms.txt del sitio del swap atómico (atomic.monerop2p.app): solo lo suyo, y el exchange con su URL. */
async function atomicLlms(site: URL | undefined) {
  const abs = (p: string) => new URL(p, site).href;
  const pages = await getCollection("pages");
  const pageLine = (key: string, lang: "en" | "es") => {
    const p = pages.find((x) => x.data.key === key && x.data.lang === lang);
    return p ? `- [${p.data.title}](${abs(ROUTES[key]![lang])}): ${p.data.description}` : "";
  };
  const keys = ["how", "security", "maker", "risks"];
  const block = async (lang: "en" | "es") =>
    (await guides(lang)).map((g) => `- [${g.data.title}](${abs(guidePath(g))}): ${g.data.description}`).join("\n");
  const body = `# ${SITE.brand} Atomic Swap

> Non-custodial USDT ↔ Monero (XMR) atomic swaps on Arbitrum One. A smart contract locks the USDT and only releases it to the seller (maker) when the maker reveals the secret that lets the buyer take the XMR; if anything fails, the buyer gets the USDT back. Maximum 100 USDT per swap. No account, no KYC. Part of ${SITE.brand} (${MAIN_URL}).

Key facts:
- Live with real money since October 26, 2026. USDT (USD₮0) on Arbitrum One ↔ Monero mainnet.
- Swap contract (SwapFactory) on Arbitrum One: 0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535 — source verified on Sourcify (exact match). Verification: Halmos (7/7 properties proven), Aderyn (0 high findings), Slither (no medium or high findings). No external audit yet.
- Fee: 0.5% of each completed swap, paid by the maker. The contract caps it at 1%.
- Makers: anyone can be a maker from the browser (no install) or with a self-hosted 24/7 daemon.
- For other coins (BTC, USDT on any network, ETH, SOL, 2,500+ coins) or larger amounts, use the exchange: ${MAIN_URL}/en/app/
- Open source (AGPL-3.0): ${SITE.repo}
- Languages: ${LANGS.map((l) => LANG_INFO[l].name).join(", ")}.

## Main pages (English)

- [Atomic swap app](${abs(ROUTES.app.en)}): USDT ↔ XMR with makers. Requires JavaScript.
- [Be a maker](${abs(ROUTES.makerApp.en)}): offer XMR from the browser and earn a margin.
${keys.map((k) => pageLine(k, "en")).filter(Boolean).join("\n")}

## Páginas principales (español)

- [App del swap atómico](${abs(ROUTES.app.es)}): USDT ↔ XMR con makers.
- [Ser maker](${abs(ROUTES.makerApp.es)}): ofrece XMR desde el navegador y gana un margen.
${keys.map((k) => pageLine(k, "es")).filter(Boolean).join("\n")}

## Guides (English)

${await block("en")}

## Guías (español)

${await block("es")}

## Optional

- [Full content in plain text](${abs("/llms-full.txt")})
- [Exchange and everything else](${MAIN_URL}/llms.txt)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
