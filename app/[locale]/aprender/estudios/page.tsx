import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowRight, BookMarked, FlaskConical, LineChart } from "lucide-react";
import { getDocs } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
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
  const t = await getTranslations({ locale, namespace: "Studies" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/aprender/estudios"),
  };
}

export default async function EstudiosPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Studies" });
  const docs = getDocs("estudios", locale as Locale);
  const casos = docs.filter((d) => d.meta.kind === "caso");
  const evidencia = docs.filter((d) => d.meta.kind === "evidencia");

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

      <LearnTabs active="/aprender/estudios" />

      <section>
        <div className="mb-3 flex items-center gap-2">
          <LineChart className="h-4 w-4 text-accent" />
          <h2 className="text-sm font-semibold">{t("cases")}</h2>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {casos.map((doc) => (
            <Link
              key={doc.meta.slug}
              href={`/aprender/estudios/${doc.meta.slug}`}
              className="group rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong hover:bg-surface-2/60"
            >
              <div className="flex items-center gap-2">
                <Badge tone="accent">{t("caseBadge")}</Badge>
                <span className="text-[10px] text-faint">{t("minutes", { minutes: doc.meta.minutes })}</span>
              </div>
              <p className="mt-2 text-[14px] font-medium leading-snug">
                {doc.meta.title}
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-muted">
                {doc.meta.summary}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-[12px] text-accent">
                {t("readCase")} <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center gap-2">
          <FlaskConical className="h-4 w-4 text-info" />
          <h2 className="text-sm font-semibold">{t("evidence")}</h2>
        </div>
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          {evidencia.map((doc, i) => (
            <Link
              key={doc.meta.slug}
              href={`/aprender/estudios/${doc.meta.slug}`}
              className={`flex items-start gap-3 px-4 py-3 transition-colors hover:bg-surface-2/60 ${
                i > 0 ? "border-t border-line/70" : ""
              }`}
            >
              <BookMarked className="mt-0.5 h-4 w-4 shrink-0 text-info" />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-medium leading-snug">{doc.meta.title}</p>
                <p className="mt-0.5 text-[12px] leading-snug text-muted">
                  {doc.meta.source ?? doc.meta.summary}
                </p>
              </div>
              <span className="shrink-0 text-[10px] text-faint">
                {t("minutes", { minutes: doc.meta.minutes })}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
