import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProgressPanel } from "@/components/progress/progress-panel";
import { getLessons, getModulesWithLessons } from "@/lib/content";
import { localizedAlternates } from "@/lib/seo";
import { routing, type Locale } from "@/i18n/routing";

type Params = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Progress" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/progreso"),
  };
}

export default async function ProgresoPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  setRequestLocale(locale);
  const lessonSlugs = getLessons(locale as Locale).map(
    (lesson) => lesson.meta.slug,
  );
  const modules = getModulesWithLessons(locale as Locale).map(
    ({ module, lessons }) => ({
      module: {
        id: module.id,
        title: module.title,
        accent: module.accent,
      },
      lessons: lessons.map((lesson) => ({
        slug: lesson.meta.slug,
        title: lesson.meta.title,
      })),
    }),
  );

  return (
    <div className="space-y-8">
      <ProgressPanel lessonSlugs={lessonSlugs} modules={modules} />
    </div>
  );
}
