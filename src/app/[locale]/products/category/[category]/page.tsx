import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CategoryNav } from "@/components/product/CategoryNav";
import { ProductGrid } from "@/components/product/ProductGrid";
import { PostList } from "@/components/blog/PostList";
import { FaqBlock } from "@/components/home/Faq";
import { getAllCategories, getProductsByCategory } from "@data/products";
import { categoryContent } from "@data/categories";
import { getPostsForCategory } from "@data/posts";
import { getFaqsForScope } from "@data/faqs";
import { categoryLabel } from "@/lib/categories";
import { pick } from "@/lib/i18n";
import { buildMetadata, itemListJsonLd } from "@/lib/seo";

type Params = Promise<{ locale: string; category: string }>;

const findCategory = (key: string) => getAllCategories().find((c) => c === key);

export function generateStaticParams() {
  return getAllCategories().map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, category: key } = await params;
  const category = findCategory(key);
  if (!category) return {};
  const content = categoryContent[category];
  return buildMetadata({
    locale,
    path: `/products/category/${category}`,
    title: `${pick(content.title, locale)} | Ammedi`,
    description: pick(content.description, locale),
    images: [getProductsByCategory(category)[0].heroImage],
  });
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { locale, category: key } = await params;
  setRequestLocale(locale);
  const category = findCategory(key);
  if (!category) notFound();

  const t = await getTranslations("Products");
  const tb = await getTranslations("Blog");
  const tp = await getTranslations("Product");
  const content = categoryContent[category];
  const items = getProductsByCategory(category);
  const guides = getPostsForCategory(category);
  const label = categoryLabel(category, locale);

  return (
    <Section>
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[
            { name: tp("breadcrumbHome"), path: "/" },
            { name: tp("breadcrumbProducts"), path: "/products" },
            { name: label, path: `/products/category/${category}` },
          ]}
        />
        <header className="mb-8">
          <h1 className="font-display text-text text-4xl font-semibold">{label}</h1>
          <p className="text-text-secondary mt-3 max-w-3xl leading-relaxed">
            {pick(content.intro, locale)}
          </p>
        </header>

        <CategoryNav active={category} locale={locale} />
        <p className="text-text-muted mb-4 text-sm">{t("resultsCount", { count: items.length })}</p>
        <ProductGrid products={items} locale={locale} />

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-text text-2xl font-semibold">{t("checklistTitle")}</h2>
          <ul className="text-text-secondary mt-4 list-disc space-y-2 pl-5 leading-relaxed">
            {content.checklist.map((item) => (
              <li key={item.en}>{pick(item, locale)}</li>
            ))}
          </ul>
        </section>

        <div className="mt-14 max-w-3xl">
          <FaqBlock faqs={getFaqsForScope(category)} locale={locale} title={tp("faqTitle")} />
        </div>

        {guides.length > 0 && (
          <section className="mt-14 max-w-3xl">
            <h2 className="font-display text-text mb-6 text-2xl font-semibold">
              {tb("guidesTitle")}
            </h2>
            <PostList posts={guides} locale={locale} />
          </section>
        )}
      </Container>
      <JsonLd data={itemListJsonLd(items, locale)} />
    </Section>
  );
}
