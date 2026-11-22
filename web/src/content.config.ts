import { defineCollection, z } from "astro:content";
import { file, glob } from "astro/loaders";

const lang = z.enum(["es", "en", "pt", "ru", "de", "fr", "it", "tr", "vi", "id", "uk", "zh", "ja", "ko", "hi", "fa"]);

/** Páginas institucionales y de producto. `key` las une entre idiomas (ver src/site.ts → ROUTES). */
const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    key: z.string(),
    lang,
    title: z.string(),
    description: z.string().max(170),
    updated: z.coerce.date(),
    /** Opcionales: se publican como datos estructurados (FAQPage, HowTo) y palabras clave. */
    keywords: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    howto: z
      .object({
        name: z.string(),
        totalTime: z.string().optional(),
        steps: z.array(z.object({ name: z.string(), text: z.string() })),
      })
      .optional(),
  }),
});

/** Guías. Misma `key` en ambos idiomas; `slug` propio de cada idioma. */
const guides = defineCollection({
  // El id es la ruta del archivo (es/comparacion), no el slug: varios idiomas comparten slug.
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides", generateId: ({ entry }) => entry.replace(/\.md$/, "") }),
  schema: z.object({
    key: z.string(),
    lang,
    slug: z.string(),
    title: z.string(),
    description: z.string().max(170),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    order: z.number(),
    related: z.array(z.string()).default([]),
    howto: z
      .object({
        name: z.string(),
        totalTime: z.string().optional(),
        steps: z.array(z.object({ name: z.string(), text: z.string() })),
      })
      .optional(),
  }),
});

/** Novedades (español, inglés, portugués, ruso, alemán, francés e italiano). Misma `key` en ambos idiomas; `slug` propio de cada idioma. */
const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news", generateId: ({ entry }) => entry.replace(/\.md$/, "") }),
  schema: z.object({
    key: z.string(),
    lang: z.enum(["es", "en", "pt", "ru", "de", "fr", "it", "tr", "vi", "id"]),
    slug: z.string(),
    title: z.string(),
    description: z.string().max(170),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Preguntas frecuentes de la entrada: se publican también como datos estructurados (FAQPage). */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    /** Palabras clave (BlogPosting.keywords). */
    keywords: z.array(z.string()).default([]),
    /** Sitios o apps de los que habla la entrada (BlogPosting.mentions), p. ej. la plataforma P2P Fiat. */
    mentions: z.array(z.object({ name: z.string(), url: z.string().url(), description: z.string().optional() })).default([]),
    howto: z
      .object({
        name: z.string(),
        totalTime: z.string().optional(),
        steps: z.array(z.object({ name: z.string(), text: z.string() })),
      })
      .optional(),
    /** País o región del que trata la entrada (GEO): spatialCoverage, contentLocation y audience en el BlogPosting. */
    place: z.object({ name: z.string(), wikidata: z.string().regex(/^Q\d+$/), wikipedia: z.string().url().optional() }).optional(),
  }),
});

const faq = defineCollection({
  loader: file("./src/content/faq.json"),
  schema: z.object({ lang, items: z.array(z.object({ q: z.string(), a: z.string() })).min(15) }),
});

const glossary = defineCollection({
  loader: file("./src/content/glossary.json"),
  schema: z.object({ lang, items: z.array(z.object({ term: z.string(), def: z.string() })) }),
});

export const collections = { pages, guides, news, faq, glossary };
