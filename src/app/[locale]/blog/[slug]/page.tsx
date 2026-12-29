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
import { getPostBySlug, getAllPostSlugs } from "@data/posts";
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
          <time className="text-xs uppercase tracking-wide text-text-muted" dateTime={post.date}>
            {new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
              dateStyle: "medium",
            }).format(new Date(post.date))}
          </time>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight text-text">
            {title}
          </h1>

          <div className="mt-8 space-y-5">
            {post.body.map((block, i) => (
              <Fragment key={i}>
                {i === adIndex && <AdSlot slot="article" />}
                {block.type === "h2" ? (
                  <h2 className="font-display text-2xl font-semibold text-text">
                    {pick(block.text, locale)}
                  </h2>
                ) : block.type === "ul" ? (
                  <ul className="list-disc space-y-2 pl-5 leading-relaxed text-text-secondary">
                    {block.items.map((item) => (
                      <li key={item.en}>{pick(item, locale)}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="leading-relaxed text-text-secondary">{pick(block.text, locale)}</p>
                )}
              </Fragment>
            ))}
          </div>
        </article>

        <aside className="mt-12 rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display text-xl font-semibold text-text">{t("relatedTitle")}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.related.map((c) => (
              <li key={c}>
                <Link
                  href={`/products/category/${c}`}
                  className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-text-secondary hover:text-gold"
                >
                  {categoryLabel(c, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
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
