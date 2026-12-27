import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { getLearningPath, getLearningPaths } from "@/content/rutas";
import { getLesson } from "@/lib/content";
import { localizedAlternates } from "@/lib/seo";
import { routing, type Locale } from "@/i18n/routing";
import { PathDetail } from "@/components/learn/path-detail";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getLearningPaths(locale).map((path) => ({ locale, slug: path.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const path = getLearningPath(slug, locale);
  if (!path) return { title: "404" };
  return {
    title: `${path.name} — ${locale === "es" ? "Ruta guiada" : "Guided path"}`,
    description: path.description,
    alternates: localizedAlternates(locale, `/aprender/rutas/${slug}`),
  };
}

export default async function RutaPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const path = getLearningPath(slug, locale as Locale);
  if (!path) notFound();

  const lessons = path.lessons
    .map((lessonSlug) => getLesson(lessonSlug, locale as Locale))
    .filter((lesson): lesson is NonNullable<typeof lesson> => Boolean(lesson))
    .map((lesson) => ({
      slug: lesson.meta.slug,
      title: lesson.meta.title,
      summary: lesson.meta.summary,
      minutes: lesson.meta.minutes,
    }));

  const minutes = lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);

  return <PathDetail path={path} lessons={lessons} minutes={minutes} />;
}
