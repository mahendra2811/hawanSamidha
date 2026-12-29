import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // "*" includes AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended).
    //
    // /p/ and /checkout are deliberately NOT disallowed: they carry a `noindex`
    // tag, and a crawler can only obey that tag if it may fetch the page.
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
