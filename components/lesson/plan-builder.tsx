"use client";

import { useEffect, useState } from "react";
import { ClipboardCopy, Download } from "lucide-react";
import { useTranslations } from "next-intl";

type Plan = {
  horizonte: string;
  activos: string;
  riesgo: string;
  maxOps: string;
  entrada: string;
  stop: string;
  objetivo: string;
  reglaExtra: string;
};



const KEY = "candlevic:plan:v1";

function toMarkdown(
  plan: Plan,
  t: ReturnType<typeof useTranslations<"Plan">>,
) {
  return `# ${t("mdTitle")}

- **${t("mdHorizonte")}:** ${plan.horizonte}
- **${t("mdActivos")}:** ${plan.activos}
- **${t("mdRiesgo")}:** ${plan.riesgo}%
- **${t("mdMaxOps")}:** ${plan.maxOps} ${t("mdDia")}
- **${t("mdEntrada")}:** ${plan.entrada}
- **${t("mdStop")}:** ${plan.stop}
- **${t("mdObjetivo")}:** ${plan.objetivo}
- **${t("mdRegla")}:** ${plan.reglaExtra}

## ${t("mdChecklist")}
- [ ] ${t("mdCheck1")}
- [ ] ${t("mdCheck2", { riesgo: plan.riesgo })}
- [ ] ${t("mdCheck3")}
- [ ] ${t("mdCheck4")}

> ${t("mdGolden")}
`;
}

export function PlanBuilder() {
  const t = useTranslations("Plan");
  const defaults: Plan = {
    horizonte: t("optWeeks"),
    activos: t("defaultAssets"),
    riesgo: "1",
    maxOps: "2",
    entrada: t("defaultEntry"),
    stop: t("defaultStop"),
    objetivo: t("defaultTarget"),
    reglaExtra: t("defaultExtra"),
  };
  const [plan, setPlan] = useState<Plan>(defaults);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setPlan({ ...defaults, ...(JSON.parse(raw) as Plan) });
    } catch {
      /* almacenamiento no disponible */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function update<K extends keyof Plan>(key: K, value: Plan[K]) {
    setPlan((current) => {
      const next = { ...current, [key]: value };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
    setSaved(true);
  }

  function copy() {
    navigator.clipboard
      .writeText(toMarkdown(plan, t))
      .then(() => setSaved(true))
      .catch(() => setSaved(false));
  }

  function download() {
    const blob = new Blob([toMarkdown(plan, t)], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = t("fileName");
    a.click();
    URL.revokeObjectURL(url);
  }

  const fields: {
    key: keyof Plan;
    label: string;
    type?: string;
    options?: string[];
  }[] = [
    {
      key: "horizonte",
      label: t("horizon"),
      options: [t("optIntraday"), t("optDays"), t("optWeeks"), t("optMonths")],
    },
    { key: "activos", label: t("assets") },
    { key: "riesgo", label: t("riskPerTrade"), type: "number" },
    { key: "maxOps", label: t("maxOps"), type: "number" },
    { key: "entrada", label: t("entryRule") },
    { key: "stop", label: t("stop") },
    { key: "objetivo", label: t("target") },
    { key: "reglaExtra", label: t("extraRule") },
  ];

  return (
    <div className="my-6 rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-semibold">{t("title")}</p>
        <span className="text-[10px] text-faint">
          {saved ? t("saved") : t("autoSaved")}
        </span>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.key} className="block">
            <span className="mb-1 block text-[10px] uppercase tracking-wider text-faint">
              {field.label}
            </span>
            {field.options ? (
              <select
                value={plan[field.key]}
                onChange={(event) => update(field.key, event.target.value)}
                className="h-9 w-full rounded-lg border border-line bg-surface-2 px-2 text-[12px] text-fg outline-none focus:border-accent/40"
              >
                {field.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type ?? "text"}
                inputMode={field.type === "number" ? "decimal" : undefined}
                value={plan[field.key]}
                onChange={(event) => update(field.key, event.target.value)}
                className="h-9 w-full rounded-lg border border-line bg-surface-2 px-2 text-[12px] text-fg outline-none focus:border-accent/40"
              />
            )}
          </label>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-accent/20 bg-accent/5 p-3 text-[12px] leading-relaxed text-fg/90">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-accent">
          {t("summary")}
        </p>
        <p className="mt-1">
          {t("summaryText", {
            horizonte: plan.horizonte.toLowerCase(),
            activos: plan.activos,
            riesgo: plan.riesgo,
            maxOps: plan.maxOps,
            entrada: plan.entrada.toLowerCase(),
            stop: plan.stop.toLowerCase(),
            objetivo: plan.objetivo,
            reglaExtra: plan.reglaExtra,
          })}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-2.5 text-[12px] text-muted transition-colors hover:text-fg"
        >
          <ClipboardCopy className="h-3.5 w-3.5" /> {t("copy")}
        </button>
        <button
          type="button"
          onClick={download}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-2.5 text-[12px] text-muted transition-colors hover:text-fg"
        >
          <Download className="h-3.5 w-3.5" /> {t("download")}
        </button>
      </div>
    </div>
  );
}
