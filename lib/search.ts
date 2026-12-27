import { getDocs, getLessons } from "./content";
import type { SearchItem } from "./search-types";
import { getGlossary, getGlossaryCategories } from "@/content/glosario";
import { getBooks } from "@/content/biblioteca";
import { getModuleMap } from "@/content/modulos";
import { getStrategies } from "@/content/estrategias";
import { getLearningPaths } from "@/content/rutas";
import type { Locale } from "@/i18n/routing";

const LEVEL_LABELS = {
  es: { principiante: "principiante", intermedio: "intermedio", avanzado: "avanzado" },
  en: { principiante: "beginner", intermedio: "intermediate", avanzado: "advanced" },
} as const;

const PAGES: Record<
  Locale,
  { title: string; summary: string; href: string; keywords: string[] }[]
> = {
  es: [
    { title: "Laboratorio", summary: "Practica con gráficos, indicadores y replay de velas.", href: "/lab", keywords: ["gráficos", "indicadores", "replay", "práctica"] },
    { title: "Radar de mercado", summary: "Noticias, eventos y explicadores con contexto.", href: "/radar", keywords: ["noticias", "eventos", "mercado"] },
    { title: "Progreso", summary: "Tu avance, logros, dominio y respaldo.", href: "/progreso", keywords: ["progreso", "logros", "respaldo", "código"] },
    { title: "Backtesting didáctico", summary: "Compara comprar y mantener, cruce de medias y DCA.", href: "/lab/backtest", keywords: ["backtest", "estrategias", "dca", "medias", "equity"] },
    { title: "Trading demo", summary: "Practica con 10.000 $ virtuales, sin órdenes reales.", href: "/demo", keywords: ["demo", "simulador", "paper trading", "cartera", "práctica"] },
    { title: "¿Qué trader eres?", summary: "Test de perfil con plan de 30 días.", href: "/test", keywords: ["test", "perfil", "estilo"] },
    { title: "Biblioteca", summary: "Fichas de los libros clave del trading.", href: "/aprender/biblioteca", keywords: ["libros", "biblioteca"] },
    { title: "Glosario", summary: "Términos explicados sin jerga.", href: "/aprender/glosario", keywords: ["glosario", "términos"] },
    { title: "Sobre Candlevic", summary: "Qué es, cómo se crea el contenido y por qué es independiente.", href: "/sobre", keywords: ["sobre", "proyecto", "editorial", "contacto"] },
    { title: "Privacidad", summary: "Qué datos se guardan y cómo borrarlos.", href: "/privacidad", keywords: ["privacidad", "datos", "localstorage", "respaldo"] },
    { title: "Términos de uso", summary: "Condiciones, riesgo y responsabilidad.", href: "/terminos", keywords: ["términos", "legal", "riesgo", "responsabilidad"] },
    { title: "Accesibilidad", summary: "Temas, teclado, movimiento reducido y gráficos accesibles.", href: "/accesibilidad", keywords: ["accesibilidad", "wcag", "teclado", "daltónico"] },
    { title: "Fuentes y atribuciones", summary: "Datos, medios, libros, estudios y licencias.", href: "/fuentes", keywords: ["fuentes", "datos", "licencias", "atribución"] },
    { title: "Estudios", summary: "Casos históricos y evidencia científica.", href: "/aprender/estudios", keywords: ["casos", "evidencia", "estudios"] },
  ],
  en: [
    { title: "Lab", summary: "Practise with charts, indicators and candle replay.", href: "/lab", keywords: ["charts", "indicators", "replay", "practice"] },
    { title: "Market radar", summary: "News, events and explainers with context.", href: "/radar", keywords: ["news", "events", "market"] },
    { title: "Progress", summary: "Your progress, achievements, mastery and backup.", href: "/progreso", keywords: ["progress", "achievements", "backup", "code"] },
    { title: "Educational backtesting", summary: "Compare buy and hold, moving average crossover and DCA.", href: "/lab/backtest", keywords: ["backtest", "strategies", "dca", "averages", "equity"] },
    { title: "Demo trading", summary: "Practise with $10,000 virtual cash and no real orders.", href: "/demo", keywords: ["demo", "simulator", "paper trading", "portfolio", "practice"] },
    { title: "What kind of trader are you?", summary: "Profile test with a 30-day plan.", href: "/test", keywords: ["test", "profile", "style"] },
    { title: "Library", summary: "Cards for key trading books.", href: "/aprender/biblioteca", keywords: ["books", "library"] },
    { title: "Glossary", summary: "Terms explained without jargon.", href: "/aprender/glosario", keywords: ["glossary", "terms"] },
    { title: "About Candlevic", summary: "What it is, how content is created and why it is independent.", href: "/sobre", keywords: ["about", "project", "editorial", "contact"] },
    { title: "Privacy", summary: "What data is stored and how to delete it.", href: "/privacidad", keywords: ["privacy", "data", "localstorage", "backup"] },
    { title: "Terms of use", summary: "Conditions, risk and responsibility.", href: "/terminos", keywords: ["terms", "legal", "risk", "responsibility"] },
    { title: "Accessibility", summary: "Themes, keyboard, reduced motion and accessible charts.", href: "/accesibilidad", keywords: ["accessibility", "wcag", "keyboard", "colour blind"] },
    { title: "Sources and attributions", summary: "Data, media, books, studies and licences.", href: "/fuentes", keywords: ["sources", "data", "licences", "attribution"] },
    { title: "Studies", summary: "Historical cases and scientific evidence.", href: "/aprender/estudios", keywords: ["cases", "evidence", "studies"] },
  ],
};

export function buildSearchIndex(locale: Locale = "es"): SearchItem[] {
  const items: SearchItem[] = [];
  // Hrefs stay locale-neutral so next-intl's router applies the current
  // locale prefix when a result is opened.
  const href = (path: string) => path;
  const lessons = getLessons(locale);
  const modules = getModuleMap(locale);
  const glossary = getGlossary(locale);
  const categories = getGlossaryCategories(locale);
  const paths = getLearningPaths(locale);
  const strategies = getStrategies(locale);
  const books = getBooks(locale);
  const levelLabels = LEVEL_LABELS[locale];

  for (const lesson of lessons) {
    const courseModule = modules[lesson.meta.module];
    items.push({
      id: `leccion:${lesson.meta.slug}`,
      type: "leccion",
      title: lesson.meta.title,
      subtitle: courseModule?.title,
      summary: lesson.meta.summary,
      href: href(`/aprender/${lesson.meta.slug}`),
      keywords: [
        ...lesson.meta.tags,
        ...lesson.meta.objectives,
        courseModule?.title ?? "",
        levelLabels[lesson.meta.level],
      ].filter(Boolean),
    });
  }

  for (const term of glossary) {
    const category = categories.find((c) => c.id === term.category)?.label ?? "";
    items.push({
      id: `glosario:${term.term}`,
      type: "glosario",
      title: term.term,
      subtitle: category,
      summary: term.definition,
      href: `${href("/aprender/glosario")}?q=${encodeURIComponent(term.term)}`,
      keywords: [...(term.aliases ?? []), category].filter(Boolean),
    });
  }

  const lessonTitles = new Map(lessons.map((l) => [l.meta.slug, l.meta.title]));

  for (const path of paths) {
    items.push({
      id: `ruta:${path.slug}`,
      type: "ruta",
      title: path.name,
      subtitle:
        locale === "en"
          ? `Guided path · ${path.lessons.length} lessons`
          : `Ruta guiada · ${path.lessons.length} lecciones`,
      summary: path.description,
      href: href(`/aprender/rutas/${path.slug}`),
      keywords: [
        levelLabels[path.level],
        ...path.outcomes,
        ...path.lessons.map((slug) => lessonTitles.get(slug) ?? slug),
      ],
    });
  }

  for (const strategy of strategies) {
    items.push({
      id: `estrategia:${strategy.slug}`,
      type: "estrategia",
      title: strategy.name,
      subtitle: `${strategy.familyLabel} · ${levelLabels[strategy.difficulty]}`,
      summary: strategy.summary,
      href: href(`/aprender/estrategias/${strategy.slug}`),
      keywords: [
        strategy.familyLabel,
        levelLabels[strategy.difficulty],
        strategy.horizon,
        ...strategy.context,
        ...strategy.related,
      ],
    });
  }

  for (const book of books) {
    items.push({
      id: `libro:${book.slug}`,
      type: "libro",
      title: book.title,
      subtitle: `${book.author} · ${book.year}`,
      summary: book.idea,
      href: href(`/aprender/biblioteca/${book.slug}`),
      keywords: [book.author, ...book.keys, ...book.modules].filter(Boolean),
    });
  }

  for (const doc of getDocs("estudios", locale)) {
    items.push({
      id: `estudio:${doc.meta.slug}`,
      type: "estudio",
      title: doc.meta.title,
      subtitle:
        doc.meta.kind === "caso"
          ? locale === "en"
            ? "Historical case"
            : "Caso histórico"
          : locale === "en"
            ? "Scientific evidence"
            : "Evidencia científica",
      summary: doc.meta.summary,
      href: href(`/aprender/estudios/${doc.meta.slug}`),
      keywords: [...(doc.meta.source ? [doc.meta.source] : []), ...doc.meta.tags],
    });
  }

  for (const doc of getDocs("radar", locale)) {
    items.push({
      id: `explicador:${doc.meta.slug}`,
      type: "explicador",
      title: doc.meta.title,
      subtitle: doc.meta.tags.join(" · "),
      summary: doc.meta.summary,
      href: href(`/radar/${doc.meta.slug}`),
      keywords: [...doc.meta.keywords, ...doc.meta.tags],
    });
  }

  for (const page of PAGES[locale]) {
    items.push({
      ...page,
      href: href(page.href),
      id: `pagina:${page.href}`,
      type: "pagina",
    });
  }

  return items;
}
