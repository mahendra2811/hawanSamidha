"use client";

import { useEffect } from "react";
import { trackItems } from "@/lib/analytics";

/** Fires a GA4 `view_item` once per product page view. */
export function TrackProductView({
  code,
  slug,
  nameEn,
  price,
}: {
  code: string;
  slug: string;
  nameEn: string;
  price?: number;
}) {
  useEffect(() => {
    trackItems("view_item", [{ code, slug, name: { en: nameEn }, price }]);
  }, [code, slug, nameEn, price]);
  return null;
}
