"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Compass,
  CornerDownLeft,
  FileText,
  GraduationCap,
  Library,
  Loader2,
  Radio,
  Route,
  Search,
  X,
} from "lucide-react";
import { useUI } from "@/lib/ui";
import type { SearchItem, SearchType } from "@/lib/search-types";
import { searchItems } from "@/lib/search-utils";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

const TYPE_ICONS: Record<SearchType, typeof Search> = {
  leccion: FileText,
  glosario: BookOpen,
  libro: Library,
  estudio: GraduationCap,
  explicador: Radio,
  estrategia: Compass,
  ruta: Route,
  pagina: Search,
};

function highlight(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "ig"));
  return parts.map((part, index) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={index} className="rounded bg-accent/25 px-0.5 text-fg">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function SearchDialog() {
  const t = useTranslations("Search");
  const locale = useLocale();
  const open = useUI((s) => s.searchOpen);
  const openSearch = useUI((s) => s.openSearch);
  const close = useUI((s) => s.closeSearch);
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState(0);

  const indexRef = useRef<{ locale: string; items: SearchItem[] } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const results = useMemo(() => searchItems(items, query), [items, query]);
  const suggestions = t.raw("suggestions") as string[];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSearch]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    setError(null);
    track("search_open");

    if (indexRef.current?.locale === locale) {
      setItems(indexRef.current.items);
    } else {
      setLoading(true);
      fetch(locale === "en" ? "/api/search-index/en" : "/api/search-index")
        .then((res) => {
          if (!res.ok) throw new Error("bad response");
          return res.json() as Promise<{ items: SearchItem[] }>;
        })
        .then((data) => {
          indexRef.current = { locale, items: data.items };
          setItems(data.items);
        })
        .catch(() => setError(t("error")))
        .finally(() => setLoading(false));
    }

  }, [open, t, locale]);

  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    document.body.style.overflow = "hidden";

    const background = [
      document.querySelector("header"),
      document.querySelector("main"),
      document.querySelector("footer"),
      document.querySelector(".bottom-nav"),
    ].filter((element): element is Element => Boolean(element));
    for (const element of background) element.setAttribute("inert", "");

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      for (const element of background) element.removeAttribute("inert");
      previousFocus.current?.focus();
    };
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (active >= results.length) {
      setActive(Math.max(0, results.length - 1));
    }
  }, [results.length, active]);

  if (!open) return null;

  function go(item?: SearchItem) {
    if (!item) return;
    track("search_result", { query, href: item.href });
    close();
    router.push(item.href);
  }

  function onInputKey(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (results.length > 0) {
        setActive((value) => Math.min(value + 1, results.length - 1));
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => Math.max(value - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      go(results[active]);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 backdrop-blur-sm sm:p-6 sm:pt-24"
      onClick={close}
      role="presentation"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t("dialogLabel")}
        className="flex h-[100dvh] w-full max-w-xl flex-col overflow-hidden border-line bg-surface shadow-2xl sm:h-auto sm:max-h-[70dvh] sm:rounded-2xl sm:border"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-faint" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKey}
            placeholder={t("placeholder")}
            className="h-8 flex-1 bg-transparent text-[14px] text-fg outline-none placeholder:text-faint"
            role="combobox"
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={
              results[active] ? `search-option-${active}` : undefined
            }
          />
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin text-faint" />
          ) : query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-lg p-1.5 text-faint hover:bg-surface-2 hover:text-fg"
              aria-label={t("clear")}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="hidden rounded border border-line px-1.5 py-0.5 text-[10px] text-faint sm:inline">
              Esc
            </kbd>
          )}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {loading
            ? t("loading")
            : query.trim()
              ? t("results", { count: results.length })
              : ""}
        </p>

        <div
          id="search-results"
          role={results.length > 0 ? "listbox" : undefined}
          className="flex-1 overflow-y-auto p-2 sm:max-h-[50dvh]"
        >
          {loading && (
            <div className="space-y-2 p-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-14 animate-pulse rounded-xl bg-surface-2"
                />
              ))}
            </div>
          )}

          {!loading && error && (
            <p className="px-3 py-8 text-center text-[12px] text-muted">
              {error}
            </p>
          )}

          {!loading && !error && !query.trim() && (
            <div className="p-3">
              <p className="text-[10px] uppercase tracking-wider text-faint">
                {t("try")}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setQuery(suggestion)}
                    className="rounded-full border border-line bg-surface-2/60 px-2.5 py-1 text-[12px] text-muted transition-colors hover:border-line-strong hover:text-fg"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[12px] leading-relaxed text-faint">
                {t("hint")}
              </p>
            </div>
          )}

          {!loading &&
            !error &&
            query.trim() &&
            results.length === 0 && (
              <p className="px-3 py-8 text-center text-[12px] text-muted">
                {t("noResults", { query })}
              </p>
            )}

          {results.map((item, index) => {
            const Icon = TYPE_ICONS[item.type];
            return (
              <button
                key={item.id}
                id={`search-option-${index}`}
                type="button"
                role="option"
                aria-selected={index === active}
                onMouseEnter={() => setActive(index)}
                onClick={() => go(item)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                  index === active
                    ? "bg-surface-2"
                    : "hover:bg-surface-2/60",
                )}
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-muted">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-[13px] font-medium">
                      {highlight(item.title, query)}
                    </span>
                    <span className="shrink-0 rounded-full border border-line px-1.5 py-0.5 text-[10px] text-faint">
                      {t(`types.${item.type}`)}
                    </span>
                  </span>
                  {item.subtitle && (
                    <span className="mt-0.5 block truncate text-[10.5px] text-faint">
                      {item.subtitle}
                    </span>
                  )}
                  <span className="mt-0.5 line-clamp-1 block text-[12px] text-muted">
                    {item.summary}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 border-t border-line px-4 py-2 text-[10px] text-faint sm:flex">
          <span className="inline-flex items-center gap-1">
            <ArrowUp className="h-3 w-3" />
            <ArrowDown className="h-3 w-3" /> {t("navigate")}
          </span>
          <span className="inline-flex items-center gap-1">
            <CornerDownLeft className="h-3 w-3" /> {t("open")}
          </span>
          <span>{t("close")}</span>
          <span className="ml-auto">Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
