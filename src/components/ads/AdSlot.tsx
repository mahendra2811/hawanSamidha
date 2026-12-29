"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const SCRIPT_ID = "adsbygoogle-js";

function loadAdSense() {
  if (document.getElementById(SCRIPT_ID)) return;
  const s = document.createElement("script");
  s.id = SCRIPT_ID;
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.ads.client}`;
  document.head.appendChild(s);
}

/**
 * Responsive AdSense unit. Renders nothing until both the publisher id and this
 * slot's id are set. The script loads only when a slot nears the viewport, and
 * height is reserved, so ads do not hurt LCP or CLS.
 *
 * Keep ads off product, category, checkout and QR pages: they would show
 * competitors' products to buyers who are about to enquire.
 */
export function AdSlot({
  slot,
  className,
}: {
  slot: keyof typeof site.ads.slots;
  className?: string;
}) {
  const t = useTranslations("Ads");
  const ref = useRef<HTMLModElement>(null);
  const slotId = site.ads.slots[slot];
  const active = Boolean(site.ads.client && slotId);

  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (el.dataset.requested) return;
        el.dataset.requested = "1";
        loadAdSense();
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      },
      { rootMargin: "400px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  if (!active) return null;

  return (
    <aside aria-label={t("label")} className={cn("my-10", className)}>
      <p className="mb-1 text-center text-xs text-text-muted">{t("label")}</p>
      <ins
        ref={ref}
        className="adsbygoogle block min-h-[280px] w-full"
        style={{ display: "block" }}
        data-ad-client={site.ads.client}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
        {...(process.env.NODE_ENV === "development" ? { "data-adtest": "on" } : {})}
      />
    </aside>
  );
}
