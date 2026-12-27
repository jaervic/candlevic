import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowRight, ShieldAlert, Sparkles } from "lucide-react";
import { getStrategies } from "@/content/estrategias";
import { StrategyExplorer } from "@/components/strategies/strategy-explorer";
import { LearnTabs } from "@/components/learn/learn-tabs";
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
  const t = await getTranslations({ locale, namespace: "Strategies" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/aprender/estrategias"),
  };
}

export default async function EstrategiasPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Strategies" });
  const strategies = getStrategies(locale as Locale);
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
          {t("description")}
        </p>
      </header>

      <LearnTabs active="/aprender/estrategias" />

      <div className="flex items-start gap-2 rounded-xl border border-accent/20 bg-accent/5 p-3">
        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
        <p className="text-[12px] leading-relaxed text-muted">
          <span className="font-medium text-fg">{t("noteTitle")}</span>{" "}
          {t("noteBody")}
        </p>
      </div>

      <StrategyExplorer strategies={strategies} />

      <Link
        href="/test"
        className="flex items-center gap-3 rounded-2xl border border-info/25 bg-info/10 p-4 transition-colors hover:bg-info/15"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-info/25 bg-info/10 text-info">
          <Sparkles className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] uppercase tracking-wider text-info">
            {t("ctaKicker")}
          </span>
          <span className="block text-[14px] font-medium">
            {t("ctaTitle")}
          </span>
          <span className="block text-[12px] text-muted">
            {t("ctaBody")}
          </span>
        </span>
        <ArrowRight className="h-4 w-4 shrink-0 text-info" />
      </Link>
    </div>
  );
}
