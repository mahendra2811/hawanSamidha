import { site } from "@/config/site";

/**
 * GA4 + Google Ads events. Everything is a no-op unless an id is configured.
 * Never pass names, phone numbers, emails or free text here (Google forbids PII).
 */
type Params = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const enabled = Boolean(site.analytics.gaId || site.analytics.googleAdsId);

// gtag.js only understands the `arguments` object, not a plain array.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function gtag(..._args: unknown[]) {
  if (!enabled || typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function track(name: string, params: Params = {}) {
  gtag("event", name, params);
}

type Item = { code: string; slug: string; name: { en: string }; price?: number; qty?: number };

/** GA4 ecommerce item. English names keep one row per product across locales. */
export function toGaItem(l: Item) {
  return {
    item_id: l.code,
    item_name: l.name.en,
    ...(typeof l.price === "number" ? { price: l.price } : {}),
    quantity: l.qty ?? 1,
  };
}

export function trackItems(name: string, lines: Item[]) {
  track(name, {
    currency: "INR",
    value: lines.reduce((sum, l) => sum + (l.price ?? 0) * (l.qty ?? 1), 0),
    items: lines.map(toGaItem),
  });
}

/** A successfully submitted enquiry: GA4 `generate_lead` + Google Ads conversion. */
export function trackLead(method: "checkout_form" | "contact_popup") {
  track("generate_lead", { method });
  const { googleAdsId, googleAdsLeadLabel } = site.analytics;
  if (googleAdsId && googleAdsLeadLabel) {
    gtag("event", "conversion", { send_to: `${googleAdsId}/${googleAdsLeadLabel}` });
  }
}

/** Groups URLs into page types so reports can compare templates. */
export function describePath(pathname: string) {
  const isHindi = pathname === "/hi" || pathname.startsWith("/hi/");
  const parts = (isHindi ? pathname.slice(3) : pathname).split("/").filter(Boolean);
  const [a, b, c] = parts;
  let page_type = a ?? "home";
  let content_id = "";
  if (a === "products" && b === "category") [page_type, content_id] = ["category", c ?? ""];
  else if (a === "products") [page_type, content_id] = b ? ["product", b] : ["catalogue", ""];
  else if (a === "blog") [page_type, content_id] = b ? ["article", b] : ["blog_index", ""];
  else if (a === "p") [page_type, content_id] = ["qr", b ?? ""];
  return { page_type, content_id: content_id || "(none)", page_language: isHindi ? "hi" : "en" };
}
