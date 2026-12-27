"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Disclaimer({ className = "" }: { className?: string }) {
  const t = useTranslations("Disclaimer");
  return (
    <p className={`text-[12px] leading-relaxed text-faint ${className}`}>
      {t("text")}{" "}
      <Link
        href="/aprender/que-es-invertir"
        className="text-fg underline decoration-muted/60 underline-offset-4 hover:decoration-fg"
      >
        {t("link")}
      </Link>
      .
    </p>
  );
}
