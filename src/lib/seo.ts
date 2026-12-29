import type { Metadata } from "next";
import { site } from "@/config/site";
import type { Product } from "@data/products.schema";
import { pick } from "@/lib/i18n";
import { categoryLabel } from "@/lib/categories";
import { displayTier } from "@/lib/product-utils";

const DEFAULTS = {
  en: {
    title: "Ammedi — Wholesale Havan, Samidha & Puja Products | Ganga Agro",
    description:
      "Manufacturer of hawan samagri, mango-wood samidha, pooja items, incense, sandalwood & biomass briquettes. Wholesale supply from Jodhpur, India since 2002.",
  },
  hi: {
    title: "अम्मेदी — थोक हवन, समिधा व पूजा उत्पाद | गंगा एग्रो",
    description:
      "हवन सामग्री, आम की लकड़ी समिधा, पूजा सामग्री, अगरबत्ती, चंदन व बायोमास ब्रिकेट्स के निर्माता। 2002 से जोधपुर से थोक आपूर्ति।",
  },
};

/** Locale-aware path (en is unprefixed, hi is /hi). */
export function localizedPath(locale: string, path: string): string {
  const clean = path === "/" ? "" : path;
  return locale === "hi" ? `/hi${clean}` : clean || "/";
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  images,
  noindex,
  article,
}: {
  locale: string;
  path: string;
  title?: string;
  description?: string;
  images?: string[];
  noindex?: boolean;
  /** Set on blog posts: switches Open Graph to `article`. */
  article?: { publishedTime: string; modifiedTime?: string };
}): Metadata {
  const d = DEFAULTS[locale === "hi" ? "hi" : "en"];
  const t = title ?? d.title;
  const desc = description ?? d.description;
  const ogImages = (images && images.length ? images : ["/og/default.png"]).map((url) => ({ url }));

  return {
    metadataBase: new URL(site.url),
    title: t,
    description: desc,
    alternates: {
      canonical: localizedPath(locale, path),
      languages: {
        en: localizedPath("en", path),
        hi: localizedPath("hi", path),
        "x-default": localizedPath("en", path),
      },
    },
    openGraph: {
      title: t,
      description: desc,
      url: localizedPath(locale, path),
      siteName: site.name,
      locale: locale === "hi" ? "hi_IN" : "en_IN",
      images: ogImages,
      ...(article ? { type: "article" as const, ...article } : { type: "website" as const }),
    },
    twitter: { card: "summary_large_image", title: t, description: desc, images: ogImages },
    icons: {
      icon: "/icons/icon-192.png",
      apple: "/icons/apple-touch-icon.png",
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    // Lets AdSense verify site ownership without loading any ad script.
    ...(site.ads.client ? { other: { "google-adsense-account": site.ads.client } } : {}),
    ...(site.analytics.searchConsoleId
      ? { verification: { google: site.analytics.searchConsoleId } }
      : {}),
  };
}

// ───────────────────────── JSON-LD builders ─────────────────────────

/** Absolute URL for a locale-aware path. */
export function absoluteUrl(locale: string, path: string): string {
  return new URL(localizedPath(locale, path), site.url).toString();
}

const ORG_ID = `${site.url}/#organization`;

/*
 * No aggregateRating here on purpose: Google disallows self-serving ratings and
 * ratings copied from another site (ours come from IndiaMART).
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.company.legalName,
    alternateName: site.company.brand,
    url: site.url,
    logo: new URL("/icons/icon-512.png", site.url).toString(),
    foundingDate: String(site.company.establishedYear),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.company.city,
      addressRegion: site.company.state,
      addressCountry: "IN",
    },
    areaServed: "IN",
    ...(site.phone
      ? {
          telephone: site.phoneE164,
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: site.phoneE164,
            availableLanguage: ["en", "hi"],
          },
        }
      : {}),
    sameAs: Object.values(site.channels).filter(Boolean),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: ["en-IN", "hi-IN"],
    publisher: { "@id": ORG_ID },
  };
}

export function itemListJsonLd(items: Product[], locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: pick(p.name, locale),
      url: absoluteUrl(locale, `/products/${p.slug}`),
    })),
  };
}

export function productJsonLd(product: Product, locale: string, url: string) {
  const tier = displayTier(product);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pick(product.name, locale),
    description: pick(product.longDescription, locale),
    image: product.images.map((i) => new URL(i, site.url).toString()),
    sku: product.code,
    category: categoryLabel(product.category, locale),
    brand: { "@type": "Brand", name: product.brand },
    manufacturer: { "@type": "Organization", "@id": ORG_ID, name: site.company.legalName },
    additionalProperty: product.specifications.map((s) => ({
      "@type": "PropertyValue",
      name: pick(s.label, locale),
      value: pick(s.value, locale),
    })),
    // An Offer without a price is invalid, so it is left out for those products.
    ...(typeof tier.price === "number"
      ? {
          offers: {
            "@type": "Offer",
            url,
            priceCurrency: "INR",
            price: tier.price,
            availability: `https://schema.org/${tier.inStock ? "InStock" : "OutOfStock"}`,
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@type": "Organization", "@id": ORG_ID, name: site.company.legalName },
          },
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleJsonLd(opts: {
  title: string;
  description: string;
  url: string;
  locale: string;
  datePublished: string;
  dateModified?: string;
}) {
  const org = { "@type": "Organization", "@id": ORG_ID, name: site.company.legalName, url: site.url };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: opts.url,
    inLanguage: opts.locale === "hi" ? "hi-IN" : "en-IN",
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    image: new URL("/og/default.png", site.url).toString(),
    author: org,
    publisher: org,
  };
}
