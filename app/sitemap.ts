import type { MetadataRoute } from "next";
import { localePath, locales, SITE_URL } from "@/lib/i18n";
import { serviceKeys, serviceUrl } from "@/lib/services";
import { articleKeys, articleMeta, articleUrl, blogIndexPath } from "@/lib/blog";

const abs = (p: string) => (p === "/" ? SITE_URL : `${SITE_URL}${p}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const homeLanguages = Object.fromEntries(locales.map((l) => [l, abs(localePath[l])]));
  const homes = locales.map((l) => ({
    url: abs(localePath[l]),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: l === "en" ? 1 : 0.9,
    alternates: { languages: homeLanguages },
  }));
  const services = serviceKeys.flatMap((k) => {
    const languages = Object.fromEntries(locales.map((l) => [l, serviceUrl(l, k)]));
    return locales.map((l) => ({
      url: serviceUrl(l, k),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages },
    }));
  });
  const blogLanguages = Object.fromEntries(locales.map((l) => [l, abs(blogIndexPath(l))]));
  const blogIndexes = locales.map((l) => ({
    url: abs(blogIndexPath(l)),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
    alternates: { languages: blogLanguages },
  }));
  const articles = articleKeys.flatMap((k) => {
    const languages = Object.fromEntries(locales.map((l) => [l, articleUrl(l, k)]));
    return locales.map((l) => ({
      url: articleUrl(l, k),
      lastModified: new Date(articleMeta[k].published),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: { languages },
    }));
  });
  return [...homes, ...services, ...blogIndexes, ...articles];
}
