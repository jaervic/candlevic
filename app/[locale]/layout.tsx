import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../globals.css";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { Header } from "@/components/layout/header";
import { BottomNav } from "@/components/layout/bottom-nav";
import { AmbientBackground } from "@/components/layout/ambient-background";
import { SiteFooter } from "@/components/site-footer";
import { OfflineBanner } from "@/components/pwa/offline-banner";
import { Analytics } from "@/components/analytics";
import { WebVitals } from "@/components/analytics/web-vitals";
import { RouteAnnouncer } from "@/components/layout/route-announcer";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Onboarding } from "@/components/onboarding";
import { ProgressSync } from "@/components/progress/progress-sync";
import { PwaRegister } from "@/components/pwa-register";
import { SITE_URL } from "@/lib/site";
import { routing } from "@/i18n/routing";

const inter = localFont({
  src: "../fonts/InterVariable.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
  preload: true,
});

type LocaleParams = { locale: string };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const ogImage =
    locale === "en" ? "/en/opengraph-image" : "/opengraph-image";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      template: "%s · Candlevic",
    },
    description: t("description"),
    applicationName: "Candlevic",
    keywords: t("keywords").split(", "),
    openGraph: {
      title: t("ogTitle"),
      description: t("ogDescription"),
      type: "website",
      locale: t("ogLocale"),
      siteName: "Candlevic",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: t("ogImageAlt"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("ogTitle"),
      description: t("ogDescription"),
      images: [ogImage],
    },
    manifest: locale === "en" ? "/manifest-en.webmanifest" : "/manifest.webmanifest",
  };
}

export const viewport: Viewport = {
  themeColor: "#0b0f14",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const THEME_INIT = `(function(){try{
var raw=localStorage.getItem("candlevic:prefs:v1");
var s=raw?JSON.parse(raw).state:null;
var mode=(s&&s.theme)||"system";
var dark=window.matchMedia("(prefers-color-scheme: dark)").matches;
var t=mode==="system"?(dark?"noche":"papel"):mode;
var r=document.documentElement;
r.setAttribute("data-theme",t);
var ambient=(s&&s.ambient)||"auto";
var desktop=window.matchMedia("(min-width: 768px)").matches;
var ambientOn=ambient==="on"||(ambient==="auto"&&desktop);
r.setAttribute("data-ambient",ambientOn?"on":"off");
var motion=(s&&s.motion)||"system";
var reduced=motion==="reduced"||window.matchMedia("(prefers-reduced-motion: reduce)").matches;
r.setAttribute("data-reduced-motion",reduced?"true":"false");
if(s){
if(typeof s.readingSize==="number")r.style.setProperty("--cv-reading-size",s.readingSize+"px");
if(typeof s.readingLeading==="number")r.style.setProperty("--cv-reading-leading",String(s.readingLeading));
if(typeof s.readingWidth==="number")r.style.setProperty("--cv-reading-width",s.readingWidth+"ch");
}
var meta=document.querySelector('meta[name="theme-color"]');
if(meta)meta.setAttribute("content",t==="papel"?"#f7f5f0":t==="sepia"?"#f3ead8":t==="grafito"?"#15181c":"#0b0f14");
}catch(e){}})();`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<LocaleParams>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "Common" });

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <AmbientBackground />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider>
            <a
              href="#contenido"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-on-accent"
            >
              {t("skipToContent")}
            </a>
            <Header />
            <OfflineBanner />
            <main
              id="contenido"
              tabIndex={-1}
              className="app-main mx-auto w-full max-w-5xl scroll-mt-20 px-4 pb-28 pt-5 md:pb-16"
            >
              {children}
              <SiteFooter />
            </main>
            <RouteAnnouncer />
            <BottomNav />
            <Onboarding />
            <ProgressSync />
            <PwaRegister />
            <Analytics />
            <WebVitals />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
