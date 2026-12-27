"use client";

import { useLocale, useTranslations } from "next-intl";

import type { Candle } from "@/lib/indicators";
import { formatNumber, formatPrice } from "@/lib/utils";

function formatTime(time: number, interval?: string, locale = "es") {
  const date = new Date(time * 1000);
  const intraday = interval ? /[mh]/.test(interval) : false;
  return new Intl.DateTimeFormat(
    locale === "en" ? "en-US" : "es-ES",
    intraday
      ? {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        }
      : { day: "2-digit", month: "short", year: "2-digit" },
  ).format(date);
}

export function ChartDataTable({
  candles,
  interval,
  rows = 20,
}: {
  candles: Candle[];
  interval?: string;
  rows?: number;
}) {
  const t = useTranslations("Tools");
  const locale = useLocale();
  const slice = candles.slice(-rows);

  return (
    <div
      className="overflow-x-auto border-t border-line/70 bg-surface"
      tabIndex={0}
      role="region"
      aria-label={t("chartDataLabel")}
    >
      <table className="w-full text-left text-[10px]">
        <caption className="sr-only">
          {t("chartTableCaption", { count: slice.length })}
        </caption>
        <thead>
          <tr className="text-faint">
            <th
              scope="col"
              className="sticky left-0 z-10 bg-surface px-2 py-1.5 font-medium"
            >
              {t("chartDate")}
            </th>
            <th scope="col" className="px-2 py-1.5 text-right font-medium">
              {t("chartOpen")}
            </th>
            <th scope="col" className="px-2 py-1.5 text-right font-medium">
              {t("chartHigh")}
            </th>
            <th scope="col" className="px-2 py-1.5 text-right font-medium">
              {t("chartLow")}
            </th>
            <th scope="col" className="px-2 py-1.5 text-right font-medium">
              {t("chartClose")}
            </th>
            <th scope="col" className="px-2 py-1.5 text-right font-medium">
              {t("chartVolume")}
            </th>
          </tr>
        </thead>
        <tbody>
          {slice.map((candle) => (
            <tr key={candle.time} className="border-t border-line/50">
              <td className="num sticky left-0 z-10 bg-surface px-2 py-1 text-muted">
                {formatTime(candle.time, interval, locale)}
              </td>
              <td className="num px-2 py-1 text-right text-fg/90">
                {formatPrice(candle.open, locale)}
              </td>
              <td className="num px-2 py-1 text-right text-fg/90">
                {formatPrice(candle.high, locale)}
              </td>
              <td className="num px-2 py-1 text-right text-fg/90">
                {formatPrice(candle.low, locale)}
              </td>
              <td className="num px-2 py-1 text-right text-fg/90">
                {formatPrice(candle.close, locale)}
              </td>
              <td className="num px-2 py-1 text-right text-faint">
                {formatNumber(candle.volume, 0, locale)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
