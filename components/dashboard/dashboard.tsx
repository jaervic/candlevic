"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  Check,
  Circle,
  Flame,
  FlaskConical,
  GraduationCap,
  Library,
  Newspaper,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProgressBar, ProgressRing } from "@/components/ui/progress";
import { ModuleIcon } from "@/components/module-icon";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/lib/use-hydrated";
import {
  completedCount,
  levelFromXp,
  totalXp,
  useProgress,
} from "@/lib/progress";
import type { CourseModule } from "@/content/modulos";
import { ReviewCard } from "./review-card";

export type DashboardLesson = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
};

export type DashboardModule = {
  module: CourseModule;
  lessons: DashboardLesson[];
};

const CHECKLIST = [
  { id: "que-es-invertir", href: "/aprender/que-es-invertir" },
  { id: "ordenes", href: "/aprender/ordenes" },
  { id: "velas", href: "/aprender/velas" },
  { id: "tendencia", href: "/aprender/tendencia" },
  { id: "soporte-resistencia", href: "/aprender/soporte-resistencia" },
  { id: "stop-loss", href: "/aprender/stop-loss" },
  { id: "ratio-riesgo-beneficio", href: "/aprender/ratio-riesgo-beneficio" },
] as const;

export function Dashboard({
  modules,
  totalLessons,
}: {
  modules: DashboardModule[];
  totalLessons: number;
}) {
  const t = useTranslations("Home");
  const hydrated = useHydrated();
  const lessons = useProgress((s) => s.lessons);
  const streak = useProgress((s) => s.streak.current);
  const profile = useProgress((s) => s.profile);
  const savedCode = useProgress((s) => s.savedCode);

  const xp = hydrated ? totalXp(lessons) : 0;
  const completed = hydrated ? completedCount(lessons) : 0;
  const level = levelFromXp(xp);
  const overall = Math.round((completed / Math.max(totalLessons, 1)) * 100);

  const flat = modules.flatMap((m) => m.lessons);
  const catalog = modules.flatMap(({ module, lessons: moduleLessons }) =>
    moduleLessons.map((lesson) => ({
      slug: lesson.slug,
      title: lesson.title,
      module: module.title,
    })),
  );
  const nextLesson =
    flat.find((lesson) => lessons[lesson.slug]?.status !== "completed") ??
    flat[0];

  const checklistLabels = t.raw("checklist") as string[];
  const checklist = CHECKLIST.map((item, index) => ({
    ...item,
    label: checklistLabels[index] ?? item.id,
    done: lessons[item.id]?.status === "completed",
  }));
  const extraLabels = t.raw("extraDone") as string[];
  const extraDone = [
    { label: extraLabels[0] ?? "", done: Boolean(profile) },
    { label: extraLabels[1] ?? "", done: completed >= 5 },
    { label: extraLabels[2] ?? "", done: Boolean(savedCode) },
  ];
  const quickLabels = t.raw("quickLinks") as string[];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr] md:items-start">
      <div className="min-w-0 space-y-4">
      <section className="animate-fade-up surface-glow relative overflow-hidden rounded-3xl border border-line p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Badge tone="accent" className="mb-2">
              <Sparkles className="h-3 w-3" /> {t("freeBadge")}
            </Badge>
            <h1 className="text-[24px] font-semibold leading-tight tracking-tight sm:text-[26px]">
              {t("heroLine1")}
              <br />
              {t("heroLine2")}
            </h1>
            <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted">
              {t("heroBody")}
            </p>
          </div>

          <ProgressRing
            value={hydrated ? level.progress : 0}
            size={72}
            stroke={6}
            label={t("levelProgress")}
          >
            <div className="text-center">
              <p className="num text-[15px] font-semibold leading-none">
                {hydrated ? level.level : 1}
              </p>
              <p className="text-[9px] uppercase tracking-widest text-faint">{t("level")}</p>
            </div>
          </ProgressRing>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface/70 px-2.5 py-1.5 text-[12px] text-muted">
            <Flame className="h-3.5 w-3.5 text-accent" />
            {t("streak", { count: hydrated ? streak : 0 })}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface/70 px-2.5 py-1.5 text-[12px] text-muted">
            <Zap className="h-3.5 w-3.5 text-info" />
            {t("xp", { count: xp })}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface/70 px-2.5 py-1.5 text-[12px] text-muted">
            <GraduationCap className="h-3.5 w-3.5 text-up" />
            {totalLessons > 0
              ? t("lessonsCount", { completed, total: totalLessons })
              : t("lessonsSoon")}
          </span>
        </div>

        <div className="mt-4">
          <div className="mb-1.5 flex justify-between text-[10px] text-faint">
            <span>{t("totalProgress")}</span>
            <span className="num">{overall}%</span>
          </div>
          <ProgressBar value={overall} label={t("totalProgress")} />
        </div>
      </section>

      {nextLesson && (
        <Link
          href={`/aprender/${nextLesson.slug}`}
          className="group flex items-center gap-3 rounded-2xl border border-accent/25 bg-accent/10 p-4 transition-colors hover:bg-accent/15"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-on-accent">
            <ArrowRight className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] uppercase tracking-wider text-accent">
              {completed === 0 ? t("startHere") : t("continueWhereLeft")}
            </p>
            <p className="truncate text-[14px] font-medium">{nextLesson.title}</p>
            <p className="text-[12px] text-muted">{t("minutesReading", { minutes: nextLesson.minutes })}</p>
          </div>
        </Link>
      )}
      <ReviewCard catalog={catalog} />
      </div>

      <section className="order-3 min-w-0 rounded-2xl border border-line bg-surface p-4 md:order-none">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-accent" />
            <h2 className="text-sm font-semibold">{t("checklistTitle")}</h2>
          </div>
          <span className="num text-[12px] text-faint">
            {checklist.filter((c) => c.done).length}/{checklist.length + extraDone.length}
          </span>
        </div>

        <ul className="space-y-1.5">
          {checklist.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className="flex items-center gap-2.5 rounded-lg px-1.5 py-2 text-[13px] transition-colors hover:bg-surface-2"
              >
                {item.done ? (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-up/15 text-up">
                    <Check className="h-3 w-3" />
                  </span>
                ) : (
                  <Circle className="h-4 w-4 text-faint" />
                )}
                <span className={cn(item.done ? "text-muted line-through" : "text-fg/90")}>
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
          {extraDone.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-2.5 px-1.5 py-2 text-[13px]"
            >
              {item.done ? (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-up/15 text-up">
                  <Check className="h-3 w-3" />
                </span>
              ) : (
                <Circle className="h-4 w-4 text-faint" />
              )}
              <span className={cn(item.done ? "text-muted line-through" : "text-fg/90")}>
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="order-2 min-w-0 md:order-none md:col-span-2">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-sm font-semibold">{t("modules")}</h2>
          <Link href="/aprender" className="text-[12px] text-muted hover:text-fg">
            {t("viewAll")}
          </Link>
        </div>

        <div className="grid gap-2.5 md:grid-cols-2">
          {modules.map(({ module, lessons: moduleLessons }) => {
            const done = moduleLessons.filter(
              (l) => lessons[l.slug]?.status === "completed",
            ).length;
            const pct = Math.round((done / Math.max(moduleLessons.length, 1)) * 100);
            const next = moduleLessons.find(
              (lesson) => lessons[lesson.slug]?.status !== "completed",
            );
            return (
              <Link
                key={module.id}
                href={`/aprender#${module.id}`}
                className="group flex flex-col rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong hover:bg-surface-2/60"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="module-accent-icon flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: `${module.accent}33`,
                      backgroundColor: `${module.accent}14`,
                      color: module.accent,
                    }}
                  >
                    <ModuleIcon name={module.icon} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-medium">{module.title}</p>
                    <p className="text-[12px] text-muted">
                      {moduleLessons.length === 0
                        ? t("comingSoon")
                        : t("moduleLessons", {
                            done,
                            total: moduleLessons.length,
                          })}
                    </p>
                  </div>
                  {pct === 100 && moduleLessons.length > 0 && (
                    <Badge tone="up">{t("done")}</Badge>
                  )}
                </div>
                {next ? (
                  <p className="mt-2 line-clamp-1 text-[12px] text-muted">
                    {t("nextLesson")}{" "}
                    <span className="text-fg/90">{next.title}</span>
                  </p>
                ) : (
                  moduleLessons.length > 0 && (
                    <p className="mt-2 text-[12px] text-muted">
                      {t("moduleCompleted")}
                    </p>
                  )
                )}
                {moduleLessons.length > 0 && (
                  <div className="mt-auto flex items-center gap-2 pt-3">
                    <ProgressBar
                      value={pct}
                      className="flex-1"
                      label={t("moduleProgress", { title: module.title })}
                    />
                    <span className="num text-[10px] text-faint">{pct}%</span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </section>


      <section className="order-4 grid grid-cols-2 gap-2.5 md:order-none md:col-span-2 md:grid-cols-4">
        {[
          { href: "/radar", icon: Newspaper, tone: "text-info" },
          { href: "/lab", icon: FlaskConical, tone: "text-up" },
          { href: "/test", icon: Sparkles, tone: "text-accent" },
          { href: "/aprender/biblioteca", icon: Library, tone: "text-fg" },
        ].map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-2.5 rounded-2xl border border-line bg-surface p-3.5 text-[12.5px] transition-colors hover:border-line-strong hover:bg-surface-2/60"
          >
            <item.icon className={cn("h-4 w-4 shrink-0", item.tone)} />
            {quickLabels[index]}
          </Link>
        ))}
      </section>
      </div>

    </div>
  );
}
