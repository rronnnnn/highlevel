import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog/BlogPages";
import { articleKeys, blogCopy, buildArticleMetadata, findArticleKey } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return articleKeys.map((k) => ({ slug: blogCopy.en.articles[k].slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const k = findArticleKey("en", (await params).slug);
  return k ? buildArticleMetadata("en", k) : {};
}

export default async function Page({ params }: Props) {
  const k = findArticleKey("en", (await params).slug);
  if (!k) notFound();
  return <BlogArticle locale="en" k={k} />;
}
