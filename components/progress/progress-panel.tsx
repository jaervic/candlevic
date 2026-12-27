"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ArrowRight,
  Award,
  Check,
  Cloud,
  Copy,
  Download,
  Flame,
  KeyRound,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Upload,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgressBar, ProgressRing } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  completedCount,
  exportProgress,
  levelFromXp,
  totalXp,
  useProgress,
} from "@/lib/progress";
import {
  generateCode,
  loadBackup,
  saveBackup,
} from "@/lib/backup";
import {
  decodeBackup,
  encodeBackup,
  isSelfContainedCode,
} from "@/lib/selfbackup";
import { useHydrated } from "@/lib/use-hydrated";
import { getReviewQueue } from "@/lib/review";
import { formatDate } from "@/lib/utils";

type Status = { type: "ok" | "err"; message: string } | null;

type ProgressModule = {
  module: { id: string; title: string; accent: string };
  lessons: { slug: string; title: string }[];
};

export function ProgressPanel({
  lessonSlugs,
  modules,
}: {
  lessonSlugs: string[];
  modules: ProgressModule[];
}) {
  const t = useTranslations("Progress");
  const locale = useLocale() as "es" | "en";
  const hydrated = useHydrated();
  const lessons = useProgress((s) => s.lessons);
  const streak = useProgress((s) => s.streak.current);
  const confidence = useProgress((s) => s.confidence) ?? {};
  const profile = useProgress((s) => s.profile);
  const savedCode = useProgress((s) => s.savedCode);
  const setSavedCode = useProgress((s) => s.setSavedCode);
  const merge = useProgress((s) => s.merge);
  const importState = useProgress((s) => s.importState);
  const reset = useProgress((s) => s.reset);

  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const [restoreCode, setRestoreCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const isSelf = savedCode ? isSelfContainedCode(savedCode) : false;

  const xp = hydrated ? totalXp(lessons) : 0;
  const completed = hydrated ? completedCount(lessons) : 0;
  const level = levelFromXp(xp);
  const quizScores = Object.values(lessons)
    .map((l) => l.quizScore)
    .filter((score): score is number => score != null);
  const averageQuiz = quizScores.length
    ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
    : 0;

  const catalog = modules.flatMap(({ module, lessons: moduleLessons }) =>
    moduleLessons.map((lesson) => ({
      slug: lesson.slug,
      title: lesson.title,
      module: module.title,
    })),
  );
  const review = hydrated
    ? getReviewQueue(lessons, confidence, catalog).slice(0, 5)
    : [];
  const mastery = modules
    .map(({ module, lessons: moduleLessons }) => {
      const total = moduleLessons.length;
      const value = moduleLessons.reduce((sum, lesson) => {
        const progress = lessons[lesson.slug];
        if (!progress || progress.status !== "completed") return sum;
        return sum + 0.6 + 0.4 * ((progress.quizScore ?? 0) / 100);
      }, 0);
      const done = moduleLessons.filter(
        (lesson) => lessons[lesson.slug]?.status === "completed",
      ).length;
      return {
        module,
        pct: Math.round((value / Math.max(total, 1)) * 100),
        done,
        total,
      };
    })
    .filter((entry) => entry.total > 0);

  const badgeLabels = t.raw("badges") as string[];
  const badges = [
    { label: badgeLabels[0], done: completed >= 1, icon: Zap },
    { label: badgeLabels[1], done: completed >= 5, icon: Flame },
    { label: badgeLabels[2], done: quizScores.some((s) => s === 100), icon: Award },
    { label: badgeLabels[3], done: streak >= 3, icon: Flame },
    { label: badgeLabels[4], done: streak >= 7, icon: Flame },
    { label: badgeLabels[5], done: Boolean(profile), icon: ShieldCheck },
    { label: badgeLabels[6], done: Boolean(savedCode), icon: Cloud },
  ];

  async function createBackup() {
    setBusy(true);
    setStatus(null);
    const code = generateCode();
    const state = useProgress.getState();
    const result = await saveBackup(code, {
      lessons: state.lessons,
      streak: state.streak,
      confidence: state.confidence,
      profile: state.profile,
      startedAt: state.startedAt,
      savedCode: code,
    });
    setBusy(false);
    if (result.ok) {
      setSavedCode(code);
      setShowCode(true);
      setStatus({
        type: "ok",
        message: t("statusBackupCreated"),
      });
    } else {
      const selfCode = encodeBackup(
        {
          lessons: state.lessons,
          streak: state.streak,
          confidence: state.confidence,
          profile: state.profile,
          startedAt: state.startedAt,
          savedCode: null,
        },
        lessonSlugs,
      );
      setSavedCode(selfCode);
      setShowCode(true);
      setStatus({
        type: "ok",
        message: t("statusSelfCreated"),
      });
    }
  }

  async function saveNow() {
    if (!savedCode) return;
    setBusy(true);
    setStatus(null);
    const state = useProgress.getState();

    if (isSelfContainedCode(savedCode)) {
      const nextCode = encodeBackup(
        {
          lessons: state.lessons,
          streak: state.streak,
          confidence: state.confidence,
          profile: state.profile,
          startedAt: state.startedAt,
          savedCode: null,
        },
        lessonSlugs,
      );
      setSavedCode(nextCode);
      setShowCode(true);
      setBusy(false);
      setStatus({
        type: "ok",
        message: t("statusCodeUpdated"),
      });
      return;
    }

    const result = await saveBackup(savedCode, {
      lessons: state.lessons,
      streak: state.streak,
      confidence: state.confidence,
      profile: state.profile,
      startedAt: state.startedAt,
      savedCode,
    });
    setBusy(false);
    setStatus(
      result.ok
        ? { type: "ok", message: t("statusSavedCloud") }
        : { type: "err", message: result.error },
    );
  }

  async function restore() {
    const value = restoreCode.trim();
    if (!value) return;
    setBusy(true);
    setStatus(null);

    if (isSelfContainedCode(value)) {
      const decoded = decodeBackup(value, lessonSlugs);
      setBusy(false);
      if (decoded) {
        merge(decoded);
        setSavedCode(value.toUpperCase());
        setStatus({
          type: "ok",
          message: t("statusRestoredSelf"),
        });
        setRestoreCode("");
      } else {
        setStatus({
          type: "err",
          message: t("statusSelfDamaged"),
        });
      }
      return;
    }

    const result = await loadBackup(value);
    setBusy(false);
    if (result.ok) {
      merge(result.data);
      setSavedCode(value.toUpperCase());
      setStatus({
        type: "ok",
        message: t("statusRestoredMerged"),
      });
      setRestoreCode("");
    } else {
      setStatus({ type: "err", message: result.error });
    }
  }

  function exportFile() {
    const state = useProgress.getState();
    const blob = new Blob([exportProgress(state)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `candlevic-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus({ type: "ok", message: t("statusFileDownloaded") });
  }

  async function importFile(file: File) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as { app?: string; data?: unknown };
      if (parsed.app !== "candlevic" || !parsed.data) {
        throw new Error("formato");
      }
      const ok = importState(parsed.data);
      setStatus(
        ok
          ? { type: "ok", message: t("statusImported") }
          : { type: "err", message: t("statusInvalidFile") },
      );
    } catch {
      setStatus({ type: "err", message: t("statusReadError") });
    }
  }

  function copyCode() {
    if (!savedCode) return;
    navigator.clipboard
      .writeText(savedCode)
      .then(() =>
        setStatus({ type: "ok", message: t("statusCopied") }),
      )
      .catch(() =>
        setStatus({ type: "err", message: t("statusCopyFailed") }),
      );
  }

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

      <section className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4">
        <ProgressRing
          value={level.progress}
          size={76}
          stroke={6}
          label={t("levelProgress")}
        >
          <div className="text-center">
            <p className="num text-[16px] font-semibold leading-none">
              {hydrated ? level.level : 1}
            </p>
            <p className="text-[9px] uppercase tracking-widest text-faint">{t("level")}</p>
          </div>
        </ProgressRing>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">
              <Zap className="h-3 w-3" /> {t("xp", { count: xp })}
            </Badge>
            <Badge tone="default">
              <Flame className="h-3 w-3" /> {t("streak", { count: hydrated ? streak : 0 })}
            </Badge>
          </div>
          <p className="mt-1.5 text-[12px] text-muted">
            {t("lessonsCompleted", { completed })}
            {averageQuiz > 0 &&
              t("avgQuiz", { value: averageQuiz })}
          </p>
          <ProgressBar
            value={level.progress}
            className="mt-2"
            label={t("levelProgress")}
          />
          <p className="mt-1 text-[10px] text-faint">
            {t("xpNext", { value: 100 - level.progress })}
          </p>
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold">{t("masteryTitle")}</h2>
        <div className="space-y-2">
          {mastery.map(({ module, pct, done, total }) => (
            <div
              key={module.id}
              className="rounded-xl border border-line bg-surface p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[12px] font-medium">
                  {module.title}
                </p>
                <span className="num shrink-0 text-[10px] text-faint">
                  {done}/{total} · {pct}%
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-3">
                <div
                  className="module-bar h-full rounded-full transition-[width] duration-500"
                  style={{ width: `${pct}%`, backgroundColor: module.accent }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold">{t("reviewTitle")}</h2>
        {review.length === 0 ? (
          <div className="rounded-xl border border-line bg-surface p-3 text-[12px] leading-relaxed text-muted">
            {t("reviewEmpty")}
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            {review.map((item, index) => (
              <Link
                key={item.slug}
                href={`/aprender/${item.slug}`}
                className={`flex items-center gap-2 px-4 py-2.5 text-[12.5px] transition-colors hover:bg-surface-2/60 ${
                  index > 0 ? "border-t border-line/70" : ""
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0 text-info" />
                <span className="min-w-0 flex-1 truncate">{item.title}</span>
                <span className="num shrink-0 text-[10px] text-faint">
                  {item.score != null ? `${item.score}%` : t("noQuiz")}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-faint" />
              </Link>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold">{t("achievements")}</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {badges.map((badge) => (
            <div
              key={badge.label}
              className={`flex items-center gap-2 rounded-xl border p-2.5 ${
                badge.done
                  ? "border-accent/25 bg-accent/10"
                  : "border-line bg-surface text-muted"
              }`}
            >
              <badge.icon
                className={`h-4 w-4 shrink-0 ${
                  badge.done ? "text-accent" : "text-faint"
                }`}
              />
              <span className="text-[12px] leading-tight">{badge.label}</span>
              {badge.done && <Check className="ml-auto h-3 w-3 text-up" />}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-surface p-4">
        <div className="flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-accent" />
          <h2 className="text-sm font-semibold">{t("codeTitle")}</h2>
        </div>
        <p className="mt-1 text-[12px] leading-relaxed text-muted">
          {isSelf
            ? t("codeSelfDesc")
            : t("codeCloudDesc")}
        </p>

        {savedCode ? (
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-2 rounded-xl border border-accent/25 bg-accent/10 p-2.5">
              <code className="num flex-1 break-all text-[13px] leading-snug tracking-wider text-accent">
                {showCode ? savedCode : "••••-••••-••••"}
              </code>
              <button
                onClick={() => setShowCode((v) => !v)}
                className="rounded-md px-2 py-1 text-[10px] text-muted hover:text-fg"
              >
                {showCode ? t("hide") : t("show")}
              </button>
              <button
                onClick={copyCode}
                className="rounded-md p-1.5 text-muted hover:text-fg"
                aria-label={t("copy")}
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="secondary" onClick={saveNow} disabled={busy}>
                {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Cloud className="h-3.5 w-3.5" />}
                {isSelf ? t("updateCode") : t("saveNow")}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setSavedCode(null);
                  setShowCode(false);
                  setStatus({
                    type: "ok",
                    message: t("statusBackupDisabled"),
                  });
                }}
              >
                {t("deactivate")}
              </Button>
            </div>
          </div>
        ) : (
          <Button className="mt-3" size="sm" onClick={createBackup} disabled={busy}>
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <KeyRound className="h-4 w-4" />
            )}
            {t("createCode")}
          </Button>
        )}

        <div className="mt-4 border-t border-line/70 pt-3">
          <p className="mb-2 text-[12px] font-medium text-muted">
            {t("hasCode")}
          </p>
          <div className="flex gap-2">
            <input
              value={restoreCode}
              onChange={(e) => setRestoreCode(e.target.value)}
              placeholder={t("restorePlaceholder")}
              className="num h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface-2 px-3 text-[12px] uppercase tracking-wider text-fg outline-none placeholder:text-faint focus:border-accent/40"
              aria-label={t("restoreLabel")}
            />
            <Button size="sm" onClick={restore} disabled={busy || !restoreCode.trim()}>
              {t("restore")}
            </Button>
          </div>
        </div>
      </section>

      {status && (
        <p
          className={`rounded-xl border p-3 text-[12px] leading-relaxed ${
            status.type === "ok"
              ? "border-up/25 bg-up/10 text-fg/90"
              : "border-down/25 bg-down/10 text-fg/90"
          }`}
        >
          {status.message}
        </p>
      )}

      <section className="rounded-2xl border border-line bg-surface p-4">
        <h2 className="text-sm font-semibold">{t("manualTitle")}</h2>
        <p className="mt-1 text-[12px] leading-relaxed text-muted">
          {t("manualBody")}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" variant="secondary" onClick={exportFile}>
            <Download className="h-3.5 w-3.5" /> {t("export")}
          </Button>
          <Button size="sm" variant="secondary" onClick={() => fileRef.current?.click()}>
            <Upload className="h-3.5 w-3.5" /> {t("import")}
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void importFile(file);
              e.target.value = "";
            }}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-surface p-4">
        <h2 className="text-sm font-semibold">{t("resetTitle")}</h2>
        <p className="mt-1 text-[12px] leading-relaxed text-muted">
          {t("resetBody")}
        </p>
        <Button
          className="mt-3"
          size="sm"
          variant="danger"
          onClick={() => {
            if (window.confirm(t("resetConfirm"))) {
              reset();
              setStatus({ type: "ok", message: t("statusLocalDeleted") });
            }
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" /> {t("resetButton")}
        </Button>
      </section>

      <p className="text-[10px] text-faint">
        {t("startedAt", {
          date: hydrated
            ? formatDate(useProgress.getState().startedAt, locale)
            : "—",
        })}
      </p>
    </div>
  );
}
