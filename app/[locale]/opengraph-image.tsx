import { ImageResponse } from "next/og";
import { getLessons } from "@/lib/content";

export const alt = "Candlevic — Learn trading by reading candlesticks";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COPY = {
  es: {
    title: "Aprende trading viendo velas",
    subtitle:
      "Lecciones cortas, gráficos interactivos y práctica guiada. Gratis y sin registro.",
    lessons: (count: number) => `${count} lecciones`,
    lab: "Laboratorio",
    demo: "Trading demo",
    locale: "es_ES",
  },
  en: {
    title: "Learn trading by reading candlesticks",
    subtitle:
      "Short lessons, interactive charts and guided practice. Free and no sign-up.",
    lessons: (count: number) => `${count} lessons`,
    lab: "Lab",
    demo: "Demo trading",
    locale: "en_US",
  },
} as const;

export default async function Image({
  params,
}: {
  params?: Promise<{ locale?: string }>;
} = {}) {
  const resolved = params ? await params : undefined;
  const locale = resolved?.locale === "en" ? "en" : "es";
  const copy = COPY[locale];
  const lessonCount = getLessons(locale).length;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0f14",
          color: "#dce4ef",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            fontSize: 32,
            letterSpacing: "-1px",
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              background: "#f0b429",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#1b1405",
              fontSize: 38,
              fontWeight: 700,
            }}
          >
            C
          </div>
          candlevic
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-2.5px",
              maxWidth: 940,
            }}
          >
            {copy.title}
          </div>
          <div
            style={{
              fontSize: 31,
              color: "#9aa7b8",
              maxWidth: 880,
              lineHeight: 1.35,
            }}
          >
            {copy.subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            fontSize: 23,
            color: "#f0b429",
          }}
        >
          <span>{copy.lessons(lessonCount)}</span>
          <span>·</span>
          <span>{copy.lab}</span>
          <span>·</span>
          <span>{copy.demo}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
