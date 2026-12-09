import type { Locale } from "@/lib/i18n/types";

export const serviceKeys = [
  "websites",
  "apps",
  "ecommerce",
  "automation",
  "crm",
  "social",
  "branding",
] as const;
export type ServiceKey = (typeof serviceKeys)[number];

export type ServicePage = {
  slug: string;
  /** short name, used in links and breadcrumbs */
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
};

export type ServicesCopy = {
  locale: Locale;
  /** URL segment for the services folder, e.g. "services", "uslugi" */
  section: string;
  labels: {
    home: string;
    services: string;
    deliverables: string;
    process: string;
    faq: string;
    portfolioHeading: string;
    portfolioText: string;
    portfolioCta: string;
    otherServices: string;
    startProject: string;
    eyebrow: string;
  };
  process: { title: string; text: string }[];
  pages: Record<ServiceKey, ServicePage>;
};
