export const locales = ["en", "mk", "sq"] as const;
export type Locale = (typeof locales)[number];

type Service = {
  number: string;
  title: string;
  short: string;
  description: string;
  tags: string[];
};
type Step = { number: string; title: string; description: string };
type Policy = { title: string; paragraphs: string[] };
export type PolicyKey = "privacy" | "terms" | "cookies";

export type Dict = {
  locale: Locale;
  seo: { title: string; ogTitle: string; description: string; ogLocale: string };
  hero: { headline: string; subline: string; intro: string; scrollCue: string };
  stats: { value: number; suffix: string; label: string }[];
  servicesHeading: string;
  services: Service[];
  approachHeading: string;
  approach: Step[];
  work: { heading: string; cta: string; href: string };
  contact: {
    heading: string;
    successMessage: string;
    labels: { name: string; email: string; message: string };
    errors: { nameRequired: string; emailRequired: string; emailInvalid: string; messageRequired: string };
    sendError: string;
    sending: string;
    send: string;
  };
  footer: {
    logo: string;
    blurb: string;
    navigateLabel: string;
    contactLabel: string;
    languageLabel: string;
    closeLabel: string;
    links: { label: string; href: string }[];
    contactLines: string[];
    copyright: string;
    legalLinks: { label: string; key: PolicyKey }[];
  };
  legalPolicies: Record<PolicyKey, Policy>;
};
