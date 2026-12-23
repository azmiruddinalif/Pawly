import type { Dictionary } from "./copy";
import { SITE_URL, absoluteUrl } from "./seo";

export function organizationLd(dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Pawly",
    url: SITE_URL,
    logo: absoluteUrl("/icon.svg"),
    description: dict.meta.description,
  };
}

export function websiteLd(dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Pawly",
    url: SITE_URL,
    description: dict.meta.description,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function appLd(dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Pawly",
    operatingSystem: "iOS, Android",
    applicationCategory: "LifestyleApplication",
    description: dict.meta.descriptions.home,
    url: SITE_URL,
    // From the pricing page, so the two never disagree.
    offers: dict.pricing.parents.plans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price.replace(/[^\d.]/g, "") || "0",
      priceCurrency: "BDT",
    })),
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name, item: absoluteUrl(path) },
    ],
  };
}
