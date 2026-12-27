import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { isValidElement } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ChevronRight, Clock, Target } from "lucide-react";
import { getLesson, getLessonNeighbours, getLessons } from "@/lib/content";
import { getModuleMap } from "@/content/modulos";
import { Badge } from "@/components/ui/badge";
import { Callout, KeyIdea, StepList } from "@/components/lesson/callout";
import { Quiz } from "@/components/lesson/quiz";
import { RiskCalculator } from "@/components/lesson/risk-calculator";
import { DatasetChart } from "@/components/charts/dataset-chart";
import { ChartQuiz } from "@/components/charts/chart-quiz";
import { LessonActions } from "@/components/lesson/lesson-actions";
import { LessonReadingBar } from "@/components/lesson/lesson-reading-bar";
import { LessonToc } from "@/components/lesson/lesson-toc";
import { Scenario } from "@/components/lesson/scenario";
import { PlanBuilder } from "@/components/lesson/plan-builder";
import { LiquidationCalculator } from "@/components/lesson/liquidation-calculator";
import { FundingCalculator } from "@/components/lesson/funding-calculator";
import { PatternChart } from "@/components/lesson/pattern-chart";
import { Term } from "@/components/lesson/term";
import { slugify } from "@/lib/utils";
import { SITE_URL } from "@/lib/site";
import { localizedAlternates } from "@/lib/seo";
import { routing, type Locale } from "@/i18n/routing";

type Params = { locale: string; slug: string };

function textFromChildren(children: React.ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(textFromChildren).join("");
  }
  if (isValidElement<{ children?: React.ReactNode }>(children)) {
    return textFromChildren(children.props.children);
  }
  return "";
}

export function generateStaticParams() {
  const slugs = new Set(
    routing.locales.flatMap((locale) =>
      getLessons(locale).map((lesson) => lesson.meta.slug),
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
  const lesson = getLesson(slug, locale);
  if (!lesson) return { title: "404" };
  return {
    title: lesson.meta.title,
    description: lesson.meta.summary,
    alternates: localizedAlternates(locale, `/aprender/${slug}`),
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Lesson" });
  const tl = await getTranslations({ locale, namespace: "Levels" });
  const lesson = getLesson(slug, locale as Locale);
  if (!lesson) notFound();

  const { meta, content, headings, translated } = lesson;
  const moduleMeta = getModuleMap(locale as Locale)[meta.module];
  const { prev, next } = getLessonNeighbours(slug, locale as Locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: meta.title,
    description: meta.summary,
    learningResourceType: "Lesson",
    educationalLevel: meta.level,
    timeRequired: `PT${meta.minutes}M`,
    inLanguage: locale,
    isAccessibleForFree: true,
    isPartOf: {
      "@type": "Course",
      name: "Candlevic",
      url: SITE_URL,
    },
    url: `${SITE_URL}${locale === "en" ? "/en" : ""}/aprender/${slug}`,
  };

  const components = {
    Callout,
    KeyIdea,
    StepList,
    RiskCalculator,
    DatasetChart,
    Scenario,
    PlanBuilder,
    LiquidationCalculator,
    FundingCalculator,
    PatternChart,
    Term,
    h2: ({ children, ...rest }: React.ComponentProps<"h2">) => (
      <h2
        {...rest}
        id={slugify(textFromChildren(children))}
        className="scroll-mt-24"
      >
        {children}
      </h2>
    ),
    h3: ({ children, ...rest }: React.ComponentProps<"h3">) => (
      <h3
        {...rest}
        id={slugify(textFromChildren(children))}
        className="scroll-mt-24"
      >
        {children}
      </h3>
    ),
    table: (props: React.ComponentProps<"table">) => (
      <table tabIndex={0} {...props} />
    ),
    th: (props: React.ComponentProps<"th">) => <th scope="col" {...props} />,
    Quiz: (props: React.ComponentProps<typeof Quiz>) => (
      <Quiz {...props} slug={slug} />
    ),
    ChartQuiz: (props: React.ComponentProps<typeof ChartQuiz>) => (
      <ChartQuiz {...props} slug={slug} />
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
    <div className="lg:mx-auto lg:grid lg:max-w-[980px] lg:grid-cols-[190px_minmax(0,1fr)] lg:items-start lg:gap-10">
      <LessonToc headings={headings} />
      <article className="reading-shell lg:mx-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LessonReadingBar />

      {translated === false && (
        <p className="mb-4 rounded-xl border border-accent/25 bg-accent/10 p-3 text-[12px] leading-relaxed text-fg/90">
          {t("untranslatedNotice")}
        </p>
      )}

      <nav className="mb-4 flex items-center gap-1 text-[12px] text-faint">
        <Link href="/aprender" className="hover:text-muted">
          {t("breadcrumb")}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/aprender#${moduleMeta.id}`} className="hover:text-muted">
          {moduleMeta.short}
        </Link>
      </nav>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="accent">{moduleMeta.title}</Badge>
          <span className="flex items-center gap-1 text-[12px] text-faint">
            <Clock className="h-3 w-3" /> {t("minutes", { minutes: meta.minutes })}
          </span>
          <Badge tone="outline">{tl(meta.level)}</Badge>
        </div>

        <h1 className="mt-3 text-[27px] font-semibold leading-tight tracking-tight">
          {meta.title}
        </h1>
        <p className="mt-2 text-[14px] leading-relaxed text-muted">{meta.summary}</p>
      </header>

      {meta.objectives.length > 0 && (
        <div className="mt-5 rounded-2xl border border-line bg-surface p-4">
          <div className="mb-2 flex items-center gap-2">
            <Target className="h-4 w-4 text-accent" />
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">
              {t("objectives")}
            </p>
          </div>
          <ul className="space-y-1.5">
            {meta.objectives.map((objective) => (
              <li
                key={objective}
                className="flex items-start gap-2 text-[12.5px] leading-snug text-fg/90"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {objective}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="prose-cv mt-7">
        <MDXRemote
          source={content}
          components={components}
          options={{ blockJS: false, mdxOptions: { remarkPlugins: [remarkGfm] } }}
        />
      </div>

      <LessonActions
        slug={slug}
        next={next ? { slug: next.meta.slug, title: next.meta.title } : null}
        prev={prev ? { slug: prev.meta.slug, title: prev.meta.title } : null}
      />
      </article>
    </div>
  );
}
