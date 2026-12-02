// Datos compartidos entre src/site.ts y astro.config.mjs (que no puede importar TypeScript con import.meta.env).

/** Rutas en español e inglés; los demás idiomas usan la ruta en inglés con su prefijo (/pt/how-it-works/). */
export const BASE = {
  home: { es: "/es/", en: "/en/" },
  buy: { es: "/es/comprar-monero/", en: "/en/buy-monero/" },
  wallet: { es: "/es/wallet/", en: "/en/wallet/" },
  how: { es: "/es/como-funciona/", en: "/en/how-it-works/" },
  security: { es: "/es/seguridad/", en: "/en/security/" },
  trust: { es: "/es/es-confiable/", en: "/en/is-monerop2p-legit/" },
  maker: { es: "/es/conviertete-en-maker/", en: "/en/become-a-maker/" },
  guides: { es: "/es/guias/", en: "/en/guides/" },
  faq: { es: "/es/preguntas-frecuentes/", en: "/en/faq/" },
  glossary: { es: "/es/glosario/", en: "/en/glossary/" },
  about: { es: "/es/acerca-de/", en: "/en/about/" },
  contact: { es: "/es/contacto/", en: "/en/contact/" },
  terms: { es: "/es/terminos/", en: "/en/terms/" },
  privacy: { es: "/es/privacidad/", en: "/en/privacy/" },
  risks: { es: "/es/aviso-de-riesgos/", en: "/en/risk-notice/" },
  app: { es: "/es/app/", en: "/en/app/" },
  makerApp: { es: "/es/maker/", en: "/en/maker/" },
};

/** Rutas que viven en el sitio del swap atómico (atomic.monerop2p.app). */
export const ATOMIC_KEYS = ["how", "security", "maker", "risks", "makerApp"];
/** Rutas que existen en los dos sitios (cada uno con su propia versión). */
export const SHARED_KEYS = ["home", "guides", "app"];
/** Guías del sitio del swap atómico (por `key`, en todos los idiomas). */
export const ATOMIC_GUIDES = ["atomic-swap", "swap-usdt-xmr", "swap-costs", "closed-tab"];
