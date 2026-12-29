import { site } from "@/config/site";

export const dynamic = "force-static";

/** AdSense seller declaration, derived from the publisher id. 404 until it is set. */
export function GET() {
  if (!site.ads.client) return new Response("Not found\n", { status: 404 });
  const publisher = site.ads.client.replace(/^ca-/, "");
  return new Response(`google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
