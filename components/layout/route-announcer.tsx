"use client";

import { useEffect, useState } from "react";
import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

/**
 * Anuncia los cambios de ruta a lectores de pantalla. Next.js no mueve el foco
 * ni anuncia la nueva página en navegaciones de cliente.
 */
export function RouteAnnouncer() {
  const pathname = usePathname();
  const t = useTranslations("RouteAnnouncer");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const title = document.title.split(" · ")[0] || document.title;
      setMessage(t("pageLoaded", { title }));
    }, 150);
    return () => window.clearTimeout(timer);
  }, [pathname, t]);

  return (
    <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {message}
    </p>
  );
}
