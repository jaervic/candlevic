import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Compass } from "lucide-react";
import { getLearningPaths } from "@/content/rutas";
import { getLesson } from "@/lib/content";
import { localizedAlternates } from "@/lib/seo";
import { routing, type Locale } from "@/i18n/routing";
import { LearnTabs } from "@/components/learn/learn-tabs";
import { PathList } from "@/components/learn/path-list";

type Params = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Paths" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/aprender/rutas"),
  };
}

export default async function RutasPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Paths" });
  const paths = getLearningPaths(locale as Locale).map((path) => ({
    ...path,
    minutes: path.lessons.reduce(
      (sum, slug) => sum + (getLesson(slug, locale as Locale)?.meta.minutes ?? 0),
      0,
    ),
  }));

  return (
    <div className="space-y-5">
      <header>
        <p className="text-[10px] uppercase tracking-[0.16em] text-accent">
          {t("kicker")}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
          {t("title")}
        </h1>
        <p className="mt-1 max-w-xl text-[13px] leading-relaxed text-muted">
          {t("intro")}
        </p>
      </header>

      <LearnTabs active="/aprender/rutas" />

      <div className="flex items-start gap-2 rounded-xl border border-info/20 bg-info/5 p-3">
        <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-info" />
        <p className="text-[12px] leading-relaxed text-muted">
          <span className="font-medium text-fg">{t("noteTitle")}</span>{" "}
          {t("noteBody")}
        </p>
      </div>

      <PathList paths={paths} />

      <p className="rounded-xl border border-line bg-surface p-3 text-[10.5px] leading-relaxed text-faint">
        {t("footerNote")}
      </p>
    </div>
  );
}
