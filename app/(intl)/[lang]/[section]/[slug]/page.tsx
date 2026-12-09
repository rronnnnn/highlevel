import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { BlogArticle } from "@/components/blog/BlogPages";
import { findServiceKey, servicesCopy, serviceKeys } from "@/lib/services";
import { buildServiceMetadata } from "@/lib/seo";
import { articleKeys, BLOG_SECTION, blogCopy, buildArticleMetadata, findArticleKey } from "@/lib/blog";
import type { Locale } from "@/lib/i18n";

export const dynamicParams = false;

const isIntl = (l: string): l is Exclude<Locale, "en"> => l === "mk" || l === "sq";

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isIntl(params.lang)) return [];
  const copy = servicesCopy[params.lang];
  return [
    ...serviceKeys.map((k) => ({ section: copy.section, slug: copy.pages[k].slug })),
    ...articleKeys.map((k) => ({ section: BLOG_SECTION, slug: blogCopy[params.lang as "mk" | "sq"].articles[k].slug })),
  ];
}

type Props = { params: Promise<{ lang: string; section: string; slug: string }> };

async function resolve(params: Props["params"]) {
  const { lang, section, slug } = await params;
  if (!isIntl(lang)) return null;
  if (section === BLOG_SECTION) {
    const article = findArticleKey(lang, slug);
    return article ? ({ kind: "blog", lang, article } as const) : null;
  }
  if (servicesCopy[lang].section !== section) return null;
  const key = findServiceKey(lang, slug);
  return key ? ({ kind: "service", lang, key } as const) : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  return r.kind === "blog" ? buildArticleMetadata(r.lang, r.article) : buildServiceMetadata(r.lang, r.key);
}

export default async function Page({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  return r.kind === "blog" ? <BlogArticle locale={r.lang} k={r.article} /> : <ServicePage locale={r.lang} serviceKey={r.key} />;
}
