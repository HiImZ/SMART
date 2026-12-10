import { siteConfig } from "../../site.config";
import { cities } from "../data/cities";
import { services } from "../data/services";
import type { FAQItem } from "../data/faq";

export function localBusinessSchema() {
  const sameAs = [siteConfig.instagramUrl, siteConfig.yelpUrl, siteConfig.houzzUrl, siteConfig.googleReviewsUrl].filter(
    Boolean,
  );

  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    name: siteConfig.businessName,
    alternateName: siteConfig.shortName,
    description: `${siteConfig.tagline} High-end interior slab stone fabricated and installed across ${siteConfig.serviceRegionLabel}.`,
    url: siteConfig.siteUrl,
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    image: `${siteConfig.siteUrl}/images/og-share.jpg`,
    founder: {
      "@type": "Person",
      name: siteConfig.founderName,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.streetAddress,
      addressLocality: siteConfig.addressLocality,
      addressRegion: siteConfig.addressRegion,
      postalCode: siteConfig.postalCode,
      addressCountry: "US",
    },
    areaServed: cities.map((c) => ({
      "@type": "City",
      name: c.name,
    })),
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.summary,
        url: `${siteConfig.siteUrl}${s.href}`,
      },
    })),
    priceRange: "$$$$",
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function serviceSchema(service: { title: string; description: string; href: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: siteConfig.businessName,
    },
    areaServed: cities.map((c) => c.name),
    url: `${siteConfig.siteUrl}${service.href}`,
  };
}
