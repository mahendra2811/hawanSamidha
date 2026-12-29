import { Link } from "@/i18n/navigation";
import { JsonLd } from "./JsonLd";
import { absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

/** Visible breadcrumb trail plus matching BreadcrumbList JSON-LD. */
export function Breadcrumbs({
  items,
  locale,
}: {
  items: { name: string; path: string }[];
  locale: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) =>
          i === items.length - 1 ? (
            <li key={item.path} aria-current="page" className="text-text-secondary">
              {item.name}
            </li>
          ) : (
            <li key={item.path} className="flex items-center gap-2">
              <Link href={item.path} className="hover:text-gold">
                {item.name}
              </Link>
              <span aria-hidden>/</span>
            </li>
          ),
        )}
      </ol>
      <JsonLd
        data={breadcrumbJsonLd(items.map((i) => ({ name: i.name, url: absoluteUrl(locale, i.path) })))}
      />
    </nav>
  );
}
