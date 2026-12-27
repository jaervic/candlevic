import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowRight, BookOpen } from "lucide-react";
import { getBooks } from "@/content/biblioteca";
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
  const t = await getTranslations({ locale, namespace: "Library" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/aprender/biblioteca"),
  };
}

export default async function BibliotecaPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Library" });
  const tl = await getTranslations({ locale, namespace: "Levels" });
  const books = getBooks(locale as Locale);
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

      <LearnTabs active="/aprender/biblioteca" />

      <div className="grid gap-2.5 sm:grid-cols-2">
        {books.map((book) => (
          <Link
            key={book.slug}
            href={`/aprender/biblioteca/${book.slug}`}
            className="group flex flex-col rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong hover:bg-surface-2/60"
          >
            <div className="flex items-start justify-between gap-2">
              <span
                className="module-accent-icon flex h-9 w-9 items-center justify-center rounded-lg border"
                style={{
                  borderColor: `${book.accent}33`,
                  backgroundColor: `${book.accent}14`,
                  color: book.accent,
                }}
              >
                <BookOpen className="h-4 w-4" />
              </span>
              <Badge tone="outline">{tl(book.level)}</Badge>
            </div>
            <p className="mt-3 text-[13.5px] font-semibold leading-snug">
              {book.title}
            </p>
            <p className="mt-0.5 text-[12px] text-faint">
              {book.author} · {book.year}
            </p>
            <p className="mt-2 flex-1 text-[12px] leading-relaxed text-muted">
              {book.idea}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 text-[12px] text-accent">
              {t("viewCard")} <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
