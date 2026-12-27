"use client";

import { useEffect, useState } from "react";
import { Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("LocaleSwitcher");
  const [suffix, setSuffix] = useState("");

  useEffect(() => {
    const update = () =>
      setSuffix(`${window.location.search}${window.location.hash}`);
    update();
    window.addEventListener("hashchange", update);
    window.addEventListener("popstate", update);
    return () => {
      window.removeEventListener("hashchange", update);
      window.removeEventListener("popstate", update);
    };
  }, []);

  const nextLocale = locale === "es" ? "en" : "es";
  const label = nextLocale === "en" ? t("switchToEn") : t("switchToEs");

  return (
    <Link
      href={`${pathname}${suffix}`}
      locale={nextLocale}
      aria-label={`${nextLocale === "en" ? t("shortEn") : t("shortEs")} — ${label}`}
      title={label}
      className={cn(
        "inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 text-[12px] font-medium text-muted transition-colors hover:border-line-strong hover:text-fg",
        className,
      )}
    >
      <Languages className="h-3.5 w-3.5" />
      {nextLocale === "en" ? t("shortEn") : t("shortEs")}
    </Link>
  );
}
