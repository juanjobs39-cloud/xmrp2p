import { defineConfig } from "astro/config";
import GithubSlugger from "github-slugger";
import { readdirSync, readFileSync } from "node:fs";
import { loadEnv } from "vite";
import { ATOMIC_GUIDES, ATOMIC_KEYS, BASE, SHARED_KEYS } from "./src/site-split.mjs";

// Astro no carga .env en process.env al leer esta configuración: se carga aquí. Sin esto, el sitio
// se generaba con el dominio de ejemplo en canonical, hreflang, sitemap y llms.txt.
const env = { ...loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "PUBLIC_"), ...process.env };

// Dos sitios desde el mismo proyecto: el principal (src/ → dist/) y P2P Fiat (src-fiat/ → dist-fiat/,
// en fiat.monerop2p.app), que se construye con PUBLIC_SITE=fiat.
const fiat = env.PUBLIC_SITE === "fiat";
// Tercer sitio: el swap atómico (src/ → dist-atomic/, en atomic.monerop2p.app), con PUBLIC_SITE=atomic.
const atomic = env.PUBLIC_SITE === "atomic";
// Dominio definitivo: PUBLIC_SITE_URL / PUBLIC_FIAT_SITE_URL / PUBLIC_ATOMIC_SITE_URL (ver web/.env.example).
const site = fiat
  ? (env.PUBLIC_FIAT_SITE_URL ?? "https://fiat.monerop2p.app")
  : atomic
    ? (env.PUBLIC_ATOMIC_SITE_URL ?? "https://atomic.monerop2p.app")
    : (env.PUBLIC_SITE_URL ?? "https://monerop2p.app");

// Reemplaza marcadores del contenido (p. ej. [EMAIL_CONTACTO]) por los valores configurados.
const PLACEHOLDERS = { "[EMAIL_CONTACTO]": env.PUBLIC_CONTACT_EMAIL };
function rehypePlaceholders() {
  let slugger;
  const text = (n) => (n.type === "text" ? n.value : (n.children ?? []).map(text).join(""));
  const walk = (node, inHead = false) => {
    if (node.type === "text") {
      for (const [k, v] of Object.entries(PLACEHOLDERS)) if (v) node.value = node.value.split(k).join(v);
    }
    if (node.type === "element") {
      // Accesibilidad: encabezados de tabla con scope (WCAG H63).
      if (node.tagName === "th" && !node.properties?.scope) node.properties = { ...node.properties, scope: inHead ? "col" : "row" };
      // id de títulos asignados aquí (Astro respeta los existentes); deben empezar con letra
      // (títulos numerados como "1. Qué es…").
      if (/^h[2-6]$/.test(node.tagName) && !node.properties?.id) {
        const id = slugger.slug(text(node));
        node.properties = { ...node.properties, id: /^[0-9]/.test(id) ? "s-" + id : id };
      }
    }
    node.children?.forEach((c) => walk(c, inHead || node.tagName === "thead"));
  };
  return (tree) => {
    slugger = new GithubSlugger();
    walk(tree);
  };
}

// Enlaces del contenido (Markdown) a páginas del otro sitio: salen con la URL absoluta de ese sitio
// (src/site-split.mjs dice qué vive en atomic.monerop2p.app). En el sitio fiat no se toca nada.
const MAIN_URL = (env.PUBLIC_SITE_URL ?? "https://monerop2p.app").replace(/\/$/, "");
const ATOMIC_URL = (env.PUBLIC_ATOMIC_SITE_URL ?? "https://atomic.monerop2p.app").replace(/\/$/, "");
const LANG_DIRS = readdirSync("./src/content/guides");
const pathFor = (key, lang) => (lang === "es" ? BASE[key].es : BASE[key].en.replace(/^\/en\//, `/${lang}/`));
const SHARED_PATHS = new Set(SHARED_KEYS.flatMap((k) => LANG_DIRS.map((l) => pathFor(k, l))));
const ATOMIC_PATHS = new Set(ATOMIC_KEYS.flatMap((k) => LANG_DIRS.map((l) => pathFor(k, l))));
for (const l of LANG_DIRS) {
  for (const f of readdirSync(`./src/content/guides/${l}`)) {
    const md = readFileSync(`./src/content/guides/${l}/${f}`, "utf8");
    const key = md.match(/^key:\s*"?([^"\r\n]+)"?/m)?.[1];
    const slug = md.match(/^slug:\s*"?([^"\r\n]+)"?/m)?.[1];
    if (key && slug && ATOMIC_GUIDES.includes(key)) ATOMIC_PATHS.add(`${pathFor("guides", l)}${slug}/`);
  }
}
/** Sitio dueño de una ruta: "atomic", "main" o "both" (portada, índice de guías, app y archivos de la raíz). */
const ownerOf = (p) => (SHARED_PATHS.has(p) ? "both" : ATOMIC_PATHS.has(p) ? "atomic" : /^\/[a-z]{2}\/./.test(p) ? "main" : "both");
function rehypeCrossSite() {
  const here = atomic ? "atomic" : "main";
  const walk = (node) => {
    const href = node.type === "element" && node.tagName === "a" ? node.properties?.href : undefined;
    if (typeof href === "string" && href.startsWith("/") && !href.startsWith("//")) {
      const path = href.split(/[?#]/)[0];
      const owner = ownerOf(path);
      if (owner !== "both" && owner !== here) node.properties.href = (owner === "atomic" ? ATOMIC_URL : MAIN_URL) + href;
    }
    node.children?.forEach(walk);
  };
  return (tree) => (fiat ? undefined : walk(tree));
}

export default defineConfig({
  site,
  ...(fiat ? { srcDir: "./src-fiat", outDir: "./dist-fiat" } : atomic ? { outDir: "./dist-atomic" } : {}),
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
    // Sin estilos en línea: la CSP no necesita 'unsafe-inline'.
    inlineStylesheets: "never",
    assets: "_assets",
  },
  compressHTML: true,
  markdown: { rehypePlugins: [rehypePlaceholders, rehypeCrossSite] },
  vite: {
    build: {
      // Nombres con hash de contenido: builds reproducibles y SRI estable.
      assetsInlineLimit: 0,
    },
  },
});
