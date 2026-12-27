import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  ArrowUpRight,
  CalendarDays,
  ExternalLink,
  Info,
  Newspaper,
  ShieldAlert,
} from "lucide-react";
import { getNews, type NewsItem } from "@/lib/news";
import { getDocs } from "@/lib/content";
import { getMarketEvents } from "@/content/eventos";
import { Badge } from "@/components/ui/badge";
import { relativeTime } from "@/lib/utils";
import { localizedAlternates } from "@/lib/seo";
import { routing, type Locale } from "@/i18n/routing";

export const revalidate = 900;

type Params = { locale: string };
type Search = { tab?: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Radar" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/radar"),
  };
}

const TABS = [
  { id: "noticias", key: "news", icon: Newspaper },
  { id: "eventos", key: "events", icon: CalendarDays },
  { id: "explicadores", key: "explainers", icon: Info },
] as const;

function tagTone(tag: string) {
  if (["BTC", "ETH", "SOL"].includes(tag)) return "accent" as const;
  if (["Fed", "Inflación", "Inflation", "Dólar", "Dollar"].includes(tag)) {
    return "info" as const;
  }
  if (["Seguridad", "Security", "Regulación", "Regulation"].includes(tag)) {
    return "down" as const;
  }
  return "default" as const;
}

async function NewsCard({
  item,
  explainers,
  locale,
}: {
  item: NewsItem;
  explainers: { slug: string; title: string; tags: string[]; keywords: string[] }[];
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Radar" });
  const text = `${item.title} ${item.excerpt}`.toLowerCase();
  let match: (typeof explainers)[number] | undefined;
  let bestScore = 0;
  for (const explainer of explainers) {
    const score = explainer.keywords.reduce(
      (acc, keyword) =>
        text.includes(keyword.toLowerCase()) ? acc + keyword.length : acc,
      0,
    );
    if (score > bestScore) {
      bestScore = score;
      match = explainer;
    }
  }
  if (bestScore < 4) match = undefined;

  return (
    <article className="border-t border-line/70 px-4 py-3.5 first:border-t-0">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-medium uppercase tracking-wider text-accent">
          {item.source}
        </span>
        <span className="text-[10px] text-faint">· {relativeTime(item.publishedAt, locale)}</span>
        {item.tags.map((tag) => (
          <Badge key={tag} tone={tagTone(tag)}>
            {tag}
          </Badge>
        ))}
      </div>

      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-1.5 flex items-start gap-1.5"
      >
        <h3 className="text-[13.5px] font-medium leading-snug text-fg group-hover:text-accent">
          {item.title}
          <span className="sr-only"> {t("newTab")}</span>
        </h3>
        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint group-hover:text-accent" />
      </a>

      {item.excerpt && (
        <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-muted">
          {item.excerpt}
        </p>
      )}

      {match && (
        <Link
          href={`/radar/${match.slug}`}
          className="mt-2 inline-flex items-center gap-1 rounded-md bg-surface-2 px-2 py-1 text-[10.5px] text-muted transition-colors hover:text-fg"
        >
          <Info className="h-3 w-3 text-info" />
          {t("whatMeans")} {match.title}
        </Link>
      )}
    </article>
  );
}

export default async function RadarPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<Search>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Radar" });
  const { tab = "noticias" } = await searchParams;
  const explainers = getDocs("radar", locale as Locale);
  const news =
    tab === "noticias" ? await getNews(locale as Locale) : null;
  const events = getMarketEvents(locale as Locale);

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

      <div className="flex items-start gap-2 rounded-xl border border-accent/20 bg-accent/8 p-3">
        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
        <p className="text-[12px] leading-relaxed text-muted">
          <span className="font-medium text-fg">{t("contextTitle")}</span>{" "}
          {t("contextBody")}
        </p>
      </div>

      <nav
        className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1 pb-1"
        aria-label={t("tabsLabel")}
      >
        {TABS.map((item) => {
          const active = tab === item.id;
          return (
            <Link
              key={item.id}
              href={`/radar?tab=${item.id}`}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-surface-2 px-3 py-2 text-[12px] font-medium text-fg"
                  : "inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] text-muted transition-colors hover:bg-surface-2/60 hover:text-fg"
              }
            >
              <item.icon className="h-3.5 w-3.5" />
              {t(item.key)}
            </Link>
          );
        })}
      </nav>

      {tab === "noticias" && news && (
        <section className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
            <h2 className="text-[12px] font-medium text-muted">
              {t("latest")}
            </h2>
            <p className="text-[10px] text-faint">
              {t("updated", { time: relativeTime(news.updatedAt, locale as Locale) })}
            </p>
          </div>

          {news.degraded ? (
            <div className="px-4 py-8 text-center">
              <p className="text-[13px] text-muted">
                {t("loadError")}
              </p>
              <p className="mt-1 text-[12px] text-faint">
                {t("loadErrorBody")}
              </p>
            </div>
          ) : (
            news.items.map((item) => (
              <NewsCard
                key={item.id}
                item={item}
                locale={locale as Locale}
                explainers={explainers.map((e) => ({
                  slug: e.meta.slug,
                  title: e.meta.title,
                  tags: e.meta.tags,
                  keywords: e.meta.keywords,
                }))}
              />
            ))
          )}
        </section>
      )}

      {tab === "eventos" && (
        <section className="space-y-2.5">
          <h2 className="sr-only">{t("eventsTitle")}</h2>
          <div className="rounded-xl border border-line bg-surface p-3.5 text-[12px] leading-relaxed text-muted">
            {t("eventsIntro")}
          </div>
          {events.map((event) => (
            <div
              key={event.name}
              className="rounded-2xl border border-line bg-surface p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[13.5px] font-medium leading-snug">
                  {event.name}
                </h3>
                <Badge tone={event.impact === "alto" ? "down" : "default"}>
                  {t("impact", { level: event.impact })}
                </Badge>
              </div>
              <p className="mt-0.5 text-[10.5px] uppercase tracking-wider text-faint">
                {event.cadence}
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-muted">
                {event.what}
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-fg/85">
                <span className="font-medium text-accent">{t("why")} </span>
                {event.why}
              </p>
              <a
                href={event.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-[12px] text-muted underline-offset-4 hover:text-fg hover:underline"
              >
                {t("officialCalendar")} <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          ))}
        </section>
      )}

      {tab === "explicadores" && (
        <section className="grid gap-2.5 sm:grid-cols-2">
          <h2 className="sr-only">{t("explainersTitle")}</h2>
          {explainers.map((doc) => (
            <Link
              key={doc.meta.slug}
              href={`/radar/${doc.meta.slug}`}
              className="rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong hover:bg-surface-2/60"
            >
              <div className="flex items-center gap-1.5">
                {doc.meta.tags.slice(0, 2).map((tag) => (
                  <Badge key={tag} tone="accent">
                    {tag}
                  </Badge>
                ))}
                <span className="text-[10px] text-faint">{t("minutes", { minutes: doc.meta.minutes })}</span>
              </div>
              <p className="mt-2 text-[13.5px] font-medium leading-snug">
                {doc.meta.title}
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-muted">
                {doc.meta.summary}
              </p>
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
