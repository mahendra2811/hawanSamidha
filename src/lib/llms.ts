import { getAllCategories, getProductsByCategory } from "@data/products";
import { categoryContent } from "@data/categories";
import { getFaqsForScope } from "@data/faqs";
import { posts } from "@data/posts";
import { site } from "@/config/site";
import { CATEGORY_LABELS } from "@/lib/categories";
import { displayTier } from "@/lib/product-utils";
import { formatINR } from "@/lib/format";
import { absoluteUrl } from "@/lib/seo";

/**
 * Plain-markdown site summary for AI assistants (llmstxt.org format), generated
 * from the same data as the pages. `full` adds every product's details.
 */
export function buildLlmsText({ full }: { full: boolean }): string {
  const c = site.company;
  const url = (path: string) => absoluteUrl("en", path);
  const out: string[] = [
    `# ${site.name} (${c.legalName})`,
    "",
    `> Manufacturer and wholesale supplier of hawan samagri, havan samidha, puja items, incense, sandalwood powder and biomass briquettes. Based in ${c.city}, ${c.state}, ${c.country}. Established ${c.establishedYear}. House brand: ${c.brand}.`,
    "",
    "- Sells wholesale across India. Listed prices are estimates; final prices are confirmed on enquiry.",
    `- Enquiries: ${url("/checkout")}`,
    ...(site.phone ? [`- Phone: ${site.phoneE164}`] : []),
    ...(site.whatsapp ? [`- WhatsApp: https://wa.me/${site.whatsapp}`] : []),
    `- Hindi version of every page: ${absoluteUrl("hi", "/")}`,
    "",
    "## Product categories",
    "",
    ...getAllCategories().map(
      (cat) =>
        `- [${CATEGORY_LABELS[cat].en}](${url(`/products/category/${cat}`)}): ${categoryContent[cat].description.en}`,
    ),
    "",
  ];

  if (full) {
    for (const cat of getAllCategories()) {
      out.push(`## ${CATEGORY_LABELS[cat].en}`, "", categoryContent[cat].intro.en, "");
      for (const p of getProductsByCategory(cat)) {
        const tier = displayTier(p);
        const price =
          typeof tier.price === "number"
            ? `estimated from ${formatINR(tier.price)} ${tier.label.en.toLowerCase()}`
            : "price on enquiry";
        out.push(
          `### [${p.name.en}](${url(`/products/${p.slug}`)})`,
          "",
          p.longDescription.en,
          "",
          `- Code: ${p.code}`,
          `- Price: ${price}`,
          ...p.specifications.map((s) => `- ${s.label.en}: ${s.value.en}`),
          "",
        );
      }
    }
  }

  out.push(
    "## Guides",
    "",
    ...posts.map((p) => `- [${p.title.en}](${url(`/blog/${p.slug}`)}): ${p.excerpt.en}`),
    "",
    "## Common questions",
    "",
    ...getFaqsForScope("global").flatMap((f) => [`**${f.question.en}** ${f.answer.en}`, ""]),
  );
  if (!full) {
    out.push("## Optional", "", `- [Full catalogue as text](${site.url}/llms-full.txt)`, "");
  }
  return out.join("\n");
}
