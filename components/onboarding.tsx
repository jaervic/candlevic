"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import {
  ArrowRight,
  CandlestickChart,
  KeyRound,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const KEY = "candlevic:onboarded:v1";

const STEP_ICONS = [Sparkles, CandlestickChart, KeyRound];


export function Onboarding() {
  const router = useRouter();
  const t = useTranslations("Onboarding");
  const tc = useTranslations("Common");
  const rawSteps = t.raw("steps") as Record<
    string,
    { title: string; body: string; points: string[] }
  >;
  const steps = Object.keys(rawSteps)
    .sort((a, b) => Number(a) - Number(b))
    .map((key, index) => ({
      icon: STEP_ICONS[index] ?? Sparkles,
      ...rawSteps[key],
    }));
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setOpen(true);
    } catch {
      /* almacenamiento no disponible */
    }
  }, []);

  const close = useCallback(() => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    headingRef.current?.focus();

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
      window.removeEventListener("keydown", onKey);
      for (const element of background) element.removeAttribute("inert");
      document.body.style.overflow = "";
      previousFocus.current?.focus();
    };
  }, [open, close]);

  useEffect(() => {
    if (open) headingRef.current?.focus();
  }, [open, step]);

  if (!open) return null;

  const current = steps[step];
  const Icon = current.icon;
  const isLast = step === steps.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div
        ref={panelRef}
        className="animate-fade-up w-full max-w-md rounded-t-3xl border border-line bg-surface p-5 pb-6 shadow-2xl sm:rounded-3xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <div
            className="flex gap-1.5"
            role="group"
            aria-label={t("stepLabel", { current: step + 1, total: steps.length })}
          >
            {steps.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === step ? "w-6 bg-accent" : "w-1.5 bg-surface-3"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={close}
            className="rounded-lg p-1.5 text-faint transition-colors hover:bg-surface-2 hover:text-fg"
            aria-label={tc("close")}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10">
          <Icon className="h-6 w-6 text-accent" />
        </div>

        <h2
          ref={headingRef}
          id="onboarding-title"
          tabIndex={-1}
          className="text-xl font-semibold tracking-tight outline-none"
        >
          {current.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{current.body}</p>

        <ul className="mt-4 space-y-2">
          {current.points.map((point) => (
            <li key={point} className="flex items-start gap-2 text-[13px] text-fg/90">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {point}
            </li>
          ))}
        </ul>

        {isLast && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-line bg-surface-2 p-3 text-[12px] leading-relaxed text-faint">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted" />
            {t("disclaimer")}
          </p>
        )}

        <div className="mt-5 flex items-center gap-2">
          {step > 0 && (
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
              {tc("back")}
            </Button>
          )}
          <Button
            type="button"
            className="flex-1"
            onClick={() => {
              if (isLast) {
                close();
                router.push("/aprender");
              } else {
                setStep((s) => s + 1);
              }
            }}
          >
            {isLast ? t("start") : tc("next")}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {!isLast && (
          <button
            type="button"
            onClick={close}
            className="mt-3 w-full text-center text-[12px] text-faint hover:text-muted"
          >
            {t("skip")}
          </button>
        )}

        {isLast && (
          <Link
            href="/progreso"
            onClick={close}
            className="mt-3 block text-center text-[12px] text-muted underline-offset-4 hover:text-fg hover:underline"
          >
            {t("createCode")}
          </Link>
        )}
      </div>
    </div>
  );
}
