/**
 * App del swap (lado del taker). Corre solo en /es/app/ y /en/app/.
 * Orden obligatorio: llaves → respuesta del maker verificada → ARCHIVO DE RECUPERACIÓN →
 * depósito → seguimiento automático (verificar XMR, setReady o reembolso, barrido).
 */
import type { Address, Hex } from "viem";
import { api, type MakerReply, type Offer } from "./api";
import { API_URL, DRAFT_UI, isDeployed, NETWORKS, POLICY, selectedNetwork, validXmrAddress, type EvmNetwork } from "./config";

/**
 * La app se publica en dos sitios: el exchange (monerop2p.app, solo exchanges instantáneos de Trocador) y el
 * swap atómico (atomic.monerop2p.app, PUBLIC_SITE=atomic, solo makers). En cada uno se apaga lo del otro.
 */
const ATOMIC_SITE = import.meta.env.PUBLIC_SITE === "atomic";
/**
 * Por ahora el sitio atómico funciona como antes: si ningún maker cubre el monto, o es otra moneda o vender XMR,
 * muestra los exchanges de Trocador ahí mismo. En false, en vez de eso manda al exchange de monerop2p.app.
 */
const ATOMIC_TROCADOR_FALLBACK = true;
/** Portada del exchange en el idioma de la página (el aviso del sitio atómico manda ahí). */
const exchangeUrl = (lang: string) =>
  `${((import.meta.env.PUBLIC_SITE_URL as string | undefined) ?? "https://monerop2p.app").replace(/\/$/, "")}/${lang}/app/`;
import { availableRange, quotesFor } from "./quick";
import { coinById, coinId, DEFAULT_COIN, iconEl, networkName, type Coin } from "./coins";
import { mountCoinPicker } from "./coin-picker";
import type { TrocadorQuote, TrocadorRates, TrocadorTrade } from "./api";
import { decide, type Action, type XmrCheck } from "./decide";
import { Evm, type WalletStep } from "./evm";
import { walletAddressButton } from "./wallet-provider";
import { t, type Key, type Lang } from "./i18n";
import { decryptRecovery, encryptRecovery, recoveryFilename, type RecoveryFile } from "./recovery";
import { cryptoLib, xmrLib } from "./libs";
import { attention, setStage, startLoading, type Stage } from "./ui";
import { initTelegram } from "../p2p/tg";
import { qrSvg } from "../p2p/qr";

interface PublicMessage {
  spend_public_ed25519: string;
  public_secp256k1: string;
  contract_commitment: string;
  view_private: string;
  dleq_proof: string;
}

interface SwapState {
  v: 1;
  network: string;
  created_at: number;
  usdt: string;
  offer: Offer;
  destination: string; // dirección Monero del usuario
  node: string;
  keys: { spend_private: string; contract_secret: Hex; message: PublicMessage };
  room?: { id: string; token: string };
  reply?: MakerReply;
  shared?: { address: string; private_view_key: string };
  recovery_saved: boolean;
  salt?: Hex;
  escrow?: Address;
  deposit_tx?: Hex;
  deposit_block?: number;
  xmr_lock?: { txid: string; tx_key: string; xmr_atomic: number };
  xmr_check?: { received: string; confirmations: number };
  ready_tx?: Hex;
  refund_tx?: Hex;
  sweep_txids?: string[];
  restore_height?: number;
  last_seq: number;
}

const STORAGE_KEY = "xmrp2p:swap";
/** Intercambio de Trocador en curso (sin datos secretos), para retomarlo al recargar la página. */
const TROC_KEY = "xmrp2p:trocador";
/** Código que da el bot de Telegram al abrir el exchange: con él se avisa del intercambio en el chat. */
const TG_NOTIFY_KEY = "xmrp2p:tg-notify";

/** Abierto desde el bot: guarda el código de aviso (solo en esta sesión) y limpia la URL de datos de Telegram. */
function telegramStart(): void {
  try {
    const n = new URLSearchParams(location.search).get("n");
    if (n && /^[0-9a-f]{32}$/.test(n)) sessionStorage.setItem(TG_NOTIFY_KEY, n);
  } catch {
    /* sin almacenamiento */
  }
  initTelegram(["trade", "usdt"]);
}

function telegramNotify(): string | null {
  try {
    return sessionStorage.getItem(TG_NOTIFY_KEY);
  } catch {
    return null;
  }
}
const TROC_RESUME_MS = 24 * 3600_000;
const TROC_FINAL = new Set(["finished", "failed", "refunded", "expired", "halted"]);
interface TrocView {
  id: string;
  amount: string;
  pay: string;
  net: string;
  gets: string;
  /** Cuándo se creó (ms), para no retomarlo después de 24 h. */
  at: number;
}

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const hex32 = () => `0x${[...crypto.getRandomValues(new Uint8Array(32))].map((b) => b.toString(16).padStart(2, "0")).join("")}` as Hex;

/** Monto con hasta 6 decimales y sin ceros de más (para montos de otras monedas). */
function fmtAmount(v: string | number): string {
  const n = Number(v);
  return Number.isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: 6, useGrouping: false }) : String(v);
}

export class SwapApp {
  private state: SwapState | null = null;
  private passphrase = "";
  private evm: Evm | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private busy = false;
  /** Exchange: solo dinero real cuando está activo (sin modo práctica). Un swap reanudado usa la suya. */
  private net: EvmNetwork = selectedNetwork(undefined, false);

  constructor(private lang: Lang) {}

  // ------------------------------------------------------------------ arranque

  async mount(): Promise<void> {
    telegramStart();
    const net = this.net;
    document.body.dataset.net = net.testnet ? "test" : "real";
    if (!isDeployed(net)) this.banner(t(this.lang, "not_deployed"), "warn");
    $<HTMLInputElement>("node").value = net.monero.defaultNode;
    if (net.maxUsdt) $<HTMLInputElement>("usdt").placeholder = `5–${net.maxUsdt}`;
    // Cada acción desactiva su botón y muestra un spinner mientras corre: un segundo clic no hace nada.
    const submitter = (e: Event) => (e as SubmitEvent).submitter;
    $("form-start").addEventListener("submit", (e) => (e.preventDefault(), this.guard(() => this.start(), submitter(e), "loading_request")));
    $("btn-recovery").addEventListener("click", (e) => this.guard(() => this.downloadRecovery(), e.currentTarget as Element));
    $("btn-deposit").addEventListener("click", (e) => this.guard(() => this.deposit(), e.currentTarget as Element, "loading_wallet"));
    $("btn-action").addEventListener("click", (e) => this.guard(() => this.runAction(), e.currentTarget as Element, "loading_wallet"));
    $("form-restore").addEventListener("submit", (e) => (e.preventDefault(), this.guard(() => this.restore(), submitter(e))));
    $("btn-offers").addEventListener("click", (e) => this.guard(() => this.loadOffers(), e.currentTarget as Element, "loading_offers"));
    setStage("step-start");
    window.addEventListener("beforeunload", (e) => {
      if (this.state && !this.finished()) {
        e.preventDefault();
        e.returnValue = "";
      }
    });
    // Un swap guardado no debe bloquear uno nuevo: se muestra el aviso de reanudar junto al formulario.
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      let deposited = false;
      try {
        deposited = !!(JSON.parse(saved) as RecoveryFile).hint?.escrow;
      } catch {
        /* archivo ilegible: se puede descartar */
      }
      $("step-restore").hidden = false;
      $("saved-note").textContent = t(this.lang, deposited ? "saved_with_deposit" : "saved_without_deposit");
      $("btn-discard").addEventListener("click", () => {
        if (window.confirm(t(this.lang, deposited ? "discard_confirm_deposit" : "discard_confirm"))) {
          localStorage.removeItem(STORAGE_KEY);
          $("step-restore").hidden = true;
        }
      });
    }
    // La vista simple se conecta antes de cargar ofertas: un clic temprano no debe recargar la página.
    if (DRAFT_UI) this.mountQuick();
    if (DRAFT_UI) void this.trocResume();
    // El exchange no muestra makers: solo el sitio atómico carga sus ofertas.
    if (ATOMIC_SITE || !DRAFT_UI) await this.loadOffers();
    this.applyDeepLink();
    void this.attachWallet();
  }

  /** Ofertas vigentes (las usa la vista simple). */
  private offers: Offer[] = [];

  // ------------------------------------------------------------------ vista simple (borrador)

  private mountQuick(): void {
    const input = $<HTMLInputElement>("quick-usdt");
    const pre = new URLSearchParams(location.search).get("usdt");
    if (pre) input.value = pre;
    $("form-quick").addEventListener("submit", (e) => {
      e.preventDefault();
      void this.guard(() => this.quickSearch(), (e as SubmitEvent).submitter, "loading_offers");
    });
    $("form-troc").addEventListener("submit", (e) => {
      e.preventDefault();
      void this.guard(() => this.trocCreate(), (e as SubmitEvent).submitter);
    });
    $("troc-copy").addEventListener("click", () => void navigator.clipboard?.writeText($("troc-addr").textContent ?? ""));
    $("troc-link-copy").addEventListener("click", () => void navigator.clipboard?.writeText($("troc-link").textContent ?? ""));
    $("troc-hash-copy").addEventListener("click", () => void navigator.clipboard?.writeText($("troc-hash").textContent ?? ""));
    $("troc-close").addEventListener("click", () => this.trocClose());
    this.xmrAddressLabel = $("troc-address-label").textContent ?? "";
    this.coinRefundLabel = $("troc-refund-label").textContent ?? "";
    const pick = (c: Coin) => {
      this.quickCoin = c;
      $("coin-ticker").textContent = c.ticker.toUpperCase();
      $("coin-icon").replaceChildren(iconEl(c.ticker, c.img, API_URL));
      $("coin-name").textContent = networkName(c);
      this.syncSide();
    };
    mountCoinPicker(pick);
    $("quick-flip").addEventListener("click", () => this.setSide(this.side === "buy" ? "sell" : "buy"));
    const sp = new URLSearchParams(location.search);
    pick(coinById(sp.get("coin") ?? DEFAULT_COIN));
    if (sp.get("side") === "sell" && !this.net.testnet) this.setSide("sell");
  }

  /** Dirección del cambio en la vista simple: comprar XMR (por defecto) o vender XMR (solo vía Trocador). */
  private side: "buy" | "sell" = "buy";
  private xmrAddressLabel = "";
  private coinRefundLabel = "";

  private setSide(side: "buy" | "sell"): void {
    this.side = this.net.testnet ? "buy" : side;
    // El selector de moneda va en «Envías» al comprar y en «Recibes» al vender.
    $(this.side === "buy" ? "slot-send" : "slot-get").append(document.querySelector(".coin-pick")!);
    $("quick-results").hidden = true;
    $("quick-troc-pay").hidden = true;
    $<HTMLInputElement>("quick-usdt").placeholder = this.side === "buy" ? "50" : "0.5";
    this.syncSide();
  }

  /** Unidad junto al monto y textos según la dirección y la moneda elegida. */
  private syncSide(): void {
    const sell = this.side === "sell";
    const c = this.quickCoin;
    $("unit-ticker").textContent = sell ? "XMR" : c.ticker.toUpperCase();
    $("unit-icon").replaceChildren(iconEl(sell ? "xmr" : c.ticker, sell ? undefined : c.img, API_URL, 26));
    $("unit-net").textContent = sell ? "Monero" : networkName(c);
    $("quick-get-xmr").hidden = sell;
    $("quick-get-coin").hidden = !sell;
    $("quick-note").hidden = sell;
    $("quick-flip").classList.toggle("on", sell);
  }

  // ------------------------------------------------------------------ Trocador (API)

  private trocRates: TrocadorRates | null = null;
  private trocPick: TrocadorQuote | null = null;
  private trocTimer: ReturnType<typeof setInterval> | null = null;
  /** Cuenta regresiva del intercambio de Trocador (vence si no llega el depósito a tiempo). */
  private trocClock: ReturnType<typeof setInterval> | null = null;
  private trocExpires = 0;
  private trocState = "";
  /** Lo que recibe el usuario (XMR al comprar, la moneda al vender), para los textos de estado. */
  private trocGets = "XMR";

  /** Muestra las cotizaciones de Trocador en la lista. Devuelve false si no hay (se usa el widget). */
  private trocCoin: Coin = coinById(DEFAULT_COIN);
  /** Moneda elegida en la vista simple (USDT en Arbitrum por defecto). */
  private quickCoin: Coin = coinById(DEFAULT_COIN);

  private async trocadorList(raw: string, why: string, coin: Coin, side: "buy" | "sell" = "buy"): Promise<boolean> {
    let rates: TrocadorRates;
    try {
      rates = await api.trocadorRates(raw, coin.ticker, coin.network, side);
      this.trocCoin = coin;
    } catch {
      return false; // API apagada o caída: queda el widget
    }
    if (!rates.quotes.length) return false;
    this.trocRates = rates;
    $("quick-why").textContent = why;
    $("quick-why").hidden = !why;
    $("quick-title").textContent = t(this.lang, "troc_title", { n: rates.quotes.length, usdt: raw, coin: side === "sell" ? "XMR" : coin.label });
    $("quick-list").replaceChildren(
      ...rates.quotes.map((q, i) => {
        const li = document.createElement("li");
        li.className = i === 0 ? "quick-item best" : "quick-item";
        const left = document.createElement("div");
        const amount = document.createElement("p");
        amount.className = "quick-amount";
        amount.textContent =
          side === "sell"
            ? `${t(this.lang, "quick_you_get")} ${fmtAmount(q.amount_to)} ${coin.ticker.toUpperCase()}`
            : `${t(this.lang, "quick_you_get")} ${Number(q.amount_to).toFixed(6)} XMR`;
        const meta = document.createElement("p");
        meta.className = "meta";
        // Tiempo estimado que manda Trocador para ese exchange (minutos).
        const eta = q.eta && q.eta > 0 ? ` · ~${Math.round(q.eta)} min` : "";
        meta.textContent = t(this.lang, "troc_meta", { provider: q.provider, kind: t(this.lang, q.fixed ? "troc_fixed" : "troc_float") }) + eta;
        if (q.logo) {
          const logo = document.createElement("img");
          logo.className = "prov-logo";
          logo.src = `${API_URL}/v1/trocador/img?u=${encodeURIComponent(q.logo)}`;
          logo.alt = "";
          logo.width = logo.height = 18;
          logo.loading = "lazy";
          logo.addEventListener("error", () => logo.replaceWith(iconEl(q.provider, undefined, "", 18)), { once: true });
          meta.prepend(logo);
        }
        left.append(amount, meta);
        if (i === 0) {
          const tag = document.createElement("span");
          tag.className = "pill best-pill";
          tag.textContent = t(this.lang, "quick_best");
          left.prepend(tag);
        }
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = i === 0 ? "btn" : "btn secondary";
        btn.textContent = t(this.lang, "quick_choose");
        btn.addEventListener("click", () => this.trocChoose(q));
        li.append(left, btn);
        return li;
      }),
    );
    $("quick-results").hidden = false;
    $("quick-results").scrollIntoView({ block: "start", behavior: "smooth" });
    return true;
  }

  private trocChoose(q: TrocadorQuote): void {
    const rates = this.trocRates;
    if (!rates || Date.now() - rates.created_at > 10 * 60_000) {
      this.banner(t(this.lang, "troc_expired"), "warn");
      return;
    }
    this.trocPick = q;
    const sell = rates.side === "sell";
    const kind = t(this.lang, q.fixed ? "troc_fixed" : "troc_float");
    $("troc-chosen").textContent = sell
      ? t(this.lang, "troc_chosen_sell", { provider: q.provider, amount: rates.usdt, get: fmtAmount(q.amount_to), coin: this.trocCoin.label, kind })
      : t(this.lang, "troc_chosen", { provider: q.provider, usdt: rates.usdt, coin: this.trocCoin.label, xmr: Number(q.amount_to).toFixed(6), kind });
    // Al vender: la dirección es de la moneda que recibes, el reembolso es en XMR y algunas redes piden memo.
    $("troc-address-label").textContent = sell ? t(this.lang, "troc_dest_label", { coin: this.trocCoin.label }) : this.xmrAddressLabel;
    $("troc-dest-memo-box").hidden = !(sell && this.trocCoin.memo);
    $<HTMLInputElement>("troc-dest-memo").required = !!(sell && this.trocCoin.memo);
    $("quick-results").hidden = true;
    $("form-troc").hidden = false;
    $("troc-deposit").hidden = true;
    $("troc-refund-label").textContent = sell ? t(this.lang, "troc_refund_xmr") : t(this.lang, "troc_refund_label", { coin: this.trocCoin.label });
    $<HTMLInputElement>("troc-refund").placeholder = !sell && this.trocCoin.evm ? "0x…" : "";
    $("quick-troc-pay").hidden = false;
    $("quick-troc-pay").scrollIntoView({ block: "start", behavior: "smooth" });
    $<HTMLInputElement>("troc-address").focus();
  }

  /** Crea el intercambio (una petición a Trocador) y muestra a dónde depositar. */
  private async trocCreate(): Promise<void> {
    const rates = this.trocRates;
    const q = this.trocPick;
    if (!rates || !q || Date.now() - rates.created_at > 10 * 60_000) throw new Error(t(this.lang, "troc_expired"));
    const address = $<HTMLInputElement>("troc-address").value.trim();
    const refund = $<HTMLInputElement>("troc-refund").value.trim();
    const coin = this.trocCoin;
    const sell = rates.side === "sell";
    const coinAddr = (a: string) => (a.startsWith("0x") ? /^0x[0-9a-fA-F]{40}$/.test(a) : /^[A-Za-z0-9:_.-]{10,128}$/.test(a));
    const memo = sell && coin.memo ? $<HTMLInputElement>("troc-dest-memo").value.trim() : "";
    if (sell) {
      if (validXmrAddress(address, this.net.monero) || !coinAddr(address)) throw new Error(t(this.lang, "troc_bad_dest", { coin: coin.label }));
      if (coin.memo && !memo) throw new Error(t(this.lang, "troc_need_memo"));
      if (refund && !validXmrAddress(refund, this.net.monero)) throw new Error(t(this.lang, "bad_address_main"));
    } else {
      if (!validXmrAddress(address, this.net.monero)) throw new Error(t(this.lang, "bad_address_main"));
      if (refund && !coinAddr(refund)) throw new Error(t(this.lang, "troc_bad_refund", { coin: coin.label }));
    }
    const trade = await api.trocadorCreate({
      rate_id: rates.rate_id,
      provider: q.provider,
      fixed: q.fixed,
      amount: rates.usdt,
      ticker: coin.ticker,
      network: coin.network,
      side: sell ? "sell" : "buy",
      address,
      ...(memo ? { address_memo: memo } : {}),
      ...(refund ? { refund } : {}),
      ...(telegramNotify() ? { notify: telegramNotify()! } : {}),
    });
    this.trocRates = null; // la cotización ya se usó
    const view: TrocView = {
      id: trade.trade_id,
      amount: trade.amount_from || rates.usdt,
      // Lo que el usuario deposita: la moneda al comprar XMR, o XMR al venderlo.
      pay: sell ? "XMR" : coin.ticker.toUpperCase(),
      net: sell ? "Monero" : networkName(coin),
      gets: sell ? coin.ticker.toUpperCase() : "XMR",
      at: Date.now(),
    };
    try {
      localStorage.setItem(TROC_KEY, JSON.stringify(view));
    } catch {
      /* sin almacenamiento: el intercambio sigue, solo no se retoma al recargar */
    }
    this.trocShow(trade, view);
  }

  /** Muestra el panel de depósito y estado de un intercambio de Trocador (nuevo o retomado). */
  private trocShow(trade: TrocadorTrade, view: TrocView): void {
    $("quick-results").hidden = true;
    $("quick-troc-pay").hidden = false;
    $("form-troc").hidden = true;
    $("troc-amount").textContent = trade.amount_from || view.amount;
    $("troc-ticker").textContent = view.pay;
    $("troc-net").textContent = view.net;
    const depositMemo = trade.address_provider_memo && trade.address_provider_memo !== "0" ? trade.address_provider_memo : "";
    $("troc-memo").textContent = depositMemo;
    $("troc-memo-box").hidden = !depositMemo;
    $("troc-addr").textContent = trade.address_provider;
    $("troc-provider").textContent = trade.provider;
    $("troc-id").textContent = trade.trade_id;
    $("troc-pid").textContent = trade.id_provider || "";
    $("troc-pid-box").hidden = !trade.id_provider;
    // Lo que llega (aprox.), el QR del depósito y el enlace para retomarlo o reclamar la garantía.
    $("troc-get").textContent = trade.amount_to ? (view.gets === "XMR" ? Number(trade.amount_to).toFixed(6) : fmtAmount(trade.amount_to)) : "";
    $("troc-get-ticker").textContent = view.gets;
    $("troc-get-box").hidden = !trade.amount_to;
    const qr = $("troc-qr");
    qr.replaceChildren();
    if (trade.address_provider) {
      try {
        qr.append(qrSvg(trade.address_provider, qr.dataset.label ?? "QR"));
      } catch {
        /* dirección demasiado larga para un QR: queda el texto y el botón de copiar */
      }
    }
    $("troc-link").textContent = `${location.origin}${location.pathname}?trade=${encodeURIComponent(trade.trade_id)}`;
    $("troc-deposit").hidden = false;
    $("troc-hash-box").hidden = true;
    $("troc-close").textContent = t(this.lang, "troc_close");
    const steps = $("troc-steps").children;
    (["troc_step_deposit", "troc_step_confirming", "troc_step_sending", "troc_step_done"] as const).forEach((k, i) => (steps[i]!.textContent = t(this.lang, k)));
    this.trocExpires = 0;
    this.trocGets = view.gets;
    if (this.trocClock) clearInterval(this.trocClock);
    this.trocClock = setInterval(() => this.trocTick(), 1000);
    if (this.trocTimer) clearInterval(this.trocTimer);
    this.trocTimer = null;
    this.trocStatus(trade);
    // Nuestro servidor guarda el estado que manda el webhook de Trocador (y, si no llega, le pregunta
    // como mucho cada 90 s): consultarlo cada 15 s no le cuesta peticiones a Trocador.
    if (!TROC_FINAL.has((trade.status || "").toLowerCase()))
      this.trocTimer = setInterval(() => {
        api.trocadorTrade(trade.trade_id).then((tr) => this.trocStatus(tr), () => {});
      }, 15_000);
  }

  /**
   * Al abrir la página retoma el intercambio de Trocador guardado (o el de ?trade=ID) mientras siga
   * vigente: esperando el depósito antes de que venza, o confirmando o enviando (hasta 24 h).
   */
  private async trocResume(): Promise<void> {
    const param = new URLSearchParams(location.search).get("trade");
    let view: TrocView | null = null;
    try {
      view = JSON.parse(localStorage.getItem(TROC_KEY) ?? "null") as TrocView | null;
    } catch {
      view = null;
    }
    if (param && /^[A-Za-z0-9_-]{2,100}$/.test(param) && view?.id !== param) view = { id: param, amount: "", pay: "", net: "", gets: "", at: Date.now() };
    if (!view?.id) return;
    if (Date.now() - view.at > TROC_RESUME_MS) return this.trocForget();
    let trade: TrocadorTrade;
    try {
      trade = await api.trocadorTrade(view.id);
    } catch (e) {
      // Si el servidor no lo conoce se olvida; si fue un error de red, se intenta en la próxima visita.
      if (/404|no encontrado|not found/i.test(String(e))) this.trocForget();
      return;
    }
    const s = (trade.status || "").toLowerCase();
    const waiting = s === "new" || s === "waiting";
    // Venció sin depósito: ya no sirve, se olvida sin mostrarlo.
    if (s === "expired" || (waiting && trade.expires_at && trade.expires_at * 1000 < Date.now())) return this.trocForget();
    const up = (x?: string) => (x ?? "").toUpperCase();
    this.trocShow(trade, {
      ...view,
      pay: view.pay || up(trade.ticker_from),
      net: view.net || (trade.ticker_from === "xmr" ? "Monero" : trade.network_from),
      gets: view.gets || up(trade.ticker_to) || "XMR",
    });
    $("troc-chosen").textContent = TROC_FINAL.has(s) ? "" : t(this.lang, "troc_resumed");
    $("quick-troc-pay").scrollIntoView({ block: "start" });
  }

  private trocForget(): void {
    try {
      localStorage.removeItem(TROC_KEY);
    } catch {
      /* nada que borrar */
    }
  }

  /** «Cerrar este intercambio»: deja de seguirlo aquí (en Trocador sigue su curso). */
  private trocClose(): void {
    if (!TROC_FINAL.has(this.trocState) && !window.confirm(t(this.lang, "troc_close_confirm"))) return;
    this.trocForget();
    if (this.trocTimer) clearInterval(this.trocTimer);
    if (this.trocClock) clearInterval(this.trocClock);
    this.trocTimer = this.trocClock = null;
    $("troc-deposit").hidden = true;
    $("quick-troc-pay").hidden = true;
    $("form-troc").hidden = false;
    $("form-quick").scrollIntoView({ block: "start", behavior: "smooth" });
  }

  private trocStatus(trade: TrocadorTrade): void {
    const s = (trade.status || "new").toLowerCase();
    const key = `troc_status_${s}`;
    const label = t(this.lang, key as Key, { coin: this.trocGets });
    $("troc-status").textContent = label && label !== key ? label : trade.status;
    this.trocState = s;
    if (trade.expires_at) this.trocExpires = trade.expires_at;
    if (trade.hashout) {
      $("troc-hash-label").textContent = t(this.lang, "troc_hash");
      $("troc-hash-copy").textContent = t(this.lang, "troc_copy_hash");
      $("troc-hash").textContent = trade.hashout;
      $("troc-hash-box").hidden = false;
    }
    // Barra de pasos y explicación de lo que falta.
    const step = s === "confirming" ? 1 : s === "sending" ? 2 : s === "finished" ? 4 : 0;
    [...$("troc-steps").children].forEach((li, i) => (li.className = i < step ? "done" : i === step ? "now" : ""));
    $("troc-steps").hidden = ["failed", "halted", "refunded", "expired"].includes(s);
    const hint = s === "confirming" ? t(this.lang, "troc_hint_confirming") : s === "sending" ? t(this.lang, "troc_hint_sending", { coin: this.trocGets }) : "";
    $("troc-hint").textContent = hint;
    $("troc-hint").hidden = !hint;
    this.trocTick();
    // Terminado o fallido: se deja de consultar y ya no se retoma al recargar.
    if (TROC_FINAL.has(s)) {
      if (this.trocTimer) clearInterval(this.trocTimer);
      this.trocTimer = null;
      this.trocForget();
    }
  }

  /** Tiempo que queda para depositar; solo mientras Trocador espera el depósito. */
  private trocTick(): void {
    const el = $("troc-timer");
    const waiting = this.trocState === "new" || this.trocState === "waiting";
    const left = this.trocExpires - Math.floor(Date.now() / 1000);
    if (this.trocState === "expired" || (waiting && this.trocExpires && left <= 0)) {
      el.textContent = t(this.lang, "troc_timer_over");
      el.classList.add("over");
      el.hidden = false;
    } else if (waiting && this.trocExpires) {
      const hh = Math.floor(left / 3600);
      const mm = String(Math.floor((left % 3600) / 60)).padStart(hh ? 2 : 1, "0");
      const ss = String(left % 60).padStart(2, "0");
      el.textContent = t(this.lang, "troc_timer", { time: hh ? `${hh}:${mm}:${ss}` : `${mm}:${ss}` });
      el.classList.remove("over");
      el.hidden = false;
      return;
    } else {
      el.hidden = true;
    }
    if (this.trocClock) clearInterval(this.trocClock);
    this.trocClock = null;
  }

  /** «Intercambiar»: cotizaciones de todos los makers para el monto, o Trocador si no hay. */
  private async quickSearch(): Promise<void> {
    const raw = $<HTMLInputElement>("quick-usdt").value.trim().replace(",", ".");
    const usdt = Number(raw);
    if (!/^\d+(\.\d{1,8})?$/.test(raw) || !(usdt > 0)) throw new Error(t(this.lang, "quick_bad"));
    const coin = this.net.testnet ? coinById(DEFAULT_COIN) : this.quickCoin;
    // Sitio atómico: otra moneda o vender XMR no los hacen los makers; se manda al exchange.
    if (ATOMIC_SITE && !ATOMIC_TROCADOR_FALLBACK && !this.net.testnet && (this.side === "sell" || coinId(coin) !== DEFAULT_COIN)) {
      $("quick-results").hidden = true;
      $("quick-troc-pay").hidden = true;
      $("quick-trocador").hidden = true;
      this.goExchange("");
      return;
    }
    // Exchange (monerop2p.app): solo exchanges instantáneos de Trocador, sin ofertas de makers.
    if (!ATOMIC_SITE && !this.net.testnet) {
      $("banner").hidden = true;
      $("quick-results").hidden = true;
      $("quick-troc-pay").hidden = true;
      $("quick-trocador").hidden = true;
      if (await this.trocadorList(raw, this.side === "sell" ? t(this.lang, "sell_why", { coin: coin.label }) : "", coin, this.side)) return;
      throw new Error(t(this.lang, "backend_error"));
    }
    // Vender XMR: solo exchanges instantáneos de Trocador (los makers solo venden XMR).
    if (this.side === "sell" && !this.net.testnet) {
      $("banner").hidden = true;
      $("quick-troc-pay").hidden = true;
      $("quick-trocador").hidden = true;
      if (await this.trocadorList(raw, t(this.lang, "sell_why", { coin: coin.label }), coin, "sell")) return;
      throw new Error(t(this.lang, "backend_error"));
    }
    const viaMakers = coinId(coin) === DEFAULT_COIN;
    if (viaMakers) await this.loadOffers(); // ofertas frescas en cada búsqueda
    $("banner").hidden = true;
    const results = $("quick-results");
    const list = $("quick-list");
    const troc = $("quick-trocador");
    results.hidden = true;
    troc.hidden = true;
    $("quick-troc-pay").hidden = true;
    $("quick-why").hidden = true;
    const cap = this.net.maxUsdt;
    // Otra moneda: no hay makers, directo a los exchanges instantáneos de Trocador.
    if (!viaMakers) {
      if (await this.trocadorList(raw, t(this.lang, "quick_other", { coin: coin.label }), coin)) return;
      throw new Error(t(this.lang, "backend_error"));
    }
    const rows = cap && usdt > cap ? [] : quotesFor(this.offers, usdt);
    if (!rows.length) {
      const range = availableRange(this.offers);
      // Modo práctica: sin Trocador (solo opera con dinero real).
      if (this.net.testnet) {
        this.banner(t(this.lang, "quick_none_test", { usdt: raw, range: range ? t(this.lang, "quick_range", { min: range.min, max: range.max }) : "" }), "warn");
        return;
      }
      const why =
        cap && usdt > cap
          ? t(this.lang, "quick_over", { usdt: raw })
          : t(this.lang, "quick_none", { usdt: raw, range: range ? t(this.lang, "quick_range", { min: range.min, max: range.max }) : "" });
      // Sitio atómico: sin makers para el monto, se manda al exchange de monerop2p.app.
      if (ATOMIC_SITE && !ATOMIC_TROCADOR_FALLBACK) {
        this.goExchange(t(this.lang, "atomic_none", { usdt: raw, range: range ? t(this.lang, "quick_range", { min: range.min, max: range.max }) : "" }));
        return;
      }
      // Solo se consulta a Trocador cuando ningún maker cubre el monto (lo acordado con ellos).
      if (await this.trocadorList(raw, why, coin)) return;
      $("quick-trocador-why").textContent = why;
      // El widget llega con USDT (Arbitrum) → XMR y el monto ya puestos.
      const frame = $<HTMLIFrameElement>("trocador-frame");
      const url = new URL(frame.dataset.src ?? "https://trocador.app/widget/");
      url.searchParams.set("amount_from", raw);
      if (frame.src !== url.href) frame.src = url.href;
      troc.hidden = false;
      troc.scrollIntoView({ block: "start", behavior: "smooth" });
      return;
    }
    $("quick-title").textContent =
      rows.length === 1 ? t(this.lang, "quick_title_one", { usdt: raw }) : t(this.lang, "quick_title", { n: rows.length, usdt: raw });
    list.replaceChildren(
      ...rows.map((r, i) => {
        const li = document.createElement("li");
        li.className = i === 0 ? "quick-item best" : "quick-item";
        const left = document.createElement("div");
        const amount = document.createElement("p");
        amount.className = "quick-amount";
        amount.textContent = `${t(this.lang, "quick_you_get")} ${r.xmr.toFixed(6)} XMR`;
        const meta = document.createElement("p");
        meta.className = "meta";
        meta.textContent = t(this.lang, "quick_maker", {
          who: `${r.offer.maker.slice(0, 6)}…${r.offer.maker.slice(-4)}`,
          price: Number(r.offer.price).toFixed(2),
          min: r.offer.min_usdt,
          max: r.offer.max_usdt,
        });
        left.append(amount, meta);
        if (i === 0) {
          const tag = document.createElement("span");
          tag.className = "pill best-pill";
          tag.textContent = t(this.lang, "quick_best");
          left.prepend(tag);
        }
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = i === 0 ? "btn" : "btn secondary";
        btn.textContent = t(this.lang, "quick_choose");
        btn.addEventListener("click", () => this.quickChoose(r.offer.id, raw));
        li.append(left, btn);
        return li;
      }),
    );
    results.hidden = false;
    results.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  /** Elegir una cotización: pasa al formulario de siempre con la oferta y el monto puestos. */
  private quickChoose(offerId: string, usdt: string): void {
    $<HTMLSelectElement>("offer").value = offerId;
    $<HTMLInputElement>("usdt").value = usdt;
    $("step-quick").hidden = true;
    document.body.classList.add("chosen");
    this.show("step-start");
    $<HTMLInputElement>("destination").focus();
  }

  /** De dónde llegó el usuario (p. ej. un agregador): ?ref=… en el enlace. */
  private ref: string | undefined;

  /**
   * Enlace profundo para agregadores: /app/?usdt=50&to=<dirección XMR>&offer=<id>&ref=<origen>.
   * Solo llena el formulario: el usuario sigue revisando, descargando su respaldo y firmando.
   */
  /** Con MoneroP2P Wallet instalada: botón que llena la dirección de Monero sin copiar y pegar. */
  private async attachWallet(): Promise<void> {
    const input = $<HTMLInputElement>("destination");
    const b = await walletAddressButton(input, this.net.monero.network, this.lang === "es" ? "Usar mi MoneroP2P Wallet" : "Use my MoneroP2P Wallet", (m) => this.status(m));
    if (b) input.insertAdjacentElement("afterend", b);
  }

  private applyDeepLink(): void {
    const sp = new URLSearchParams(location.search);
    const usdt = sp.get("usdt");
    const to = sp.get("to");
    const offer = sp.get("offer");
    const ref = sp.get("ref");
    if (usdt && /^\d+(\.\d{1,6})?$/.test(usdt)) $<HTMLInputElement>("usdt").value = usdt;
    if (to && validXmrAddress(to, this.net.monero)) $<HTMLInputElement>("destination").value = to;
    const sel = $<HTMLSelectElement>("offer");
    if (offer && [...sel.options].some((o) => o.value === offer)) sel.value = offer;
    if (ref && /^[a-zA-Z0-9_-]{1,32}$/.test(ref)) this.ref = ref;
    if (usdt || to) $<HTMLInputElement>("passphrase").focus();
  }

  private async loadOffers(): Promise<Offer[]> {
    const sel = $<HTMLSelectElement>("offer");
    const keep = sel.value;
    sel.disabled = true;
    sel.classList.add("skeleton");
    if (!sel.options.length) sel.append(new Option(t(this.lang, "loading_offers")));
    try {
      const offers = await api.offers(this.net.id);
      sel.innerHTML = "";
      for (const o of offers) {
        const opt = document.createElement("option");
        opt.value = o.id;
        opt.textContent = `${o.price} USDT/XMR · ${o.min_usdt}–${o.max_usdt} USDT · ${o.maker.slice(0, 10)}…`;
        opt.dataset.offer = JSON.stringify(o);
        sel.append(opt);
      }
      this.offers = offers;
      if (offers.some((o) => o.id === keep)) sel.value = keep;
      if (!offers.length) {
        sel.append(new Option(t(this.lang, "no_offers"), ""));
        // En la vista simple no se avisa al cargar: al buscar, si no hay makers, se muestran otras opciones.
        if (!DRAFT_UI || document.body.classList.contains("chosen")) this.banner(t(this.lang, "no_offers"), "warn");
        $("trocador-alt").hidden = false;
      }
      return offers;
    } catch (e) {
      this.banner(`${t(this.lang, "backend_error")}: ${(e as Error).message}`, "warn");
      return [];
    } finally {
      sel.disabled = false;
      sel.classList.remove("skeleton");
    }
  }

  // ------------------------------------------------------------------ 1. negociar

  private async start(): Promise<void> {
    const usdt = $<HTMLInputElement>("usdt").value.trim();
    const destination = $<HTMLInputElement>("destination").value.trim();
    const pass = $<HTMLInputElement>("passphrase").value;
    const node = $<HTMLInputElement>("node").value.trim();
    const opt = $<HTMLSelectElement>("offer").selectedOptions[0];
    if (!opt?.dataset.offer) throw new Error(t(this.lang, "pick_offer"));
    const chosen = JSON.parse(opt.dataset.offer) as Offer;
    if (!/^\d+(\.\d{1,6})?$/.test(usdt)) throw new Error(t(this.lang, "bad_amount"));
    const net = this.net;
    if (!validXmrAddress(destination, net.monero)) throw new Error(t(this.lang, net.testnet ? "bad_address" : "bad_address_main"));
    if (net.maxUsdt && Number(usdt) > net.maxUsdt) {
      $("trocador-alt").hidden = false;
      throw new Error(t(this.lang, "over_cap", { max: net.maxUsdt }));
    }
    if (pass.length < 10) throw new Error(t(this.lang, "short_pass"));
    if (!node) throw new Error(t(this.lang, "need_node"));
    // Recargar las ofertas justo antes de pedir el swap: la elegida pudo vencer mientras se llenaba el formulario.
    this.status(t(this.lang, "loading_offers"));
    const offer = (await this.loadOffers()).find((o) => o.id === chosen.id);
    if (!offer) throw new Error(t(this.lang, "offer_gone"));
    if (Number(usdt) < Number(offer.min_usdt) || Number(usdt) > Number(offer.max_usdt)) {
      throw new Error(t(this.lang, "amount_range", { min: offer.min_usdt, max: offer.max_usdt }));
    }
    this.passphrase = pass;

    const c = await cryptoLib();
    const keys = JSON.parse(c.generateKeys()) as SwapState["keys"];
    this.state = { v: 1, network: net.id, created_at: Date.now(), usdt, offer, destination, node, keys, recovery_saved: false, last_seq: 0 };

    this.status(t(this.lang, "asking_maker"));
    const r = await api.createSwap(offer.id, usdt, keys.message, this.ref);
    const reply = r.maker_reply;
    // Verificar TODO lo que afirma el maker antes de mostrar el depósito.
    const makerMsg = JSON.stringify(reply.maker_message);
    const makerCommitment = c.verifyCounterparty(makerMsg); // DLEQ + commitment
    if (makerCommitment.toLowerCase() !== reply.claim_commitment.toLowerCase()) throw new Error("claim_commitment del maker no coincide con su DLEQ");
    if (reply.refund_commitment.toLowerCase() !== keys.message.contract_commitment.toLowerCase()) throw new Error("el maker no usó nuestro commitment");
    const shared = JSON.parse(c.sharedAddress(keys.spend_private, makerMsg, net.monero.network)) as SwapState["shared"];
    if (shared!.address !== reply.shared_address) throw new Error("la dirección compartida del maker no coincide con la nuestra");
    if (reply.usdt_atomic !== Math.round(Number(usdt) * 1e6)) throw new Error("el monto de USDT del maker no coincide");
    const expectedXmr = Number(usdt) / Number(offer.price);
    if (reply.xmr_atomic / 1e12 < expectedXmr * 0.98) throw new Error("el maker ofrece menos XMR que su oferta publicada");

    // El salt se fija ANTES del archivo de recuperación: con él y la cuenta del taker,
    // `predictEscrow(cuenta, salt)` ubica el escrow aunque se pierda el navegador.
    this.state.salt = hex32();
    this.state.room = { id: r.room_id, token: r.room_token };
    this.state.reply = reply;
    this.state.shared = shared;
    try {
      this.state.restore_height = Math.max(0, (await (await xmrLib()).daemonHeight(node)) - 10);
    } catch {
      /* se pedirá al barrer */
    }
    await this.persist();
    $("quote").textContent = t(this.lang, "quote", { usdt, xmr: (reply.xmr_atomic / 1e12).toFixed(12) });
    this.show("step-recovery");
  }

  // ------------------------------------------------------------------ 2. archivo de recuperación

  private async downloadRecovery(): Promise<void> {
    const s = this.need();
    const file = await encryptRecovery(s, this.passphrase, { network: s.network, escrow: s.escrow, shared_address: s.shared?.address });
    const blob = new Blob([JSON.stringify(file, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = recoveryFilename(s.network);
    a.click();
    URL.revokeObjectURL(a.href);
    s.recovery_saved = true;
    await this.persist();
    this.show("step-deposit");
  }

  // ------------------------------------------------------------------ 3. depósito

  private async deposit(): Promise<void> {
    const s = this.need();
    if (!s.recovery_saved) throw new Error(t(this.lang, "save_first"));
    if (Date.now() / 1000 > s.reply!.deposit_deadline) throw new Error(t(this.lang, "deposit_expired"));
    const net = NETWORKS[s.network]!;
    if (!isDeployed(net)) throw new Error(t(this.lang, "not_deployed"));
    if (!net.testnet && !window.confirm(t(this.lang, "confirm_real", { usdt: s.usdt }))) return;
    this.evm ??= this.makeEvm(net);
    const account = await this.evm.connect();
    const amount = BigInt(s.reply!.usdt_atomic);
    if ((await this.evm.tokenBalance(account)) < amount) throw new Error(t(this.lang, "no_balance"));
    if (!s.salt) throw new Error("falta el salt del escrow; reinicia el swap");
    this.status(t(this.lang, "depositing"));
    const r = await this.evm.deposit({
      claimer: s.reply!.claimer,
      claimCommitment: s.reply!.claim_commitment,
      refundCommitment: s.keys.message.contract_commitment as Hex,
      duration0: Math.max(POLICY.duration0, s.reply!.min_duration0 + 10 * 60),
      duration1: Math.max(POLICY.duration1, s.reply!.min_duration1),
      amount,
      salt: s.salt,
    });
    Object.assign(s, { escrow: r.escrow, deposit_tx: r.hash, deposit_block: r.block });
    await this.persist();
    // Nuevo archivo con la dirección del escrow (el anterior también sirve, pero este es más cómodo).
    await api.message(s.room!.id, s.room!.token, "deposited", { escrow: r.escrow, tx: r.hash });
    this.show("step-progress");
    this.loop();
  }

  // ------------------------------------------------------------------ 4. seguimiento

  private loop(): void {
    if (this.timer) clearTimeout(this.timer);
    const tick = async () => {
      try {
        await this.tick();
      } catch (e) {
        this.status(`${t(this.lang, "retrying")}: ${(e as Error).message}`);
      }
      if (!this.finished()) this.timer = setTimeout(tick, POLICY.pollMs);
    };
    void tick();
  }

  private pending: Action | null = null;

  private async tick(): Promise<void> {
    const s = this.need();
    const net = NETWORKS[s.network]!;
    this.evm ??= this.makeEvm(net);
    // Mensajes del maker (XMR bloqueado con su llave de transacción).
    if (s.room) {
      for (const m of await api.events(s.room.id, s.room.token, s.last_seq)) {
        s.last_seq = Math.max(s.last_seq, m.seq);
        if (m.from === "maker" && m.event === "xmr_locked") {
          const d = m.data as SwapState["xmr_lock"];
          // Validar ANTES de pasarlo a monero-ts: un tx_key malformado aborta su módulo WASM.
          const keyOk = /^[0-9a-f]{64}$/.test(d?.tx_key ?? "") && parseInt(d!.tx_key.slice(62, 64), 16) <= 0x10;
          if (/^[0-9a-f]{64}$/.test(d?.txid ?? "") && keyOk) s.xmr_lock = d;
          else this.banner("El maker envió datos de bloqueo inválidos; no se confirmará el swap.", "warn");
        }
      }
    }
    const view = await this.evm.view(s.escrow!, s.deposit_block ?? 0);
    if (view.claimCommitment.toLowerCase() !== s.reply!.claim_commitment.toLowerCase() || view.refundCommitment.toLowerCase() !== s.keys.message.contract_commitment.toLowerCase()) {
      throw new Error("el escrow no tiene los commitments acordados");
    }
    // Verificación rápida del XMR con check_tx_key (sin sincronizar la wallet).
    let check: XmrCheck | undefined;
    if (s.xmr_lock && view.stage === "PENDING" && view.now < view.t0) {
      const r = await (await xmrLib()).verifyLock({ node: s.node, network: NETWORKS[s.network]!.monero.network, txid: s.xmr_lock.txid, txKey: s.xmr_lock.tx_key, address: s.shared!.address });
      s.xmr_check = { received: r.received, confirmations: r.confirmations };
    }
    if (s.xmr_check) check = { received: BigInt(s.xmr_check.received), confirmations: s.xmr_check.confirmations };
    await this.persist();

    const action = decide(view, check, { expectedXmr: BigInt(s.reply!.xmr_atomic), minConfirmations: NETWORKS[s.network]!.monero.minConfirmations, refundMarginS: POLICY.refundMarginS });
    this.pending = action;
    this.renderAction(action, view.t0, view.t1, view.now);
    // Acciones que no requieren firma se ejecutan solas; las demás piden un clic.
    if (action.kind === "sweep" && !s.sweep_txids) await this.runAction();
  }

  private async runAction(): Promise<void> {
    const s = this.need();
    const a = this.pending;
    if (!a || !this.evm) return;
    if (a.kind === "set_ready") {
      await this.evm.connect();
      s.ready_tx = await this.evm.setReady(s.escrow!);
      await api.message(s.room!.id, s.room!.token, "ready", { tx: s.ready_tx });
    } else if (a.kind === "refund_now") {
      await this.evm.connect();
      s.refund_tx = await this.evm.refund(s.escrow!, s.keys.contract_secret);
    } else if (a.kind === "sweep") {
      const c = await cryptoLib();
      const w = JSON.parse(c.recoverWallet(s.keys.spend_private, JSON.stringify(s.reply!.maker_message), a.makerSecret, NETWORKS[s.network]!.monero.network)) as {
        address: string; private_view_key: string; private_spend_key: string;
      };
      this.status(t(this.lang, "sweeping"));
      const r = await (await xmrLib()).sweep({
        node: s.node, network: NETWORKS[s.network]!.monero.network, address: w.address, viewKey: w.private_view_key, spendKey: w.private_spend_key,
        restoreHeight: s.restore_height ?? 0, destination: s.destination,
        onProgress: (pct: number) => this.status(`${t(this.lang, "sweeping")} ${Math.round(pct * 100)} %`),
      });
      s.sweep_txids = r.txids;
    }
    await this.persist();
    await this.tick();
  }

  private renderAction(a: Action, t0: number, t1: number, now: number): void {
    const btn = $<HTMLButtonElement>("btn-action");
    const msg = $("action-text");
    const progress = $<HTMLProgressElement>("xmr-progress");
    progress.hidden = true;
    const loading = btn.classList.contains("loading");
    if (!loading) btn.hidden = true;
    const label = (k: Key) => {
      if (!loading) btn.textContent = t(this.lang, k);
      btn.hidden = false;
    };
    this.needsUser(a.kind === "set_ready" || a.kind === "refund_now");
    if ((a.kind === "sweep" && this.state?.sweep_txids) || a.kind === "done_refunded") setStage("done");
    const mins = (x: number) => Math.max(0, Math.round((x - now) / 60));
    $("timeline").textContent = t(this.lang, "timeline", { t0: mins(t0), t1: mins(t1) });
    switch (a.kind) {
      case "wait_xmr": {
        // Que quede claro: el XMR está BLOQUEADO (no en la wallet) y hay que confirmar al llegar a 10/10.
        const chk = this.state?.xmr_check;
        const expected = BigInt(this.state?.reply?.xmr_atomic ?? 0);
        const n = Math.min(10, chk?.confirmations ?? 0);
        const text = !this.state?.xmr_lock
          ? t(this.lang, "lock_waiting")
          : chk && BigInt(chk.received) < expected
            ? t(this.lang, "lock_short")
            : t(this.lang, "lock_confirming", { n, min: (10 - n) * 2 });
        msg.textContent = `${text} ${t(this.lang, "refund_deadline", { m: mins(a.deadline) })}`;
        progress.hidden = !this.state?.xmr_lock;
        progress.value = n;
        break;
      }
      case "set_ready":
        msg.textContent = t(this.lang, "xmr_ok");
        label("btn_ready");
        break;
      case "refund_now":
        msg.textContent = `${a.urgent ? "⚠️ " : ""}${t(this.lang, "refund")} (${a.reason})`;
        label("btn_refund");
        if (a.urgent) this.banner(t(this.lang, "refund_urgent"), "danger");
        break;
      case "wait_claim":
        msg.textContent = t(this.lang, "wait_claim");
        break;
      case "wait_t1":
        msg.textContent = `${t(this.lang, "wait_t1")} (${a.reason})`;
        break;
      case "sweep":
        msg.textContent = this.state?.sweep_txids ? t(this.lang, "done_xmr", { tx: this.state.sweep_txids.join(", ") }) : t(this.lang, "sweeping");
        break;
      case "done_refunded":
        msg.textContent = t(this.lang, "done_refund");
        break;
      case "error":
        msg.textContent = a.reason;
    }
  }

  // ------------------------------------------------------------------ recuperación

  private async restore(): Promise<void> {
    const pass = $<HTMLInputElement>("restore-pass").value;
    const fileInput = $<HTMLInputElement>("restore-file");
    let file: RecoveryFile;
    if (fileInput.files?.[0]) file = JSON.parse(await fileInput.files[0].text()) as RecoveryFile;
    else {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) throw new Error(t(this.lang, "no_saved"));
      file = JSON.parse(saved) as RecoveryFile;
    }
    this.state = await decryptRecovery<SwapState>(file, pass);
    document.body.classList.add("chosen");
    if (DRAFT_UI) $("step-quick").hidden = true;
    this.net = NETWORKS[this.state.network] ?? this.net;
    document.body.dataset.net = this.net.testnet ? "test" : "real";
    this.passphrase = pass;
    if (this.state.escrow) {
      this.show("step-progress");
      this.loop();
    } else if (this.state.recovery_saved) this.show("step-deposit");
    else this.show("step-recovery");
  }

  // ------------------------------------------------------------------ utilidades

  /** Copia cifrada en el navegador (misma contraseña que el archivo). Nunca en claro. */
  private async persist(): Promise<void> {
    if (!this.state || !this.passphrase) return;
    const f = await encryptRecovery(this.state, this.passphrase, { network: this.state.network, escrow: this.state.escrow });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(f));
  }

  private finished(): boolean {
    return !!this.state && (!!this.state.sweep_txids || this.pending?.kind === "done_refunded");
  }

  private need(): SwapState {
    if (!this.state) throw new Error("no hay un swap en curso");
    return this.state;
  }

  /** Ejecuta una acción del usuario: una a la vez, con su botón en estado de carga. */
  private async guard(fn: () => Promise<unknown>, el?: Element | null, label: Key = "loading"): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    $("banner").hidden = true;
    document.body.classList.add("busy");
    const stop = startLoading(el, t(this.lang, label));
    try {
      await fn();
    } catch (e) {
      this.banner((e as Error).message, "danger");
    } finally {
      stop();
      this.busy = false;
      document.body.classList.remove("busy");
    }
  }

  private show(id: string): void {
    for (const el of document.querySelectorAll<HTMLElement>("[data-step]")) el.hidden = el.id !== id;
    if (id !== "step-restore") setStage(id as Stage);
    $(id).scrollIntoView({ block: "start", behavior: "smooth" });
  }

  private stopAttention: (() => void) | null = null;

  /** Resalta la acción y avisa (título + pitido) cuando el swap espera un clic del usuario. */
  private needsUser(on: boolean): void {
    $("step-progress").classList.toggle("attention", on);
    if (on && !this.stopAttention) this.stopAttention = attention(t(this.lang, "action_needed"));
    if (!on && this.stopAttention) {
      this.stopAttention();
      this.stopAttention = null;
    }
  }

  private makeEvm(net: ConstructorParameters<typeof Evm>[0]): Evm {
    const evm = new Evm(net);
    evm.onStep = (st) => this.walletStep(st);
    return evm;
  }

  private stepTimer: ReturnType<typeof setInterval> | null = null;

  /** Aviso "Paso n de total" con contador mientras MetaMask pide una firma o confirma una tx. */
  private walletStep(st: WalletStep | null): void {
    const el = $("wallet-step");
    if (this.stepTimer) clearInterval(this.stepTimer);
    this.stepTimer = null;
    if (!st) {
      el.hidden = true;
      return;
    }
    const start = Date.now();
    const what = t(this.lang, `step_${st.what}` as Key);
    const render = () => {
      const sec = Math.floor((Date.now() - start) / 1000);
      const clock = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
      const head = t(this.lang, "step_of", { n: st.n, total: st.total, what });
      const body =
        st.kind === "mining" ? t(this.lang, "step_mining")
        : st.kind === "connect" ? t(this.lang, "step_connect_body")
        : st.kind === "network" ? t(this.lang, "step_network_body", { net: this.net.name })
        : t(this.lang, st.kind === "sign" ? "step_sign" : "step_send");
      const more = st.n < st.total && st.kind !== "mining" ? ` ${t(this.lang, "step_more")}` : "";
      el.textContent = `${head} — ${body}${more} (${clock})`;
    };
    render();
    el.hidden = false;
    this.stepTimer = setInterval(render, 1000);
  }

  private status(text: string): void {
    $("status").textContent = text;
  }

  /** Aviso del sitio atómico con enlace al exchange de monerop2p.app (otras monedas, vender XMR o sin makers). */
  private goExchange(lead: string): void {
    const b = $("banner");
    const a = document.createElement("a");
    a.href = exchangeUrl(this.lang);
    a.textContent = t(this.lang, "go_exchange_link");
    b.replaceChildren(`${lead ? lead + " " : ""}${t(this.lang, "go_exchange")} `, a);
    b.dataset.kind = "warn";
    b.hidden = false;
  }

  private banner(text: string, kind: "warn" | "danger"): void {
    const b = $("banner");
    b.textContent = text;
    b.dataset.kind = kind;
    b.hidden = false;
  }
}
