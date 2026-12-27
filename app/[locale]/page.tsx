import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Dashboard } from "@/components/dashboard/dashboard";
import { getModulesWithLessons, getLessons } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { localizedAlternates } from "@/lib/seo";
import { routing, type Locale } from "@/i18n/routing";

type Params = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const ogImage = locale === "en" ? "/en/opengraph-image" : "/opengraph-image";
  return {
    alternates: localizedAlternates(locale, "/"),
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
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Home" });
  const modules = getModulesWithLessons(locale as Locale);
  const totalLessons = getLessons(locale as Locale).length;

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: t("jsonLdName"),
    description: t("jsonLdDescription"),
    provider: {
      "@type": "Organization",
      name: "Candlevic",
      url: SITE_URL,
    },
    isAccessibleForFree: true,
    inLanguage: locale,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
    },
  };

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <Dashboard
        totalLessons={totalLessons}
        modules={modules.map(({ module, lessons }) => ({
          module,
          lessons: lessons.map((lesson) => ({
            slug: lesson.meta.slug,
            title: lesson.meta.title,
            summary: lesson.meta.summary,
            minutes: lesson.meta.minutes,
          })),
        }))}
      />
    </div>
  );
}
