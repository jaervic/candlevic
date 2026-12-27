import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Clock } from "lucide-react";
import { getDoc, getDocs } from "@/lib/content";
import { localizedAlternates } from "@/lib/seo";
import { routing, type Locale } from "@/i18n/routing";
import { Badge } from "@/components/ui/badge";
import { Callout, KeyIdea } from "@/components/lesson/callout";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  const slugs = new Set(
    routing.locales.flatMap((locale) =>
      getDocs("radar", locale).map((doc) => doc.meta.slug),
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
  const t = await getTranslations({ locale, namespace: "Radar" });
  const doc = getDoc("radar", slug, locale);
  if (!doc) return { title: t("notFound") };
  return {
    title: doc.meta.title,
    description: doc.meta.summary,
    alternates: localizedAlternates(locale, `/radar/${slug}`),
  };
}

export default async function ExplicadorPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Radar" });
  const doc = getDoc("radar", slug, locale as Locale);
  if (!doc) notFound();

  return (
    <article className="reading-shell">
      <Link
        href="/radar?tab=explicadores"
        className="mb-4 inline-flex items-center gap-1.5 text-[12px] text-faint hover:text-muted"
      >
        <ArrowLeft className="h-3 w-3" /> {t("back")}
      </Link>

      <div className="flex flex-wrap items-center gap-1.5">
        <Badge tone="accent">{t("explainer")}</Badge>
        <span className="flex items-center gap-1 text-[12px] text-faint">
          <Clock className="h-3 w-3" /> {doc.meta.minutes} min
        </span>
        {doc.meta.tags.map((tag) => (
          <Badge key={tag} tone="outline">
            {tag}
          </Badge>
        ))}
      </div>

      <h1 className="mt-3 text-[26px] font-semibold leading-tight tracking-tight">
        {doc.meta.title}
      </h1>
      <p className="mt-2 text-[14px] leading-relaxed text-muted">{doc.meta.summary}</p>

      <div className="prose-cv mt-6">
        <MDXRemote
          source={doc.content}
          components={{
            Callout,
            KeyIdea,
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
          }}
          options={{ blockJS: false, mdxOptions: { remarkPlugins: [remarkGfm] } }}
        />
      </div>
    </article>
  );
}
