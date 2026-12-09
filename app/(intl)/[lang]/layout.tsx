import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";

const LOCALES = ["mk", "sq"] as const satisfies readonly Locale[];
type IntlLocale = (typeof LOCALES)[number];

const isIntl = (l: string): l is IntlLocale => (LOCALES as readonly string[]).includes(l);

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return isIntl(lang) ? buildMetadata(lang) : {};
}

export default async function IntlLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isIntl(lang)) notFound();
  return <SiteShell locale={lang}>{children}</SiteShell>;
}
