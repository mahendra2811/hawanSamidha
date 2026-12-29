import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { AdSlot } from "@/components/ads/AdSlot";
import { PostList } from "@/components/blog/PostList";
import { getUpcomingPosts, posts } from "@data/posts";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("Blog");
  return buildMetadata({
    locale,
    path: "/blog",
    title: `${t("seoTitle")} | Ammedi`,
    description: t("subtitle"),
  });
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Blog");
  const upcoming = getUpcomingPosts();
  const guides = posts.filter((p) => !upcoming.includes(p));

  return (
    <Section>
      <Container className="max-w-3xl">
        <h1 className="font-display text-text text-4xl font-semibold">{t("title")}</h1>
        <p className="text-text-secondary mt-2">{t("subtitle")}</p>

        {upcoming.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-text mb-6 text-2xl font-semibold">
              {t("upcomingTitle")}
            </h2>
            <PostList posts={upcoming} locale={locale} />
          </section>
        )}
        <AdSlot slot="listing" />
        <section className="mt-12">
          <h2 className="font-display text-text mb-6 text-2xl font-semibold">{t("guidesTitle")}</h2>
          <PostList posts={guides} locale={locale} />
        </section>
      </Container>
    </Section>
  );
}
