import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowRight, LineChart, Wallet } from "lucide-react";
import { Lab } from "@/components/lab/lab";
import { localizedAlternates } from "@/lib/seo";
import { routing } from "@/i18n/routing";

type Params = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Lab" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/lab"),
  };
}

export default async function LabPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Lab" });
  return (
    <div className="space-y-4">
      <Lab />
      <Link
        href="/lab/backtest"
        className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-info/25 bg-info/10 text-info">
          <LineChart className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] uppercase tracking-wider text-faint">
            {t("analyze")}
          </span>
          <span className="block text-[14px] font-medium">
            {t("backtestTitle")}
          </span>
          <span className="block text-[12px] text-muted">
            {t("backtestBody")}
          </span>
        </span>
        <ArrowRight className="h-4 w-4 shrink-0 text-faint" />
      </Link>
      <Link
        href="/demo"
        className="flex items-center gap-3 rounded-2xl border border-accent/25 bg-accent/10 p-4 transition-colors hover:bg-accent/15"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-on-accent">
          <Wallet className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] uppercase tracking-wider text-accent">
            {t("nextStep")}
          </span>
          <span className="block text-[14px] font-medium">
            {t("demoTitle")}
          </span>
          <span className="block text-[12px] text-muted">
            {t("demoBody")}
          </span>
        </span>
        <ArrowRight className="h-4 w-4 shrink-0 text-accent" />
      </Link>
    </div>
  );
}
