import type { Metadata } from "next";
import { dictionaries, localePath, locales, SITE_URL, type Locale } from "@/lib/i18n";
import { servicePath, servicesCopy, serviceUrl, type ServiceKey } from "@/lib/services";

export function buildMetadata(locale: Locale): Metadata {
  const d = dictionaries[locale].seo;
  const url = `${SITE_URL}${locale === "en" ? "" : localePath[locale]}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: d.title, template: "%s — High Level" },
    description: d.description,
    applicationName: "High Level",
    alternates: {
      canonical: localePath[locale],
      languages: {
        en: localePath.en,
        mk: localePath.mk,
        sq: localePath.sq,
        "x-default": localePath.en,
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "High Level",
      title: d.ogTitle,
      description: d.description,
      locale: d.ogLocale,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "High Level" }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.ogTitle,
      description: d.description,
      images: ["/opengraph-image"],
    },
    robots: { index: true, follow: true },
  };
}

export function buildJsonLd(locale: Locale) {
  const dict = dictionaries[locale];
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: "High Level",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/opengraph-image`,
    description: dict.seo.description,
    email: "mkhighlevel@gmail.com",
    telephone: "+389 77 703 222",
    address: { "@type": "PostalAddress", addressLocality: "Skopje", addressCountry: "MK" },
    areaServed: [
      { "@type": "Place", name: "Europe" },
      { "@type": "Place", name: "Balkans" },
    ],
    knowsLanguage: ["en", "mk", "sq"],
    sameAs: ["https://instagram.com/highlevel.mk", "https://x.com/highlevelmk", "https://work.highlevel.mk"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: dict.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.description },
      })),
    },
  };
}

export function buildServiceMetadata(locale: Locale, key: ServiceKey): Metadata {
  const page = servicesCopy[locale].pages[key];
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, servicePath(l, key)]),
  );
  languages["x-default"] = servicePath("en", key);
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: servicePath(locale, key), languages },
    openGraph: {
      type: "website",
      url: serviceUrl(locale, key),
      siteName: "High Level",
      title: `${page.metaTitle} — High Level`,
      description: page.metaDescription,
      locale: dictionaries[locale].seo.ogLocale,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "High Level" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.metaTitle} — High Level`,
      description: page.metaDescription,
      images: ["/opengraph-image"],
    },
  };
}

export function buildServiceJsonLd(locale: Locale, key: ServiceKey) {
  const copy = servicesCopy[locale];
  const page = copy.pages[key];
  const homeUrl = locale === "en" ? SITE_URL : `${SITE_URL}${localePath[locale]}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.h1,
      description: page.metaDescription,
      url: serviceUrl(locale, key),
      inLanguage: locale,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "Place", name: "Europe" },
        { "@type": "Place", name: "Balkans" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: copy.labels.home, item: homeUrl },
        { "@type": "ListItem", position: 2, name: page.name, item: serviceUrl(locale, key) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}
