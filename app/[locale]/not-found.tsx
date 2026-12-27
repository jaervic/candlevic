"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const t = useTranslations("Errors");
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
      <p className="num text-5xl font-semibold text-accent">404</p>
      <h1 className="mt-3 text-xl font-semibold">{t("notFoundTitle")}</h1>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">
        {t("notFoundBody")}
      </p>
      <Link
        href="/aprender"
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-on-accent"
      >
        <ArrowLeft className="h-4 w-4" /> {t("backToRoute")}
      </Link>
    </div>
  );
}
