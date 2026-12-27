"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { BookOpen, FlaskConical, Radio, Wallet, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/aprender", key: "aprender", icon: BookOpen },
  { href: "/radar", key: "radar", icon: Radio },
  { href: "/lab", key: "lab", icon: FlaskConical },
  { href: "/demo", key: "demo", icon: Wallet },
  { href: "/progreso", key: "progreso", icon: Zap },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  const t = useTranslations("Nav");

  return (
    <nav
      className="bottom-nav safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-line/80 bg-bg md:hidden"
      aria-label={t("mainLabel")}
    >
      <div className="mx-auto grid max-w-md grid-cols-5">
        {ITEMS.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-[56px] flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors",
                active ? "text-accent" : "text-faint hover:text-muted",
              )}
            >
              <Icon className={cn("h-5 w-5", active && "drop-shadow-[0_0_10px_rgba(240,180,41,0.35)]")} />
              {t(item.key)}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
