import { Fragment } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { AdSlot } from "@/components/ads/AdSlot";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostList } from "@/components/blog/PostList";
import { FaqBlock } from "@/components/home/Faq";
import { getPostBySlug, getAllPostSlugs, getRelatedPosts } from "@data/posts";
import { categoryLabel } from "@/lib/categories";
import { pick } from "@/lib/i18n";
import { absoluteUrl, articleJsonLd, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    locale,
    path: `/blog/${slug}`,
    title: `${pick(post.title, locale)} · Ammedi`,
    description: pick(post.excerpt, locale),
    article: { publishedTime: post.date, modifiedTime: post.updated },
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const t = await getTranslations("Blog");
  const title = pick(post.title, locale);
  const tp = await getTranslations("Product");
  // Break before the second heading, so an ad never splits the opening answer.
  const headings = post.body.flatMap((b, i) => (b.type === "h2" ? [i] : []));
  const adIndex = headings[1] ?? -1;

  return (
    <Section>
      <Container className="max-w-2xl">
        <Breadcrumbs
          locale={locale}
          items={[
            { name: tp("breadcrumbHome"), path: "/" },
            { name: t("title"), path: "/blog" },
            { name: title, path: `/blog/${slug}` },
          ]}
        />

        <article className="mt-6">
          <time className="text-text-muted text-xs tracking-wide uppercase" dateTime={post.date}>
            {new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
              dateStyle: "medium",
            }).format(new Date(post.date))}
          </time>
          <h1 className="font-display text-text mt-2 text-4xl leading-tight font-semibold">
            {title}
          </h1>

          <div className="mt-8 space-y-5">
            {post.body.map((block, i) => (
              <Fragment key={i}>
                {i === adIndex && <AdSlot slot="article" />}
                {block.type === "h2" ? (
                  <h2 className="font-display text-text text-2xl font-semibold">
                    {pick(block.text, locale)}
                  </h2>
                ) : block.type === "ul" ? (
                  <ul className="text-text-secondary list-disc space-y-2 pl-5 leading-relaxed">
                    {block.items.map((item) => (
                      <li key={item.en}>{pick(item, locale)}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-text-secondary leading-relaxed">{pick(block.text, locale)}</p>
                )}
              </Fragment>
            ))}
          </div>
          {post.eventDate && (
            <p className="border-border bg-surface text-text-muted mt-8 rounded border px-4 py-3 text-sm">
              {t("dateNote")}
            </p>
          )}
          {post.sources && (
            <section className="mt-8 text-sm">
              <h2 className="text-text font-semibold">{t("sourcesTitle")}</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-secondary hover:text-gold underline"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        {post.faqs && (
          <div className="mt-12">
            <FaqBlock
              faqs={post.faqs.map((f, i) => ({ id: `${slug}-${i}`, scope: slug, ...f }))}
              locale={locale}
              title={t("faqTitle")}
            />
          </div>
        )}

        <aside className="border-border bg-surface mt-12 rounded-2xl border p-6">
          <h2 className="font-display text-text text-xl font-semibold">{t("relatedTitle")}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.related.map((c) => (
              <li key={c}>
                <Link
                  href={`/products/category/${c}`}
                  className="border-border text-text-secondary hover:text-gold inline-block rounded-full border px-4 py-1.5 text-sm font-medium"
                >
                  {categoryLabel(c, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <section className="mt-12">
          <h2 className="font-display text-text mb-6 text-2xl font-semibold">{t("moreTitle")}</h2>
          <PostList posts={getRelatedPosts(post)} locale={locale} />
        </section>
      </Container>

      <JsonLd
        data={articleJsonLd({
          title,
          description: pick(post.excerpt, locale),
          url: absoluteUrl(locale, `/blog/${slug}`),
          locale,
          datePublished: post.date,
          dateModified: post.updated,
        })}
      />
    </Section>
  );
}
