import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(value: number, digits = 2, locale = "es") {
  return new Intl.NumberFormat(locale === "en" ? "en-US" : "es-ES", {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  }).format(value);
}

export function formatPrice(value: number, locale = "es") {
  if (value >= 1000) return formatNumber(value, 0, locale);
  if (value >= 10) return formatNumber(value, 2, locale);
  return formatNumber(value, 4, locale);
}

export function formatPercent(value: number, digits = 2, locale = "es") {
  const sign = value > 0 ? "+" : "";
  return `${sign}${formatNumber(value, digits, locale)}%`;
}

export function formatDate(iso: string | number | Date, locale = "es") {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function relativeTime(iso: string | number | Date, locale = "es") {
  const date = new Date(iso).getTime();
  const diff = Date.now() - date;
  const minutes = Math.round(diff / 60000);
  if (locale === "en") {
    if (minutes < 1) return "now";
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours} h ago`;
    const days = Math.round(hours / 24);
    if (days < 30) return `${days} d ago`;
    return formatDate(iso, locale);
  }
  if (minutes < 1) return "ahora";
  if (minutes < 60) return `hace ${minutes} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `hace ${hours} h`;
  const days = Math.round(hours / 24);
  if (days < 30) return `hace ${days} d`;
  return formatDate(iso, locale);
}

export function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
