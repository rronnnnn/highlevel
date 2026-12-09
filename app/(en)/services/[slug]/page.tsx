import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { findServiceKey, servicesCopy, serviceKeys } from "@/lib/services";
import { buildServiceMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceKeys.map((k) => ({ slug: servicesCopy.en.pages[k].slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = findServiceKey("en", (await params).slug);
  return key ? buildServiceMetadata("en", key) : {};
}

export default async function Page({ params }: Props) {
  const key = findServiceKey("en", (await params).slug);
  if (!key) notFound();
  return <ServicePage locale="en" serviceKey={key} />;
}
