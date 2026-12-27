import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { getModules, type ModuleId, moduleIndex } from "@/content/modulos";
import type { Locale } from "@/i18n/routing";
import { slugify } from "./utils";

const CONTENT_DIR = path.join(process.cwd(), "content");

const baseSchema = z.object({
  title: z.string(),
  summary: z.string().default(""),
  minutes: z.number().default(4),
  level: z.enum(["principiante", "intermedio", "avanzado"]).default("principiante"),
  tags: z.array(z.string()).default([]),
});

const lessonSchema = baseSchema.extend({
  module: z.string(),
  order: z.number().default(1),
  objectives: z.array(z.string()).default([]),
  dataset: z.string().optional(),
  related: z.array(z.string()).default([]),
});

const docSchema = baseSchema.extend({
  kind: z.enum(["caso", "evidencia", "explicador"]).default("explicador"),
  date: z.string().optional(),
  source: z.string().optional(),
  related: z.array(z.string()).default([]),
  keywords: z.array(z.string()).default([]),
});

export type LessonMeta = z.infer<typeof lessonSchema> & {
  slug: string;
  module: ModuleId;
};

export type DocMeta = z.infer<typeof docSchema> & { slug: string };

export type Heading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type Lesson = {
  meta: LessonMeta;
  content: string;
  headings: Heading[];
  translated?: boolean;
};

export function extractHeadings(content: string): Heading[] {
  const headings: Heading[] = [];
  let inCode = false;

  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (trimmed.startsWith("```")) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(trimmed);
    if (!match) continue;

    const text = match[2]
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .replace(/`/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .trim();

    if (!text) continue;
    headings.push({
      id: slugify(text),
      text,
      level: match[1].length as 2 | 3,
    });
  }

  return headings;
}
export type Doc = { meta: DocMeta; content: string };

function readDir(dir: string, locale: Locale = "es") {
  const full =
    locale === "es"
      ? path.join(CONTENT_DIR, dir)
      : path.join(CONTENT_DIR, locale, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(full, file), "utf8");
      const parsed = matter(raw);
      return {
        slug: file.replace(/\.mdx?$/, ""),
        data: parsed.data,
        content: parsed.content,
      };
    });
}

const lessonsCache: Partial<Record<Locale, Lesson[]>> = {};

export function getLessons(locale: Locale = "es"): Lesson[] {
  const cached = lessonsCache[locale];
  if (cached) return cached;

  const lessons = readDir("lecciones", locale).map(({ slug, data, content }) => {
    const parsed = lessonSchema.safeParse(data);
    if (!parsed.success) {
      throw new Error(
        `Frontmatter inválido en la lección "${slug}": ${parsed.error.message}`,
      );
    }
    return {
      meta: { ...parsed.data, slug, module: parsed.data.module as ModuleId },
      content,
      headings: extractHeadings(content),
      translated: true,
    };
  });

  lessons.sort((a, b) => {
    const moduleDiff =
      moduleIndex(a.meta.module, locale) - moduleIndex(b.meta.module, locale);
    if (moduleDiff !== 0) return moduleDiff;
    return a.meta.order - b.meta.order;
  });

  lessonsCache[locale] = lessons;
  return lessons;
}

export function getLesson(
  slug: string,
  locale: Locale = "es",
): Lesson | undefined {
  const localized = getLessons(locale).find((l) => l.meta.slug === slug);
  if (localized || locale === "es") return localized;
  const fallback = getLessons("es").find((l) => l.meta.slug === slug);
  return fallback ? { ...fallback, translated: false } : undefined;
}

export function getLessonNeighbours(slug: string, locale: Locale = "es") {
  const lessons = getLessons(locale);
  const index = lessons.findIndex((l) => l.meta.slug === slug);
  return {
    prev: index > 0 ? lessons[index - 1] : null,
    next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null,
    index,
    total: lessons.length,
  };
}

export type ModuleWithLessons = {
  module: ReturnType<typeof getModules>[number];
  lessons: Lesson[];
};

export function getModulesWithLessons(
  locale: Locale = "es",
): ModuleWithLessons[] {
  const lessons = getLessons(locale);
  return getModules(locale).map((module) => ({
    module,
    lessons: lessons.filter((l) => l.meta.module === module.id),
  }));
}

export function getDocs(
  dir: "estudios" | "radar",
  locale: Locale = "es",
): Doc[] {
  return readDir(dir, locale)
    .map(({ slug, data, content }) => {
      const parsed = docSchema.safeParse(data);
      if (!parsed.success) {
        throw new Error(
          `Frontmatter inválido en "${dir}/${slug}": ${parsed.error.message}`,
        );
      }
      return { meta: { ...parsed.data, slug }, content };
    })
    .sort((a, b) => {
      if (a.meta.date && b.meta.date) {
        return b.meta.date.localeCompare(a.meta.date);
      }
      return a.meta.title.localeCompare(b.meta.title);
    });
}

export function getDoc(
  dir: "estudios" | "radar",
  slug: string,
  locale: Locale = "es",
) {
  return getDocs(dir, locale).find((d) => d.meta.slug === slug);
}

export function getAllSlugs(
  dir: "lecciones" | "estudios" | "radar",
  locale: Locale = "es",
) {
  return readDir(dir, locale).map((d) => d.slug);
}
