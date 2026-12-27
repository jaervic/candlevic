"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Disclaimer } from "./disclaimer";

const LINKS = [
  { href: "/sobre", key: "sobre" },
  { href: "/privacidad", key: "privacidad" },
  { href: "/terminos", key: "terminos" },
  { href: "/accesibilidad", key: "accesibilidad" },
  { href: "/fuentes", key: "fuentes" },
] as const;

export function SiteFooter() {
  const t = useTranslations("Footer");
  const tc = useTranslations("Common");
  return (
    <footer className="site-footer mt-10 border-t border-line pt-4">
      <nav
        aria-label={t("legalLabel")}
        className="flex flex-wrap gap-x-4 gap-y-2 text-[10.5px] text-faint"
      >
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="transition-colors hover:text-fg"
          >
            {t(link.key)}
          </Link>
        ))}
        <a
          href="https://github.com/jaervic/candlevic"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-fg"
        >
          {t("github")}
          <span className="sr-only"> {tc("newTab")}</span>
        </a>
        <a
          href="https://github.com/jaervic"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-fg"
        >
          {t("madeBy")}
          <span className="sr-only"> {tc("newTab")}</span>
        </a>
      </nav>
      <Disclaimer className="mt-2" />
    </footer>
  );
}
