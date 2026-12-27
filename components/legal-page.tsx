import type { ReactNode } from "react";

export function LegalPage({
  title,
  updated,
  updatedLabel = "Última actualización",
  children,
}: {
  title: string;
  updated: string;
  updatedLabel?: string;
  children: ReactNode;
}) {
  return (
    <article className="reading-shell">
      <p className="text-[10px] uppercase tracking-[0.16em] text-accent">
        Candlevic
      </p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-1 text-[12px] text-faint">
        {updatedLabel}: {updated}
      </p>
      <div className="prose-cv mt-5">{children}</div>
    </article>
  );
}
