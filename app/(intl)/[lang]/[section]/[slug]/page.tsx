import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { findServiceKey, servicesCopy, serviceKeys } from "@/lib/services";
import { buildServiceMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";

export const dynamicParams = false;

const isIntl = (l: string): l is Exclude<Locale, "en"> => l === "mk" || l === "sq";

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isIntl(params.lang)) return [];
  const copy = servicesCopy[params.lang];
  return serviceKeys.map((k) => ({ section: copy.section, slug: copy.pages[k].slug }));
}

type Props = { params: Promise<{ lang: string; section: string; slug: string }> };

async function resolve(params: Props["params"]) {
  const { lang, section, slug } = await params;
  if (!isIntl(lang) || servicesCopy[lang].section !== section) return null;
  const key = findServiceKey(lang, slug);
  return key ? { lang, key } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  return r ? buildServiceMetadata(r.lang, r.key) : {};
}

export default async function Page({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  return <ServicePage locale={r.lang} serviceKey={r.key} />;
}
