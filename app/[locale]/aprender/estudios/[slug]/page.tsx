import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Clock } from "lucide-react";
import { getDoc, getDocs } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Callout, KeyIdea, StepList } from "@/components/lesson/callout";
import { Quiz } from "@/components/lesson/quiz";
import { DatasetChart } from "@/components/charts/dataset-chart";
import { Scenario } from "@/components/lesson/scenario";
import { Term } from "@/components/lesson/term";
import { localizedAlternates } from "@/lib/seo";
import { routing, type Locale } from "@/i18n/routing";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  const slugs = new Set(
    routing.locales.flatMap((locale) =>
      getDocs("estudios", locale).map((doc) => doc.meta.slug),
    ),
  );
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Studies" });
  const doc = getDoc("estudios", slug, locale as Locale);
  if (!doc) return { title: t("notFound") };
  return {
    title: doc.meta.title,
    description: doc.meta.summary,
    alternates: localizedAlternates(locale, `/aprender/estudios/${slug}`),
  };
}

export default async function EstudioPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Studies" });
  const tl = await getTranslations({ locale, namespace: "Levels" });
  const doc = getDoc("estudios", slug, locale as Locale);
  if (!doc) notFound();

  const isCase = doc.meta.kind === "caso";

  const components = {
    Callout,
    KeyIdea,
    StepList,
    DatasetChart,
    Scenario,
    Term,
    Quiz: (props: React.ComponentProps<typeof Quiz>) => (
      <Quiz {...props} slug={slug} />
    ),
    a: ({ href = "", children, ...rest }: React.ComponentProps<"a">) =>
      href.startsWith("/") ? (
        <Link href={href} {...rest}>
          {children}
        </Link>
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
          {children}
          <span className="sr-only"> {t("newTab")}</span>
        </a>
      ),
  };

  return (
    <article className="reading-shell">
      <Link
        href="/aprender/estudios"
        className="mb-4 inline-flex items-center gap-1.5 text-[12px] text-faint hover:text-muted"
      >
        <ArrowLeft className="h-3 w-3" /> {t("title")}
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={isCase ? "accent" : "info"}>
          {isCase ? t("caseFull") : t("evidenceBadge")}
        </Badge>
        <span className="flex items-center gap-1 text-[12px] text-faint">
          <Clock className="h-3 w-3" /> {t("minutes", { minutes: doc.meta.minutes })}
        </span>
        <Badge tone="outline">{tl(doc.meta.level)}</Badge>
      </div>

      <h1 className="mt-3 text-[26px] font-semibold leading-tight tracking-tight">
        {doc.meta.title}
      </h1>
      <p className="mt-2 text-[14px] leading-relaxed text-muted">{doc.meta.summary}</p>

      {doc.meta.source && (
        <p className="mt-3 rounded-xl border border-line bg-surface px-3 py-2 text-[12px] text-muted">
          <span className="text-faint">{t("source")} </span>
          {doc.meta.source}
        </p>
      )}

      <div className="prose-cv mt-6">
        <MDXRemote
          source={doc.content}
          components={components}
          options={{ blockJS: false, mdxOptions: { remarkPlugins: [remarkGfm] } }}
        />
      </div>
    </article>
  );
}
