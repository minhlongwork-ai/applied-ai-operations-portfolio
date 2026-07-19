import type { MetadataRoute } from "next";
import { projectSlugs } from "@/content/site-content";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const locales = ["en", "vi"] as const;
  const now = new Date();

  const homePages = locales.map((locale) => ({
    url: new URL(`/${locale}`, siteUrl).toString(),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: locale === "en" ? 1 : 0.9,
    alternates: {
      languages: {
        en: new URL("/en", siteUrl).toString(),
        vi: new URL("/vi", siteUrl).toString(),
      },
    },
  }));

  const projectPages = projectSlugs.flatMap((slug) =>
    locales.map((locale) => ({
      url: new URL(`/${locale}/work/${slug}`, siteUrl).toString(),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          en: new URL(`/en/work/${slug}`, siteUrl).toString(),
          vi: new URL(`/vi/work/${slug}`, siteUrl).toString(),
        },
      },
    })),
  );

  return [...homePages, ...projectPages];
}
