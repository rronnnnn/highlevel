import type { MetadataRoute } from "next";
import { localePath, locales, SITE_URL } from "@/lib/i18n";

const abs = (p: string) => (p === "/" ? SITE_URL : `${SITE_URL}${p}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, abs(localePath[l])]));
  return locales.map((l) => ({
    url: abs(localePath[l]),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: l === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
