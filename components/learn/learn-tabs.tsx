"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const TABS = [
  { href: "/aprender", key: "modules" },
  { href: "/aprender/rutas", key: "routes" },
  { href: "/aprender/estrategias", key: "strategies" },
  { href: "/aprender/estudios", key: "studies" },
  { href: "/aprender/biblioteca", key: "library" },
  { href: "/aprender/glosario", key: "glossary" },
] as const;

export function LearnTabs({ active }: { active: string }) {
  const t = useTranslations("LearnTabs");
  return (
    <nav
      className="-mx-1 flex flex-wrap gap-1.5 px-1 pb-1"
      aria-label={t("aria")}
    >
      {TABS.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          aria-current={tab.href === active ? "page" : undefined}
          className={
            tab.href === active
              ? "shrink-0 rounded-lg bg-surface-2 px-2.5 py-2 text-[12px] font-medium text-fg sm:px-3"
              : "shrink-0 rounded-lg px-2.5 py-2 text-[12px] text-muted transition-colors hover:bg-surface-2/60 hover:text-fg sm:px-3"
          }
        >
          {t(tab.key)}
        </Link>
      ))}
    </nav>
  );
}
