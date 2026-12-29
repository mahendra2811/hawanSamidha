import type { Post } from "@data/posts/types";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/i18n";

const formatDate = (iso: string, locale: string) =>
  new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(iso));

/** Post cards. Event posts show the event date; other posts show their publish date. */
export function PostList({ posts, locale }: { posts: Post[]; locale: string }) {
  return (
    <ul className="space-y-4">
      {posts.map((post) => {
        const date = post.eventDate ?? post.date;
        return (
          <li key={post.slug}>
            <article className="border-border bg-surface hover:border-gold/30 rounded-2xl border p-5 transition-colors">
              <time className="text-text-muted text-xs" dateTime={date}>
                {formatDate(date, locale)}
              </time>
              <h3 className="font-display text-text mt-1 text-xl font-semibold">
                <Link href={`/blog/${post.slug}`} className="hover:text-gold">
                  {pick(post.title, locale)}
                </Link>
              </h3>
              <p className="text-text-secondary mt-1">{pick(post.excerpt, locale)}</p>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
