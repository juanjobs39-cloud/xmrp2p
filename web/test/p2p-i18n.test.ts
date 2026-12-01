// Cada texto de la app de P2P Fiat, t("es", "en"), debe estar traducido en src/p2p/i18n/<idioma>.json.
// Las plantillas `…${x}…` se buscan como «…{0}…». Los mapas de tipos de método y estados también.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import ts from "typescript";

const DIR = new URL("../src/p2p/", import.meta.url);
const LANGS = ["pt", "ru", "de", "fr", "it", "tr", "uk"];

const text = (n: ts.Node): string | null => {
  if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) return n.text;
  if (ts.isTemplateExpression(n)) return n.head.text + n.templateSpans.map((s, i) => `{${i}}${s.literal.text}`).join("");
  return null;
};

function englishTexts(): Set<string> {
  const out = new Set<string>();
  for (const f of readdirSync(DIR).filter((f) => f.endsWith(".ts"))) {
    const sf = ts.createSourceFile(f, readFileSync(new URL(f, DIR), "utf8"), ts.ScriptTarget.Latest, true);
    const visit = (n: ts.Node) => {
      if (ts.isCallExpression(n) && n.arguments.length === 2) {
        const c = n.expression;
        if ((ts.isIdentifier(c) && c.text === "t") || (ts.isPropertyAccessExpression(c) && c.name.text === "t")) {
          const en = text(n.arguments[1]!);
          if (en?.trim()) out.add(en);
        }
      }
      // const en: Record<string, string> = { bank: "Bank", … } (tipos de método y estados de orden)
      if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === "en" && n.initializer && ts.isObjectLiteralExpression(n.initializer))
        for (const p of n.initializer.properties) if (ts.isPropertyAssignment(p)) { const v = text(p.initializer); if (v) out.add(v); }
      ts.forEachChild(n, visit);
    };
    visit(sf);
  }
  return out;
}

const texts = englishTexts();

for (const lang of LANGS) {
  test(`app P2P: todo traducido en ${lang}`, () => {
    const dict = JSON.parse(readFileSync(new URL(`i18n/${lang}.json`, DIR), "utf8")) as Record<string, string>;
    const missing = [...texts].filter((e) => dict[e] === undefined);
    assert.deepEqual(missing, [], `faltan en ${lang}.json`);
    const ph = (s: string) => [...s.matchAll(/\{\d+\}/g)].map((m) => m[0]).sort().join();
    const bad = Object.entries(dict).filter(([k, v]) => ph(k) !== ph(v)).map(([k]) => k);
    assert.deepEqual(bad, [], `marcadores {n} distintos en ${lang}.json`);
  });
}
