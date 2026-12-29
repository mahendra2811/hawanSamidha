import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { getAllCategories, getProductsByCategory } from "@data/products";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { categoryLabel } from "@/lib/categories";

export async function CategoriesSection() {
  const t = await getTranslations("Home");
  const locale = await getLocale();

  return (
    <Section>
      <Container>
        <h2 className="font-display text-3xl font-semibold text-text">{t("categoriesTitle")}</h2>
        <p className="mt-2 text-text-secondary">{t("categoriesSubtitle")}</p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {getAllCategories().map((c) => (
            <li key={c}>
              <Link
                href={`/products/category/${c}`}
                className="flex h-full items-center gap-3 rounded-2xl border border-border bg-surface p-3 transition-colors hover:border-gold/40"
              >
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-elevated">
                  <Image
                    src={getProductsByCategory(c)[0].heroImage}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
                <span className="text-sm font-medium text-text">{categoryLabel(c, locale)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
