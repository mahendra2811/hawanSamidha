import { getTranslations } from "next-intl/server";
import type { Category } from "@data/products.schema";
import { getAllCategories } from "@data/products";
import { Link } from "@/i18n/navigation";
import { categoryLabel } from "@/lib/categories";
import { cn } from "@/lib/cn";

/** Category chips as real links, so search engines can follow them. */
export async function CategoryNav({ active, locale }: { active?: Category; locale: string }) {
  const t = await getTranslations("Products");
  const links = [
    { key: undefined, href: "/products", label: t("all") },
    ...getAllCategories().map((c) => ({
      key: c,
      href: `/products/category/${c}`,
      label: categoryLabel(c, locale),
    })),
  ];

  return (
    <nav aria-label={t("filterLabel")} className="mb-6 flex flex-wrap gap-2">
      {links.map(({ key, href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={key === active ? "page" : undefined}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
            key === active
              ? "grad-gold text-on-gold"
              : "border border-border bg-surface text-text-secondary hover:text-text",
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
