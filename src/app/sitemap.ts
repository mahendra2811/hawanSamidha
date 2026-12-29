import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { routing } from "@/i18n/routing";
import { getAllCategories, products } from "@data/products";
import { posts } from "@data/posts";
import { absoluteUrl } from "@/lib/seo";

type Page = { path: string; lastModified?: string; images?: string[] };

/** Every indexable page in both languages. Excludes /p/<slug> and /checkout (noindex). */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Page[] = [
    ...["/", "/products", "/about", "/blog", "/install", "/privacy", "/terms"].map((path) => ({
      path,
    })),
    ...getAllCategories().map((c) => ({ path: `/products/category/${c}` })),
    ...products.map((p) => ({
      path: `/products/${p.slug}`,
      images: p.images.map((i) => new URL(i, site.url).toString()),
    })),
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, lastModified: p.updated ?? p.date })),
  ];

  return pages.flatMap(({ path, ...rest }) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      ...rest,
      alternates: {
        languages: {
          en: absoluteUrl("en", path),
          hi: absoluteUrl("hi", path),
          "x-default": absoluteUrl("en", path),
        },
      },
    })),
  );
}
