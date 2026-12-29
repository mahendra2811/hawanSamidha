"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { GoogleAnalytics } from "@next/third-parties/google";
import { site } from "@/config/site";
import { describePath, gtag, track } from "@/lib/analytics";

// Web vitals describe the page that was loaded, not wherever the user is now.
const landing = typeof window === "undefined" ? "" : window.location.pathname;

function reportVital(metric: { name: string; value: number; rating?: string; id: string }) {
  if (!["LCP", "INP", "CLS", "FCP", "TTFB"].includes(metric.name)) return;
  track("web_vitals", {
    metric_name: metric.name,
    // GA4 metrics are integers; CLS is a small fraction, so scale it by 1000.
    metric_value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
    metric_rating: metric.rating,
    page_location: window.location.origin + landing,
    ...describePath(landing),
  });
}

/** Sends visible time + deepest scroll for each page, including SPA navigations. */
function usePageInsights(pathname: string) {
  useEffect(() => {
    const context = {
      page_location: window.location.origin + pathname,
      ...describePath(pathname),
    };
    let title = document.title;
    let visibleSince = document.visibilityState === "visible" ? performance.now() : null;
    let engagedMs = 0;
    let maxScroll = 0;

    // The <title> can land just after navigation commits.
    const titleTimer = window.setTimeout(() => (title = document.title), 500);

    const onScroll = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      if (range <= 0) return;
      maxScroll = Math.max(maxScroll, Math.min(100, Math.round((window.scrollY / range) * 100)));
    };

    const flush = () => {
      if (visibleSince !== null) engagedMs += performance.now() - visibleSince;
      visibleSince = null;
      const seconds = Math.round(engagedMs / 1000);
      if (seconds < 1) return;
      engagedMs = 0;
      track("page_insight", {
        ...context,
        page_title: title,
        engaged_seconds: seconds,
        max_scroll_percent: maxScroll,
      });
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") flush();
      else visibleSince = performance.now();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearTimeout(titleTimer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      flush();
    };
  }, [pathname]);
}

const CHANNELS = Object.entries(site.channels).filter(([, url]) => url);

/** One listener covers every WhatsApp / call / email / marketplace link on the site. */
function useContactClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a[href]")?.getAttribute("href");
      if (!href) return;
      const channel = CHANNELS.find(([, url]) => href === url)?.[0];
      const method = href.startsWith("https://wa.me/")
        ? "whatsapp"
        : href.startsWith("tel:")
          ? "call"
          : href.startsWith("mailto:")
            ? "email"
            : undefined;
      const page = describePath(window.location.pathname);
      if (method) track("contact_click", { method, ...page });
      else if (channel) track("channel_click", { method: channel, ...page });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

function Trackers() {
  const pathname = usePathname();
  useReportWebVitals(reportVital);
  usePageInsights(pathname);
  useContactClicks();

  useEffect(() => {
    // GoogleAnalytics configures one id; add Google Ads when both are in use.
    if (site.analytics.gaId && site.analytics.googleAdsId) {
      gtag("config", site.analytics.googleAdsId);
    }
  }, []);
  return null;
}

/**
 * Render this BEFORE the page content: effects run in tree order, so the gtag
 * `config` call is queued ahead of any event a page fires on mount.
 */
export function Analytics() {
  const id = site.analytics.gaId || site.analytics.googleAdsId;
  if (!id) return null;
  return (
    <>
      <GoogleAnalytics gaId={id} />
      <Trackers />
    </>
  );
}
