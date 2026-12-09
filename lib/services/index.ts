import type { Locale } from "@/lib/i18n/types";
import { localePath, SITE_URL } from "@/lib/i18n";
import { serviceKeys, type ServiceKey, type ServicesCopy } from "./types";
import en from "./en";
import mk from "./mk";
import sq from "./sq";

export * from "./types";

export const servicesCopy: Record<Locale, ServicesCopy> = { en, mk, sq };

/** e.g. /services/website-design, /mk/uslugi/izrabotka-na-veb-strani */
export function servicePath(locale: Locale, key: ServiceKey): string {
  const copy = servicesCopy[locale];
  const base = locale === "en" ? "" : localePath[locale];
  return `${base}/${copy.section}/${copy.pages[key].slug}`;
}

export function serviceUrl(locale: Locale, key: ServiceKey): string {
  return `${SITE_URL}${servicePath(locale, key)}`;
}

export function findServiceKey(locale: Locale, slug: string): ServiceKey | undefined {
  const pages = servicesCopy[locale].pages;
  return serviceKeys.find((k) => pages[k].slug === slug);
}
