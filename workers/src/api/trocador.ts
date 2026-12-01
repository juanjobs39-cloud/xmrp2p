/**
 * Intercambios instantáneos vía la API de Trocador (USDT en Arbitrum → XMR), como alternativa
 * cuando ningún maker de MoneroP2P cubre el monto.
 *
 * Acuerdo con Trocador:
 *  - Pocas peticiones: cotizar solo cuando el usuario lo pide, con caché de 2 minutos por monto,
 *    sin refresco automático; el estado llega por webhook, y solo si no llega se consulta, como mucho
 *    cada 90 s durante las primeras 3 horas (ver statusGap).
 *  - Conservación de datos: como las peticiones salen de nuestro servidor, guardamos la IP, el idioma
 *    y el navegador del usuario ligados al ID del intercambio (solo en intercambios por Trocador),
 *    para responder solicitudes de autoridades que Trocador nos reenvíe. Lo dice la política de privacidad.
 */
import { getAddress, verifyMessage } from "viem";
import { verifyMaker } from "./auth";
import { clientIp, decimal, Env, HttpError, json, readJson, sha256Hex } from "./env";
import { addressMessage } from "./p2p/addresses";

const API = "https://api.trocador.app";
/** Monero en Trocador. */
const XMR = { ticker: "xmr", network: "Mainnet" } as const;

/** buy: moneda → XMR (lo de siempre). sell: XMR → moneda. */
export type Side = "buy" | "sell";
const sideOf = (v: unknown): Side => (v === "sell" ? "sell" : "buy");

/** Par de Trocador según la dirección del cambio. */
function pair(side: Side, coin: { ticker: string; network: string }): Record<string, string> {
  const [from, to] = side === "buy" ? [coin, XMR] : [XMR, coin];
  return { ticker_from: from.ticker, network_from: from.network, ticker_to: to.ticker, network_to: to.network };
}

/** Moneda que acepta Trocador (de su método coins). */
export interface CoinInfo {
  ticker: string;
  network: string;
  name: string;
  memo: boolean;
  min: number;
  max: number;
  /** URL del ícono (se sirve a través de /v1/trocador/img para no exponer al usuario a terceros). */
  img: string;
}

const COINS_KEY = "https://cache.monerop2p.internal/trocador/coins-v2";
const COINS_CACHE_S = 86_400;

/** Lista completa de monedas de Trocador, pedida como mucho una vez al día (caché de Cloudflare). */
export async function coinList(env: Env): Promise<CoinInfo[]> {
  const cache = caches.default;
  const hit = await cache.match(COINS_KEY);
  if (hit) return (await hit.json()) as CoinInfo[];
  const raw = (await trocador(env, "coins", {})) as unknown;
  if (!Array.isArray(raw)) throw new HttpError(502, "Trocador no devolvió la lista de monedas");
  const list: CoinInfo[] = [];
  for (const c of raw as Record<string, unknown>[]) {
    if (typeof c.ticker !== "string" || typeof c.network !== "string" || c.ticker === "xmr") continue;
    list.push({
      ticker: c.ticker.slice(0, 20),
      network: c.network.slice(0, 40),
      name: String(c.name ?? c.ticker).slice(0, 80),
      memo: c.memo === true,
      min: Number(c.minimum) || 0,
      max: Number(c.maximum) || 0,
      img: typeof c.image === "string" && imgAllowed(c.image) ? c.image : "",
    });
  }
  await cache.put(COINS_KEY, json(list, 200, { "cache-control": `public, max-age=${COINS_CACHE_S}` }));
  return list;
}

/** Moneda pedida; sin moneda, USDT en Arbitrum (lo de siempre, sin consultar la lista). */
async function coinFrom(env: Env, ticker: unknown, network: unknown): Promise<{ ticker: string; network: string; memo: boolean }> {
  const t = typeof ticker === "string" && ticker ? ticker : "usdt";
  const n = typeof network === "string" && network ? network : "Arbitrum";
  if (t === "usdt" && n === "Arbitrum") return { ticker: t, network: n, memo: false };
  if (!/^[A-Za-z0-9._-]{1,20}$/.test(t) || !/^[A-Za-z0-9 ._()-]{1,40}$/.test(n)) throw new HttpError(400, "moneda no disponible");
  const c = (await coinList(env)).find((x) => x.ticker === t && x.network === n);
  if (!c) throw new HttpError(400, "moneda no disponible");
  return { ticker: c.ticker, network: c.network, memo: c.memo };
}

const RATE_CACHE_S = 120;
/**
 * Cada cuánto, como mucho, se pregunta el estado a Trocador si el webhook no ha llegado.
 * Durante las primeras 3 horas (cuando el usuario espera el depósito y las confirmaciones) cada 90 s,
 * y solo si alguien tiene la página abierta; después, cada 10 minutos.
 */
const STATUS_FAST_MS = 90_000;
const STATUS_FAST_WINDOW_MS = 3 * 3600_000;
const STATUS_SLOW_MS = 10 * 60_000;
export const statusGap = (createdAt: number, now: number): number => (now - createdAt < STATUS_FAST_WINDOW_MS ? STATUS_FAST_MS : STATUS_SLOW_MS);
const FINAL = new Set(["finished", "failed", "refunded", "expired", "halted", "paid partially"]);

export interface TrocadorQuote {
  provider: string;
  /** URL del logo del exchange (se muestra a través de /v1/trocador/img). */
  logo?: string;
  amount_to: string;
  kycrating: string;
  fixed: boolean;
  spread?: string;
  eta?: number;
}

export interface TrocadorRates {
  rate_id: string;
  /** Monto enviado (se llama usdt por compatibilidad; puede ser de cualquier moneda). */
  usdt: string;
  ticker: string;
  network: string;
  /** buy: se envía la moneda y se recibe XMR. sell: se envía XMR y se recibe la moneda. */
  side: Side;
  quotes: TrocadorQuote[];
  created_at: number;
}

const truthy = (v: unknown): boolean => v === true || String(v).toLowerCase() === "true";

/** Normaliza la lista de cotizaciones de new_rate (puede venir como arreglo o como {quotes: [...]}). */
export function parseQuotes(raw: unknown): TrocadorQuote[] {
  const list = Array.isArray(raw) ? raw : raw && typeof raw === "object" && Array.isArray((raw as { quotes?: unknown }).quotes) ? (raw as { quotes: unknown[] }).quotes : [];
  const out: TrocadorQuote[] = [];
  for (const q of list) {
    if (!q || typeof q !== "object") continue;
    const o = q as Record<string, unknown>;
    const amount = Number(o.amount_to);
    if (typeof o.provider !== "string" || !(amount > 0)) continue;
    out.push({
      provider: o.provider,
      amount_to: String(o.amount_to),
      kycrating: typeof o.kycrating === "string" ? o.kycrating : "?",
      fixed: truthy(o.fixed),
      ...(o.waste !== undefined ? { spread: String(o.waste) } : {}),
      ...(typeof o.eta === "number" ? { eta: o.eta } : {}),
      ...(typeof o.provider_logo === "string" && imgAllowed(o.provider_logo) ? { logo: o.provider_logo } : {}),
    });
  }
  return out.sort((a, b) => Number(b.amount_to) - Number(a.amount_to));
}

function apiKey(env: Env): string {
  if (!env.TROCADOR_API_KEY) throw new HttpError(503, "los intercambios por Trocador no están activos");
  return env.TROCADOR_API_KEY;
}

async function trocador(env: Env, method: string, params: Record<string, string>): Promise<Record<string, unknown>> {
  const url = new URL(`${env.TROCADOR_API_URL || API}/${method}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  let r: Response;
  try {
    r = await fetch(url, { headers: { "API-Key": apiKey(env) }, signal: AbortSignal.timeout(25_000) });
  } catch {
    throw new HttpError(502, "Trocador no respondió; intenta de nuevo");
  }
  const body = (await r.json().catch(() => ({}))) as Record<string, unknown>;
  if (!r.ok || typeof body.error === "string") {
    console.warn("trocador", method, r.status, JSON.stringify(body).slice(0, 300));
    throw new HttpError(502, typeof body.error === "string" ? `Trocador: ${body.error}` : `Trocador respondió ${r.status}`);
  }
  return body;
}

async function limitTrocador(env: Env, req: Request): Promise<void> {
  if (!env.TROCADOR_LIMITER) return;
  const { success } = await env.TROCADOR_LIMITER.limit({ key: clientIp(req) });
  if (!success) throw new HttpError(429, "demasiadas consultas a Trocador; espera un minuto");
}

/** GET /v1/trocador/rates?usdt=50 — una consulta a Trocador por monto cada 2 minutos como mucho. */
async function rates(req: Request, env: Env, url: URL): Promise<Response> {
  const sp = url.searchParams;
  const usdt = decimal(sp.get("amount") ?? sp.get("usdt"), "amount");
  if (Number(usdt) > 100_000_000) throw new HttpError(400, "amount inválido");
  const coin = await coinFrom(env, sp.get("ticker"), sp.get("network"));
  const side = sideOf(sp.get("side"));
  apiKey(env);
  const cache = caches.default;
  // Caché por usuario, dirección y monto: el ID de cotización no se comparte entre personas.
  const who = (await sha256Hex(clientIp(req))).slice(0, 16);
  const key = new Request(`https://cache.monerop2p.internal/trocador/rates?s=${side}&c=${coin.ticker}.${coin.network}&a=${Number(usdt)}&u=${who}`);
  const hit = await cache.match(key);
  if (hit) return new Response(hit.body, hit);
  await limitTrocador(env, req);
  const body = await trocador(env, "new_rate", {
    ...pair(side, coin),
    amount_from: usdt,
    min_kycrating: env.TROCADOR_MIN_KYC || "B",
    markup: env.TROCADOR_MARKUP || "0",
  });
  const out: TrocadorRates = {
    rate_id: String(body.trade_id ?? ""),
    usdt,
    ticker: coin.ticker,
    network: coin.network,
    side,
    quotes: parseQuotes(body.quotes),
    created_at: Date.now(),
  };
  if (!out.rate_id) throw new HttpError(502, "Trocador no devolvió cotizaciones");
  const res = json(out, 200, { "cache-control": `public, max-age=${RATE_CACHE_S}` });
  await cache.put(key, res.clone());
  await logQuote(req, env, cache, who, out);
  await quoteNotice(req, env, cache, who, out);
  return res;
}

/** Guarda la cotización para medir el embudo: como mucho una por persona cada 15 min. Nunca rompe el flujo. */
async function logQuote(req: Request, env: Env, cache: Cache, who: string, r: TrocadorRates): Promise<void> {
  try {
    const mark = new Request(`https://cache.monerop2p.internal/trocador/quote-log?u=${who}`);
    if (await cache.match(mark)) return;
    await cache.put(mark, new Response("1", { headers: { "cache-control": `public, max-age=${QUOTE_NOTICE_S}` } }));
    const cf = (req as Request & { cf?: { country?: string } }).cf;
    await env.DB.prepare(
      `INSERT INTO trocador_quotes (created_at, who, country, client, side, ticker, network, amount, best_provider, n_quotes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(r.created_at, who, cf?.country ?? null, whoTxt(req).slice(0, 200), r.side, r.ticker, r.network, r.usdt, r.quotes[0]?.provider ?? null, r.quotes.length)
      .run();
  } catch (e) {
    console.warn("registro de cotización", String(e));
  }
}

/** Aviso de cotización al administrador: como mucho uno por persona cada 15 min (se cotiza al escribir). */
async function quoteNotice(req: Request, env: Env, cache: Cache, who: string, r: TrocadorRates): Promise<void> {
  if (!env.TELEGRAM_ADMIN_URL || !env.ADMIN_NOTIFY_KEY) return;
  const mark = new Request(`https://cache.monerop2p.internal/trocador/admin-quote?u=${who}`);
  if (await cache.match(mark)) return;
  await cache.put(mark, new Response("1", { headers: { "cache-control": `public, max-age=${QUOTE_NOTICE_S}` } }));
  await tellAdmin(env, quoteTxt(r) + "\n" + whoTxt(req));
}

/** «💬 Cotización · 50 USDT (TRC20) → XMR · mejor 0.0983 XMR (StealthEx)». */
export function quoteTxt(r: Pick<TrocadorRates, "usdt" | "ticker" | "network" | "side" | "quotes">): string {
  const best = r.quotes[0];
  const coin = coinTxt(r.ticker, r.network);
  const pairTxt = r.side === "buy" ? `${r.usdt} ${coin} → XMR` : `${r.usdt} XMR → ${coin}`;
  const bestTxt = best ? ` · mejor ${best.amount_to} ${r.side === "buy" ? "XMR" : r.ticker.toUpperCase()} (${best.provider})` : " · sin ofertas";
  return `💬 Cotización · ${pairTxt}${bestTxt}`;
}

interface TradeBody {
  rate_id?: unknown;
  provider?: unknown;
  fixed?: unknown;
  usdt?: unknown;
  amount?: unknown;
  ticker?: unknown;
  network?: unknown;
  side?: unknown;
  address?: unknown;
  address_memo?: unknown;
  refund?: unknown;
  notify?: unknown;
  proof?: unknown;
}

const XMR_MAIN = /^[48][1-9A-HJ-NP-Za-km-z]{94}([1-9A-HJ-NP-Za-km-z]{11})?$/;
const EVM = /^0x[0-9a-fA-F]{40}$/;
const str = (v: unknown, max = 200): string => (typeof v === "string" ? v.slice(0, max) : "");
/** Monto: Trocador lo manda como número o como texto. */
const amt = (v: unknown): string => (typeof v === "number" && Number.isFinite(v) ? String(v) : str(v, 40));

/** Datos públicos de un intercambio (nunca la IP ni el navegador). */
/**
 * Fecha de Trocador → segundos Unix. Acepta número (segundos o milisegundos) o texto de fecha;
 * un texto sin zona horaria se toma como UTC. Devuelve 0 si no se entiende.
 */
export function unixTime(v: unknown): number {
  if (typeof v === "number" && Number.isFinite(v) && v > 0) return Math.floor(v > 1e12 ? v / 1000 : v);
  if (typeof v !== "string" || !v.trim()) return 0;
  const s = v.trim();
  if (/^\d+(\.\d+)?$/.test(s)) return unixTime(Number(s));
  const iso = s.replace(" ", "T");
  const ms = Date.parse(/[zZ]|[+-]\d\d:?\d\d$/.test(iso) ? iso : `${iso}Z`);
  return Number.isFinite(ms) ? Math.floor(ms / 1000) : 0;
}

const sub = (v: unknown, k: string): unknown => (v && typeof v === "object" ? (v as Record<string, unknown>)[k] : undefined);

function publicTrade(t: Record<string, unknown>) {
  // Hora en que vence el intercambio (quotes.expiresAt) y hash del pago final (details.hashout).
  const expires = unixTime(sub(t.quotes, "expiresAt") ?? t.expiresAt);
  const hashout = str(sub(t.details, "hashout"), 200).trim();
  return {
    ...(expires ? { expires_at: expires } : {}),
    ...(/^[A-Za-z0-9:_-]{8,200}$/.test(hashout) ? { hashout } : {}),
    trade_id: String(t.trade_id ?? ""),
    ticker_from: str(t.ticker_from),
    network_from: str(t.network_from),
    ticker_to: str(t.ticker_to),
    network_to: str(t.network_to),
    provider: str(t.provider),
    status: str(t.status) || "new",
    amount_from: amt(t.amount_from),
    amount_to: amt(t.amount_to),
    address_provider: str(t.address_provider),
    address_provider_memo: str(t.address_provider_memo),
    id_provider: str(t.id_provider),
    password: str(t.password),
    fixed: truthy(t.fixed),
  };
}

/**
 * Wallet interna en la que se recibe una moneda, o null si la plataforma no tiene wallet para ella.
 * Igual que internalAsset() de web/src/p2p/swap.ts.
 */
export function internalAsset(side: Side, coin: { ticker: string; network: string }): "xmr" | "evm" | null {
  if (side === "buy") return "xmr";
  return coin.network === "Arbitrum" && (coin.ticker === "usdt" || coin.ticker === "usdc" || coin.ticker === "eth") ? "evm" : null;
}

const PROOF_MAX_AGE_S = 86400;
const PROOF_MAX_AHEAD_S = 600;

/**
 * Intercambio hecho CON cuenta: lo comprado solo puede llegar a una wallet de esa cuenta. La cuenta
 * lo declara firmando la dirección con su llave (mismo mensaje que «recibir por apodo», sin publicarla).
 * Si la moneda no tiene wallet interna, el destino es libre. Es una regla de producto: el exchange
 * sin cuenta sigue aceptando cualquier dirección.
 */
async function requireOwnWallet(account: string, side: Side, coin: { ticker: string; network: string }, address: string, proof: unknown): Promise<void> {
  const asset = internalAsset(side, coin);
  if (!asset) return;
  const fail = () => new HttpError(400, "con tu cuenta, lo que compras llega a tu wallet de la plataforma; para otra dirección usa el exchange sin cuenta");
  const p = proof as { at?: unknown; sig?: unknown } | null;
  const at = p?.at;
  const sig = typeof p?.sig === "string" ? p.sig : "";
  const now = Math.floor(Date.now() / 1000);
  if (typeof at !== "number" || !Number.isInteger(at) || at > now + PROOF_MAX_AHEAD_S || at < now - PROOF_MAX_AGE_S || !/^0x[0-9a-fA-F]{130}$/.test(sig)) throw fail();
  const ok = await verifyMessage({ address: getAddress(account), message: addressMessage(account, "mainnet", asset, address, at), signature: sig as `0x${string}` }).catch(() => false);
  if (!ok) throw fail();
}

/** POST /v1/trocador/trades — crea el intercambio con la cotización elegida y guarda los datos del usuario. */
async function createTrade(req: Request, env: Env): Promise<Response> {
  const { raw, data } = await readJson<TradeBody>(req);
  // Con cabeceras de firma es un intercambio hecho con cuenta (no se guarda cuál: solo se aplica la regla).
  const account = req.headers.get("x-signature") ? await verifyMaker(req, "/v1/trocador/trades", raw) : null;
  const rateId = str(data.rate_id, 100);
  const provider = str(data.provider, 100);
  const address = str(data.address, 120).trim();
  const refund = str(data.refund, 130).trim();
  const usdt = decimal(data.amount ?? data.usdt, "amount");
  const coin = await coinFrom(env, data.ticker, data.network);
  const side = sideOf(data.side);
  const memo = str(data.address_memo, 100).trim();
  // Código de aviso que da el bot de Telegram al abrir el exchange (opcional).
  const notify = /^[0-9a-f]{32}$/.test(str(data.notify, 32)) ? str(data.notify, 32) : null;
  if (!/^[A-Za-z0-9_-]{4,100}$/.test(rateId)) throw new HttpError(400, "rate_id inválido");
  if (!/^[\w .()-]{1,60}$/.test(provider)) throw new HttpError(400, "provider inválido");
  // Dirección donde el usuario recibe: XMR al comprar, la otra moneda al vender. El reembolso es de lo que envía.
  const coinAddr = (a: string) => (a.startsWith("0x") ? EVM.test(a) : /^[A-Za-z0-9:_.-]{10,128}$/.test(a));
  if (side === "buy") {
    if (!XMR_MAIN.test(address)) throw new HttpError(400, "dirección de Monero inválida");
    if (refund && !coinAddr(refund)) throw new HttpError(400, "dirección de reembolso inválida");
  } else {
    if (XMR_MAIN.test(address) || !coinAddr(address)) throw new HttpError(400, "dirección de destino inválida");
    if (refund && !XMR_MAIN.test(refund)) throw new HttpError(400, "el reembolso debe ser una dirección de Monero");
    if (coin.memo && !/^[A-Za-z0-9 _.:-]{1,100}$/.test(memo)) throw new HttpError(400, "esta moneda necesita memo o tag");
  }
  if (account) await requireOwnWallet(account, side, coin, address, data.proof);
  await limitTrocador(env, req);
  if (side === "sell") {
    // Una sola consulta extra, solo al crear: que la dirección sirva para esa moneda y red.
    const v = await trocador(env, "validateaddress", { ticker: coin.ticker, network: coin.network, address });
    if (!truthy(v.result)) throw new HttpError(400, "la dirección no es válida para esa moneda y red");
  }

  const site = env.API_URL || "https://api.monerop2p.app";
  const params: Record<string, string> = {
    id: rateId,
    ...pair(side, coin),
    amount_from: usdt,
    address,
    address_memo: side === "sell" && coin.memo ? memo : "0",
    provider,
    fixed: truthy(data.fixed) ? "True" : "False",
    min_kycrating: env.TROCADOR_MIN_KYC || "B",
    markup: env.TROCADOR_MARKUP || "0",
  };
  if (refund) Object.assign(params, { refund, refund_memo: "0" });
  if (env.TROCADOR_WEBHOOK_KEY) Object.assign(params, { webhook: `${site}/v1/trocador/webhook`, webhook_key: env.TROCADOR_WEBHOOK_KEY });
  // A veces el exchange elegido no logra crear el intercambio (falla suya, no de los datos): se dice
  // claro para que el usuario elija otro de la lista, en vez de mostrar el error genérico de Trocador.
  const body = await trocador(env, "new_trade", params).catch((e) => {
    if (e instanceof HttpError && /could not be generated/i.test(e.message)) throw new HttpError(502, `${provider} no pudo crear el cambio en este momento. Elige otro exchange de la lista; no se envió nada.`);
    throw e;
  });
  let trade = publicTrade(body);
  // Si Trocador no repite el par, se completa con el que se pidió (para la app y los avisos).
  const asked = pair(side, coin);
  trade = { ...trade, ticker_from: trade.ticker_from || asked.ticker_from!, network_from: trade.network_from || asked.network_from!, ticker_to: trade.ticker_to || asked.ticker_to!, network_to: trade.network_to || asked.network_to! };
  if (!trade.trade_id || !trade.address_provider) throw new HttpError(502, "Trocador no devolvió la dirección de depósito");
  // new_trade no trae la hora de vencimiento; la consulta de estado sí (quotes.expiresAt). Una sola petición.
  if (!trade.expires_at) {
    try {
      const st = await trocador(env, "trade", { id: trade.trade_id });
      const exp = publicTrade((Array.isArray(st) ? st[0] : st) as Record<string, unknown>).expires_at;
      if (exp) trade = { ...trade, expires_at: exp };
    } catch (e) {
      console.warn("trocador vencimiento", trade.trade_id, String(e));
    }
  }

  // Conservación exigida por los proveedores de Trocador (ver la política de privacidad).
  const cf = (req as Request & { cf?: { country?: string } }).cf;
  const now = Date.now();
  await env.DB.prepare(
    `INSERT OR REPLACE INTO trocador_trades
       (trade_id, created_at, updated_at, ip, country, lang, user_agent, provider, amount_from, amount_to, status, data, notify)
     VALUES (?1, ?2, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)`,
  )
    .bind(
      trade.trade_id,
      now,
      clientIp(req),
      cf?.country ?? null,
      (req.headers.get("accept-language") ?? "").slice(0, 200),
      (req.headers.get("user-agent") ?? "").slice(0, 500),
      trade.provider,
      trade.amount_from,
      trade.amount_to,
      trade.status,
      JSON.stringify(trade),
      notify,
    )
    .run();
  const exp = trade.expires_at ? ` · vence ${new Date(trade.expires_at * 1000).toISOString().slice(11, 16)} UTC` : "";
  await tellAdmin(env, `🟡 Operación abierta · ${trade.trade_id}\n${tradeTxt(trade)} · ${trade.provider}${exp}\n${whoTxt(req)} · ${account ? "con cuenta" : "sin cuenta"}`);
  return json(trade);
}

/** GET /v1/trocador/trades/:id — estado desde nuestra base (lo actualiza el webhook). */
async function getTrade(env: Env, id: string): Promise<Response> {
  const row = await env.DB.prepare("SELECT status, created_at, updated_at, data, notify FROM trocador_trades WHERE trade_id = ?1")
    .bind(id)
    .first<{ status: string; created_at: number; updated_at: number; data: string; notify: string | null }>();
  if (!row) throw new HttpError(404, "intercambio no encontrado");
  let trade = JSON.parse(row.data) as ReturnType<typeof publicTrade>;
  // Respaldo por si el webhook no llega (ver statusGap). La marca se pone antes de consultar,
  // así varias pestañas abiertas no multiplican las peticiones a Trocador.
  const now = Date.now();
  if (!FINAL.has(row.status) && now - row.updated_at > statusGap(row.created_at, now) && env.TROCADOR_API_KEY) {
    const claimed = await env.DB.prepare("UPDATE trocador_trades SET updated_at = ?2 WHERE trade_id = ?1 AND updated_at = ?3").bind(id, now, row.updated_at).run();
    if (!claimed.meta.changes) return json(trade);
    try {
      const body = await trocador(env, "trade", { id });
      trade = await saveStatus(env, Array.isArray(body) ? (body[0] as Record<string, unknown>) : body, trade, row.notify);
    } catch (e) {
      console.warn("trocador status", id, String(e));
    }
  }
  return json(trade);
}

async function saveStatus(env: Env, body: Record<string, unknown>, prev?: ReturnType<typeof publicTrade>, notify?: string | null) {
  const next = publicTrade(body);
  const merged = { ...prev, ...Object.fromEntries(Object.entries(next).filter(([, v]) => v !== "" && v !== false)) } as ReturnType<typeof publicTrade>;
  await env.DB.prepare("UPDATE trocador_trades SET status = ?2, updated_at = ?3, amount_to = ?4, data = ?5 WHERE trade_id = ?1")
    .bind(merged.trade_id, merged.status, Date.now(), merged.amount_to, JSON.stringify(merged))
    .run();
  if (notify && merged.status !== prev?.status) await tellTelegram(env, notify, merged.trade_id, merged.status);
  if (merged.status !== prev?.status) {
    const text = statusNotice(merged, Number(env.TROCADOR_MARKUP || "0"));
    if (text) await tellAdmin(env, text);
  }
  return merged;
}

const STABLE = new Set(["usdt", "usdc", "dai", "usde", "pyusd"]);
const QUOTE_NOTICE_S = 900;
/** «USDT (TRC20)»; la red se omite si es la principal de la moneda. */
export const coinTxt = (ticker: string, network: string): string => `${ticker.toUpperCase()}${network && network !== "Mainnet" ? ` (${network})` : ""}`;
type PublicTrade = ReturnType<typeof publicTrade>;
/** «50 USDT (TRC20) → 0.0983 XMR». */
export const tradeTxt = (t: Pick<PublicTrade, "ticker_from" | "network_from" | "ticker_to" | "network_to" | "amount_from" | "amount_to">): string =>
  `${t.amount_from} ${coinTxt(t.ticker_from, t.network_from)} → ${t.amount_to || "?"} ${coinTxt(t.ticker_to, t.network_to)}`;

/** Texto para el administrador cuando cambia el estado de un intercambio, o null si no se avisa. */
export function statusNotice(t: PublicTrade, markupPct: number): string | null {
  const head = (icon: string, label: string) => `${icon} ${label} · ${t.trade_id}\n${tradeTxt(t)} · ${t.provider}`;
  switch (t.status) {
    case "confirming":
      return head("📥", "Depósito recibido");
    case "finished": {
      // Margen propio aproximado, solo cuando un lado es stablecoin (≈ dólares).
      const usd = STABLE.has(t.ticker_from) ? Number(t.amount_from) : STABLE.has(t.ticker_to) ? Number(t.amount_to) : NaN;
      const fee = markupPct > 0 && Number.isFinite(usd) ? ` · tu margen ≈ ${((usd * markupPct) / 100).toFixed(2)} USD (${markupPct} %)` : "";
      return head("✅", "Completada") + fee;
    }
    case "expired":
      return head("⏳", "No mandó") + "\nVenció sin depósito.";
    case "failed":
      return head("⚠️", "Falló");
    case "refunded":
      return head("⚠️", "Reembolsado");
    case "halted":
      return head("⚠️", "Detenido por el exchange");
    case "paid partially":
      return head("⚠️", "Pago parcial");
    default:
      return null;
  }
}

/** «US · es-MX · Android Chrome · AS de la red · desde exchange». Solo para el administrador. */
export function whoTxt(req: Request): string {
  const cf = (req as Request & { cf?: { country?: string; asOrganization?: string } }).cf;
  const lang = (req.headers.get("accept-language") ?? "").split(",")[0]?.trim() || "?";
  const ua = req.headers.get("user-agent") ?? "";
  const os = /android/i.test(ua) ? "Android" : /iphone|ipad/i.test(ua) ? "iPhone" : /windows/i.test(ua) ? "Windows" : /mac os/i.test(ua) ? "Mac" : /linux/i.test(ua) ? "Linux" : "";
  const br = /edg\//i.test(ua) ? "Edge" : /opr\//i.test(ua) ? "Opera" : /firefox/i.test(ua) ? "Firefox" : /chrome/i.test(ua) ? "Chrome" : /safari/i.test(ua) ? "Safari" : "";
  const bot = /bot|crawl|spider|curl|python|node-fetch|axios|headless|go-http/i.test(ua) ? "🤖 " : "";
  const ref = req.headers.get("origin") || req.headers.get("referer") || "";
  let host = "";
  try {
    host = ref ? new URL(ref).hostname : "";
  } catch {
    host = "";
  }
  const from = host === "fiat.monerop2p.app" ? "Fiat" : /(^|\.)monerop2p\.app$/.test(host) ? "exchange" : host || "API directa";
  const net = cf?.asOrganization ? ` · ${cf.asOrganization.slice(0, 40)}` : "";
  return `${cf?.country ?? "??"} · ${lang} · ${bot}${[os, br].filter(Boolean).join(" ") || ua.slice(0, 40) || "sin navegador"}${net} · desde ${from}`;
}

/** Manda un aviso al chat del administrador por el worker de Fiat. Nunca rompe el flujo. */
async function tellAdmin(env: Env, text: string): Promise<void> {
  if (!env.TELEGRAM_ADMIN_URL || !env.ADMIN_NOTIFY_KEY) return;
  try {
    const r = await fetch(env.TELEGRAM_ADMIN_URL, {
      method: "POST",
      headers: { "content-type": "application/json", "x-admin-key": env.ADMIN_NOTIFY_KEY },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) console.warn("aviso admin", r.status, await r.text().catch(() => ""));
  } catch (e) {
    console.warn("aviso admin", String(e));
  }
}

/** Avisa el cambio de estado al chat de Telegram que abrió el exchange. Solo viajan el código, el ID y el estado. */
async function tellTelegram(env: Env, token: string, tradeId: string, status: string): Promise<void> {
  if (!env.TELEGRAM_NOTIFY_URL) return;
  try {
    await fetch(env.TELEGRAM_NOTIFY_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token, trade_id: tradeId, status }),
      signal: AbortSignal.timeout(5000),
    });
  } catch (e) {
    console.warn("aviso de telegram", tradeId, String(e));
  }
}

function sameKey(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

/** POST /v1/trocador/webhook — Trocador avisa cada cambio de estado (cabecera Webhook-Key). */
async function webhook(req: Request, env: Env): Promise<Response> {
  const key = req.headers.get("webhook-key") ?? "";
  if (!env.TROCADOR_WEBHOOK_KEY || !sameKey(key, env.TROCADOR_WEBHOOK_KEY)) throw new HttpError(401, "webhook no autorizado");
  const { data } = await readJson<Record<string, unknown>>(req);
  const id = String(data.trade_id ?? "");
  const row = await env.DB.prepare("SELECT data, notify FROM trocador_trades WHERE trade_id = ?1").bind(id).first<{ data: string; notify: string | null }>();
  if (!row) return json({ ok: true, ignored: true });
  await saveStatus(env, data, JSON.parse(row.data), row.notify);
  // Registro corto de cada aviso, para saber en qué pasos avisa Trocador.
  const mark = `${str(data.status, 30) || "?"}@${Math.floor(Date.now() / 1000)};`;
  await env.DB.prepare("UPDATE trocador_trades SET hooks = substr(coalesce(hooks, '') || ?2, -500) WHERE trade_id = ?1").bind(id, mark).run();
  return json({ ok: true });
}

/** Sitios de los que Trocador toma íconos y logos. Solo estos se sirven a través de nuestra API. */
const IMG_HOSTS = new Set(["trocador.app", "static.coinpaprika.com", "content-api.changenow.io", "images.letsexchange.io", "exolix.com"]);
const IMG_MAX = 300 * 1024;

export function imgAllowed(u: string): boolean {
  try {
    const url = new URL(u);
    return url.protocol === "https:" && IMG_HOSTS.has(url.hostname) && u.length <= 400 && /\.(svg|png|jpe?g|webp)$/i.test(url.pathname);
  } catch {
    return false;
  }
}

/**
 * GET /v1/trocador/img?u=<url> — ícono o logo de un sitio permitido, guardado 30 días en la caché.
 * Así el navegador del usuario solo habla con nuestra API, nunca con esos sitios.
 */
async function img(url: URL): Promise<Response> {
  const u = url.searchParams.get("u") ?? "";
  if (!imgAllowed(u)) throw new HttpError(400, "imagen no permitida");
  const cache = caches.default;
  const key = new Request(`https://cache.monerop2p.internal/trocador/img?u=${encodeURIComponent(u)}`);
  const hit = await cache.match(key);
  if (hit) return new Response(hit.body, hit);
  let r: Response;
  try {
    r = await fetch(u, { signal: AbortSignal.timeout(10_000), redirect: "manual" });
  } catch {
    throw new HttpError(502, "no se pudo descargar la imagen");
  }
  const type = (r.headers.get("content-type") ?? "").split(";")[0]!.trim().toLowerCase();
  // Workers no admite redirect: "error"; con "manual" una redirección llega como 3xx y se rechaza aquí.
  if (!r.ok || !/^image\/(svg\+xml|png|jpeg|webp)$/.test(type)) throw new HttpError(502, "la imagen no es válida");
  const body = await r.arrayBuffer();
  if (body.byteLength > IMG_MAX) throw new HttpError(502, "imagen demasiado grande");
  const res = new Response(body, {
    headers: {
      "content-type": type,
      "cache-control": "public, max-age=2592000, immutable",
      // Un SVG abierto directamente no puede ejecutar nada en nuestro dominio.
      "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  });
  await cache.put(key, res.clone());
  return res;
}

/** Rutas de Trocador. El webhook va aparte porque no pasa por el límite por IP ni el bloqueo por región. */
export async function handleTrocador(req: Request, env: Env, url: URL): Promise<Response | null> {
  const p = url.pathname;
  if (p === "/v1/trocador/img" && req.method === "GET") return img(url);
  if (p === "/v1/trocador/coins" && req.method === "GET") {
    apiKey(env);
    return json(await coinList(env), 200, { "cache-control": "public, max-age=3600" });
  }
  if (p === "/v1/trocador/rates" && req.method === "GET") return rates(req, env, url);
  if (p === "/v1/trocador/trades" && req.method === "POST") return createTrade(req, env);
  const m = /^\/v1\/trocador\/trades\/([A-Za-z0-9_-]{2,100})$/.exec(p);
  if (m && req.method === "GET") return getTrade(env, m[1]!);
  return null;
}

export function isTrocadorWebhook(req: Request, url: URL): boolean {
  return url.pathname === "/v1/trocador/webhook" && req.method === "POST";
}
export { webhook as trocadorWebhook };

/**
 * Cron: intercambios que siguen abiertos 45 min después de crearse (el cliente cerró la pestaña y no llegó
 * el webhook). Se consulta una vez cada 30 min como mucho, hasta 10 por pasada y solo los de las últimas 48 h,
 * para que el aviso «No mandó» o «Completada» llegue de todos modos.
 */
export async function sweepTrocador(env: Env): Promise<number> {
  if (!env.TROCADOR_API_KEY) return 0;
  const t = Date.now();
  const rows = await env.DB.prepare(
    `SELECT trade_id, updated_at, data, notify FROM trocador_trades
      WHERE status NOT IN ('finished','failed','refunded','expired','halted','paid partially')
        AND created_at < ?1 AND created_at > ?2 AND updated_at < ?3
      ORDER BY created_at LIMIT 10`,
  )
    .bind(t - 45 * 60_000, t - 60 * 86_400_000, t - 30 * 60_000)
    .all<{ trade_id: string; updated_at: number; data: string; notify: string | null }>();
  let n = 0;
  for (const row of rows.results) {
    const claimed = await env.DB.prepare("UPDATE trocador_trades SET updated_at = ?2 WHERE trade_id = ?1 AND updated_at = ?3").bind(row.trade_id, t, row.updated_at).run();
    if (!claimed.meta.changes) continue;
    try {
      const body = await trocador(env, "trade", { id: row.trade_id });
      await saveStatus(env, (Array.isArray(body) ? body[0] : body) as Record<string, unknown>, JSON.parse(row.data), row.notify);
      n++;
    } catch (e) {
      console.warn("trocador sweep", row.trade_id, String(e));
    }
  }
  return n;
}

/** Borrado automático si se configura TROCADOR_RETENTION_DAYS (vacío = se conservan, como pide Trocador). */
export async function purgeTrocador(env: Env): Promise<number> {
  // Las cotizaciones solo sirven para medir: se borran a los 90 días siempre.
  await env.DB.prepare("DELETE FROM trocador_quotes WHERE created_at < ?1").bind(Date.now() - 90 * 86_400_000).run().catch(() => undefined);
  const days = Number(env.TROCADOR_RETENTION_DAYS || "0");
  if (!(days > 0)) return 0;
  const r = await env.DB.prepare("DELETE FROM trocador_trades WHERE created_at < ?1").bind(Date.now() - days * 86_400_000).run();
  return r.meta.changes ?? 0;
}
