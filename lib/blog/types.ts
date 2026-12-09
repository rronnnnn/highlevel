import type { ServiceKey } from "@/lib/services/types";

/** Same three articles exist in every language; the key links the translations. */
export const articleKeys = ["website-cost", "create-website", "wordpress-vs-custom"] as const;
export type ArticleKey = (typeof articleKeys)[number];

export type Block =
  | { h2: string }
  | { p: string }
  | { list: string[] }
  | { figure: { src: string; caption: string } }
  | { callout: string };

export type Article = {
  slug: string;
  title: string;
  /** <title>; the site template appends "— High Level" */
  metaTitle: string;
  description: string;
  blocks: Block[];
};

/** Shared across languages: dates, cover image, the service page the article points to. */
export type ArticleMeta = {
  published: string;
  minutes: number;
  cover: string;
  service: ServiceKey;
};

export type BlogCopy = {
  indexTitle: string;
  indexMetaTitle: string;
  indexDescription: string;
  heading: string;
  intro: string;
  minRead: string;
  readArticle: string;
  allArticles: string;
  relatedService: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  articles: Record<ArticleKey, Article>;
};
