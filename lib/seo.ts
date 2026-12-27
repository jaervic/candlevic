import type { Locale } from "@/i18n/routing";

export function localizedPath(locale: Locale, path: string) {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  if (locale === "es") return clean || "/";
  return `/en${clean}`;
}

export function localizedAlternates(locale: Locale, path: string) {
  const es = localizedPath("es", path);
  const en = localizedPath("en", path);
  return {
    canonical: locale === "en" ? en : es,
    languages: {
      es,
      en,
      "x-default": es,
    },
  };
}
