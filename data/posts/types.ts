import type { Category, Localized } from "../products.schema";

export type PostBlock = { type: "h2" | "p"; text: Localized } | { type: "ul"; items: Localized[] };

export type Post = {
  slug: string;
  date: string; // ISO
  updated?: string; // ISO — set only when the content really changes
  /** Festival/event day (ISO). Lists the post under "Upcoming" until it has passed. */
  eventDate?: string;
  /** Categories linked at the end of the post. */
  related: Category[];
  title: Localized;
  excerpt: Localized;
  cover?: string;
  /** Start with a paragraph that answers the title directly; AI answers quote it. */
  body: PostBlock[];
  faqs?: { question: Localized; answer: Localized }[];
  /** Cite these for news, rules and official schedules. */
  sources?: { title: string; url: string }[];
};

// ── Short helpers so bilingual posts stay readable ──────────────────────────
type Pair = readonly [en: string, hi: string];
const loc = ([en, hi]: Pair): Localized => ({ en, hi });

export const p = (en: string, hi: string): PostBlock => ({ type: "p", text: { en, hi } });
export const h2 = (en: string, hi: string): PostBlock => ({ type: "h2", text: { en, hi } });
export const ul = (...items: Pair[]): PostBlock => ({ type: "ul", items: items.map(loc) });

export function post(
  input: Omit<Post, "title" | "excerpt" | "faqs"> & {
    title: Pair;
    excerpt: Pair;
    /** [question, answer] pairs. */
    faqs: (readonly [Pair, Pair])[];
  },
): Post {
  return {
    ...input,
    title: loc(input.title),
    excerpt: loc(input.excerpt),
    faqs: input.faqs.map(([q, a]) => ({ question: loc(q), answer: loc(a) })),
  };
}
