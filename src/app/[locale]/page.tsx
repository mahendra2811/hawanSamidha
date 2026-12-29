import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { PostList } from "@/components/blog/PostList";
import { ChannelsSection } from "@/components/home/ChannelsSection";
import { FaqBlock } from "@/components/home/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { getUpcomingPosts, posts } from "@data/posts";
import { getFaqsForScope } from "@data/faqs";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const tb = await getTranslations("Blog");
  const upcoming = getUpcomingPosts();
  const faqs = getFaqsForScope("global");

  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoriesSection />
      <FeaturedProducts />
      <Section>
        <Container className="max-w-3xl">
          <h2 className="font-display text-text mb-8 text-3xl font-semibold">
            {upcoming.length > 0 ? tb("upcomingTitle") : tb("guidesTitle")}
          </h2>
          <PostList posts={(upcoming.length > 0 ? upcoming : posts).slice(0, 3)} locale={locale} />
          <Link
            href="/blog"
            className="text-gold mt-6 inline-block text-sm font-medium hover:underline"
          >
            {tb("viewAll")}
          </Link>
        </Container>
      </Section>
      <ChannelsSection />
      <Section>
        <Container className="max-w-3xl">
          <FaqBlock faqs={faqs} locale={locale} title={t("faqTitle")} />
        </Container>
      </Section>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
    </>
  );
}
