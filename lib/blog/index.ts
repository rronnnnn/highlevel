import type { Metadata } from "next";
import { dictionaries, localePath, locales, SITE_URL, type Locale } from "@/lib/i18n";
import { serviceUrl } from "@/lib/services";
import { articleKeys, type ArticleKey, type ArticleMeta, type BlogCopy } from "./types";
import en from "./en";
import mk from "./mk";
import sq from "./sq";

export * from "./types";

export const blogCopy: Record<Locale, BlogCopy> = { en, mk, sq };

/** Newest first. Shared by every language. */
export const articleMeta: Record<ArticleKey, ArticleMeta> = {
  "website-cost": { published: "2026-12-09", minutes: 4, cover: "/services/shots/vents-1.webp", service: "websites" },
  "create-website": { published: "2026-12-09", minutes: 4, cover: "/services/shots/yourbrand-1.webp", service: "websites" },
  "wordpress-vs-custom": { published: "2026-12-09", minutes: 4, cover: "/services/shots/halde-1.webp", service: "apps" },
};

export const BLOG_SECTION = "blog";

const base = (locale: Locale) => (locale === "en" ? "" : localePath[locale]);

export const blogIndexPath = (locale: Locale) => `${base(locale)}/${BLOG_SECTION}`;
export const articlePath = (locale: Locale, key: ArticleKey) =>
  `${blogIndexPath(locale)}/${blogCopy[locale].articles[key].slug}`;
export const articleUrl = (locale: Locale, key: ArticleKey) => `${SITE_URL}${articlePath(locale, key)}`;

export function findArticleKey(locale: Locale, slug: string): ArticleKey | undefined {
  return articleKeys.find((k) => blogCopy[locale].articles[k].slug === slug);
}

const og = (locale: Locale, url: string, title: string, description: string, image: string) => ({
  openGraph: {
    type: "article" as const,
    url,
    siteName: "High Level",
    title,
    description,
    locale: dictionaries[locale].seo.ogLocale,
    images: [{ url: image, width: 1280, height: 800, alt: title }],
  },
  twitter: { card: "summary_large_image" as const, title, description, images: [image] },
});

export function buildBlogIndexMetadata(locale: Locale): Metadata {
  const copy = blogCopy[locale];
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, blogIndexPath(l)]));
  languages["x-default"] = blogIndexPath("en");
  return {
    title: copy.indexMetaTitle,
    description: copy.indexDescription,
    alternates: { canonical: blogIndexPath(locale), languages },
    ...og(locale, `${SITE_URL}${blogIndexPath(locale)}`, `${copy.indexMetaTitle} — High Level`, copy.indexDescription, "/opengraph-image"),
  };
}

export function buildArticleMetadata(locale: Locale, key: ArticleKey): Metadata {
  const a = blogCopy[locale].articles[key];
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, articlePath(l, key)]));
  languages["x-default"] = articlePath("en", key);
  return {
    title: a.metaTitle,
    description: a.description,
    alternates: { canonical: articlePath(locale, key), languages },
    ...og(locale, articleUrl(locale, key), a.title, a.description, articleMeta[key].cover),
  };
}

export function buildArticleJsonLd(locale: Locale, key: ArticleKey) {
  const copy = blogCopy[locale];
  const a = copy.articles[key];
  const meta = articleMeta[key];
  const home = locale === "en" ? SITE_URL : `${SITE_URL}${localePath[locale]}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: a.title,
      description: a.description,
      url: articleUrl(locale, key),
      mainEntityOfPage: articleUrl(locale, key),
      inLanguage: locale,
      datePublished: meta.published,
      dateModified: meta.published,
      image: `${SITE_URL}${meta.cover}`,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      about: serviceUrl(locale, meta.service),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "High Level", item: home },
        { "@type": "ListItem", position: 2, name: copy.indexTitle, item: `${SITE_URL}${blogIndexPath(locale)}` },
        { "@type": "ListItem", position: 3, name: a.title, item: articleUrl(locale, key) },
      ],
    },
  ];
}
