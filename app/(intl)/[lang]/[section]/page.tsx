import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogIndex } from "@/components/blog/BlogPages";
import { BLOG_SECTION, buildBlogIndexMetadata } from "@/lib/blog";
import type { Locale } from "@/lib/i18n";

// Only /mk/blog and /sq/blog live here; other sections are pages under [section]/[slug].
export const dynamicParams = false;

const isIntl = (l: string): l is Exclude<Locale, "en"> => l === "mk" || l === "sq";

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  return isIntl(params.lang) ? [{ section: BLOG_SECTION }] : [];
}

type Props = { params: Promise<{ lang: string; section: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, section } = await params;
  return isIntl(lang) && section === BLOG_SECTION ? buildBlogIndexMetadata(lang) : {};
}

export default async function Page({ params }: Props) {
  const { lang, section } = await params;
  if (!isIntl(lang) || section !== BLOG_SECTION) notFound();
  return <BlogIndex locale={lang} />;
}
