import assert from "node:assert/strict";
import { test } from "node:test";
import { atomicHref, NAV, onThisSite, PATHS, ROUTES, SITE_KIND, siteOf } from "../src/site.ts";

// Sin PUBLIC_SITE se construye el sitio principal (el exchange).
test("el build por defecto es el sitio principal", () => {
  assert.equal(SITE_KIND, "main");
});

test("las rutas del swap atómico salen con la URL de atomic.monerop2p.app", () => {
  assert.equal(ROUTES.how!.es, "https://atomic.monerop2p.app/es/como-funciona/");
  assert.equal(ROUTES.makerApp!.ko, "https://atomic.monerop2p.app/ko/maker/");
  assert.equal(ROUTES.risks!.en, "https://atomic.monerop2p.app/en/risk-notice/");
  assert.equal(atomicHref("pt"), "https://atomic.monerop2p.app/pt/");
  // PATHS no lleva dominio: sirve para generar las páginas en su propio sitio.
  assert.equal(PATHS.how!.es, "/es/como-funciona/");
});

test("las rutas propias y compartidas quedan relativas", () => {
  assert.equal(ROUTES.buy!.es, "/es/comprar-monero/");
  assert.equal(ROUTES.faq!.en, "/en/faq/");
  assert.equal(ROUTES.home!.ja, "/ja/");
  assert.equal(ROUTES.app!.es, "/es/app/");
  assert.equal(siteOf("guides"), "both");
});

test("el principal no genera las páginas del atomic", () => {
  for (const k of ["how", "security", "maker", "risks", "makerApp"]) assert.equal(onThisSite(k), false, k);
  for (const k of ["home", "buy", "faq", "terms", "app", "guides"]) assert.equal(onThisSite(k), true, k);
});

test("el menú del principal no enlaza páginas del atomic", () => {
  for (const n of NAV) assert.ok(onThisSite(n.key as string), String(n.key));
});
