import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Compass } from "lucide-react";
import { LearnHub } from "@/components/learn/learn-hub";
import { LearnTabs } from "@/components/learn/learn-tabs";
import { getModulesWithLessons } from "@/lib/content";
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
  const t = await getTranslations({ locale, namespace: "Learn" });
  return {
    title: t("title"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/aprender"),
  };
}

export default async function AprenderPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Learn" });
  const modules = getModulesWithLessons(locale as Locale);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-[10px] uppercase tracking-[0.16em] text-accent">
          {t("kicker")}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
          {t("title")}
        </h1>
        <p className="mt-1 max-w-xl text-[13px] leading-relaxed text-muted">
          {t("description")}
        </p>
      </header>

      <LearnTabs active="/aprender" />

      <Link
        href="/aprender/rutas"
        className="flex items-center gap-3 rounded-2xl border border-info/25 bg-info/10 p-4 transition-colors hover:bg-info/15"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-info/25 bg-info/10 text-info">
          <Compass className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] uppercase tracking-wider text-info">
            {t("promoKicker")}
          </span>
          <span className="block text-[14px] font-medium">
            {t("promoTitle")}
          </span>
          <span className="block text-[12px] text-muted">
            {t("promoBody")}
          </span>
        </span>
        <ArrowRight className="h-4 w-4 shrink-0 text-info" />
      </Link>

      <LearnHub
        modules={modules.map(({ module, lessons }) => ({
          module,
          lessons: lessons.map((lesson) => ({
            slug: lesson.meta.slug,
            title: lesson.meta.title,
            summary: lesson.meta.summary,
            minutes: lesson.meta.minutes,
            level: lesson.meta.level,
          })),
        }))}
      />
    </div>
  );
}
