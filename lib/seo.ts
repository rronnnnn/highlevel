import type { Metadata } from "next";
import { dictionaries, localePath, SITE_URL, type Locale } from "@/lib/i18n";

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
    sameAs: ["https://instagram.com/highlevel.mk", "https://work.highlevel.mk"],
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
