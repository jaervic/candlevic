import type { MetadataRoute } from "next";
import { getDocs, getLessons } from "@/lib/content";
import { BOOKS } from "@/content/biblioteca";
import { STRATEGIES } from "@/content/estrategias";
import { getLearningPaths } from "@/content/rutas";
import { SITE_URL } from "@/lib/site";
import { routing, type Locale } from "@/i18n/routing";
import { localizedPath } from "@/lib/seo";

const BASE = SITE_URL;

type ChangeFrequency = "weekly" | "monthly";
type Entry = {
  path: string;
  changeFrequency: ChangeFrequency;
  priority: number;
};

function withAlternates(entries: Entry[], lastModified: Date) {
  return entries.flatMap((entry) =>
    routing.locales.map((locale) => ({
      url: `${BASE}${localizedPath(locale, entry.path)}`,
      lastModified,
      changeFrequency: entry.changeFrequency,
      priority: locale === "es" ? entry.priority : Math.max(0.3, entry.priority - 0.1),
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((alt) => [
            alt,
            `${BASE}${localizedPath(alt, entry.path)}`,
          ]),
        ),
      },
    })),
  );
}

function uniqueSlugs(...lists: string[][]) {
  return [...new Set(lists.flat())];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticRoutes: Entry[] = [
    "",
    "/aprender",
    "/aprender/rutas",
    "/aprender/estrategias",
    "/aprender/estudios",
    "/aprender/biblioteca",
    "/aprender/glosario",
    "/radar",
    "/lab",
    "/lab/backtest",
    "/demo",
    "/progreso",
    "/test",
    "/sobre",
    "/privacidad",
    "/terminos",
    "/accesibilidad",
    "/fuentes",
  ].map((path) => ({
    path,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  const lessonSlugs = uniqueSlugs(
    ...routing.locales.map((locale: Locale) =>
      getLessons(locale).map((lesson) => lesson.meta.slug),
    ),
  );
  const pathSlugs = uniqueSlugs(
    ...routing.locales.map((locale: Locale) =>
      getLearningPaths(locale).map((path) => path.slug),
    ),
  );
  const strategySlugs = STRATEGIES.map((strategy) => strategy.slug);
  const estudioSlugs = uniqueSlugs(
    ...routing.locales.map((locale: Locale) =>
      getDocs("estudios", locale).map((doc) => doc.meta.slug),
    ),
  );
  const explicadorSlugs = uniqueSlugs(
    ...routing.locales.map((locale: Locale) =>
      getDocs("radar", locale).map((doc) => doc.meta.slug),
    ),
  );
  const bookSlugs = BOOKS.map((book) => book.slug);

  return withAlternates(
    [
      ...staticRoutes,
      ...lessonSlugs.map((slug) => ({
        path: `/aprender/${slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
      ...pathSlugs.map((slug) => ({
        path: `/aprender/rutas/${slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      })),
      ...strategySlugs.map((slug) => ({
        path: `/aprender/estrategias/${slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
      ...estudioSlugs.map((slug) => ({
        path: `/aprender/estudios/${slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
      ...explicadorSlugs.map((slug) => ({
        path: `/radar/${slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
      ...bookSlugs.map((slug) => ({
        path: `/aprender/biblioteca/${slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      })),
    ],
    lastModified,
  );
}
