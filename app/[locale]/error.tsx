"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";
import { track } from "@/lib/analytics";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("Errors");
  useEffect(() => {
    console.error(error);
    track("app_error", { digest: error.digest ?? "" });
  }, [error]);

  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-down/25 bg-down/10 text-down">
        <AlertTriangle className="h-6 w-6" />
      </span>
      <h1 className="mt-4 text-xl font-semibold">{t("errorTitle")}</h1>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">
        {t("errorBody")}
      </p>
      {error.digest && (
        <p className="num mt-2 text-[10px] text-faint">
          {t("reference", { digest: error.digest })}
        </p>
      )}
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-on-accent"
        >
          <RotateCcw className="h-4 w-4" /> {t("retry")}
        </button>
        <Link
          href="/aprender"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-fg"
        >
          <ArrowLeft className="h-4 w-4" /> {t("backToRoute")}
        </Link>
      </div>
    </div>
  );
}
