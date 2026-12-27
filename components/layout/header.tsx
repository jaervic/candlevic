"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Flame, Search, Settings2, Zap } from "lucide-react";
import { Logo } from "./logo";
import { LocaleSwitcher } from "./locale-switcher";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/lib/use-hydrated";
import { totalXp, useProgress } from "@/lib/progress";
import { useUI } from "@/lib/ui";

const NAV = [
  { href: "/aprender", key: "aprender" },
  { href: "/radar", key: "radar" },
  { href: "/lab", key: "lab" },
  { href: "/demo", key: "demo" },
  { href: "/progreso", key: "progreso" },
] as const;

export function Header() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const lessons = useProgress((s) => s.lessons);
  const streak = useProgress((s) => s.streak.current);
  const xp = hydrated ? totalXp(lessons) : 0;
  const t = useTranslations("Nav");
  const th = useTranslations("Header");
  const openSettings = useUI((s) => s.openSettings);
  const openSearch = useUI((s) => s.openSearch);
  const searchOpen = useUI((s) => s.searchOpen);
  const settingsOpen = useUI((s) => s.settingsOpen);

  return (
    <header className="app-header sticky top-0 z-40 border-b border-line/70 bg-bg/95 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-4">
        <Logo className="shrink-0" />

        <nav className="hidden items-center gap-1 md:flex" aria-label={t("mainLabel")}>
          {NAV.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
                  active
                    ? "bg-surface-2 text-fg"
                    : "text-muted hover:bg-surface-2/60 hover:text-fg",
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={openSearch}
            aria-label={th("search")}
            title={th("searchTitle")}
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-3 text-[12px] text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{th("search")}</span>
          </button>
          <span
            className="hidden h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 text-[12px] text-muted sm:inline-flex"
            title={th("streakTitle")}
          >
            <Flame className={cn("h-3.5 w-3.5", streak > 0 ? "text-accent" : "text-faint")} />
            <span className="num text-fg">{hydrated ? streak : 0}</span>
          </span>
          <span
            className="hidden h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 text-[12px] text-muted sm:inline-flex"
            title={th("xpTitle")}
          >
            <Zap className="h-3.5 w-3.5 text-info" />
            <span className="num text-fg">{xp}</span>
            <span className="hidden sm:inline">XP</span>
          </span>
          <LocaleSwitcher />
          <button
            onClick={openSettings}
            aria-label={th("settings")}
            title={th("settingsTitle")}
            aria-haspopup="dialog"
            aria-expanded={settingsOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <Settings2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
