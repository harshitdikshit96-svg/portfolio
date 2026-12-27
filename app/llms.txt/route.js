import { SITE_URL, SOCIAL, LIVE_PROJECTS, TEMPLATE_PROJECTS } from "@/lib/data";
import { LOCAL_LANDINGS, NATIONAL_LANDINGS, NCR_CITIES, KANPUR_CITIES } from "@/lib/landings";
import { POSTS } from "@/lib/blog";
import { HI_HOME, HI_PAGES } from "@/lib/hindi";
import { TOOLS } from "@/lib/tools";
import { ONE_TIME_PRICES, MONTHLY_PRICES, HOURLY_PRICES } from "@/lib/llmPricing";

/**
 * /llms.txt — a plain-Markdown map of the site for AI assistants and answer
 * engines (the llmstxt.org convention). Google Search ignores it; it costs
 * nothing and gives tools that do read it a clean summary instead of a
 * scrape of the nav and footer.
 *
 * Generated from the same data as the pages and sitemap, so it can't list a
 * page that doesn't exist or miss a new one. Built once at build time.
 */
export const dynamic = "force-static";

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;
const priceLine = (p) => `- ${p.name}: from ${inr(p.from)}${p.unit ? ` per ${p.unit}` : ""} (${p.note})`;

const line = (path, label, note) => `- [${label}](${SITE_URL}${path})${note ? `: ${note}` : ""}`;

export function GET() {
  const body = [
    "# harshitcreates — Harshit Dixit",
    "",
    "> Website and software developer based in Lucknow, India. Five years of production engineering at Bigbasket and Acko. Builds websites, e-commerce stores and custom software for businesses in Lucknow, Delhi NCR (Noida, Greater Noida, Delhi, Gurgaon) and across India, and works remotely with startups and teams on full-stack development (React, Next.js, Node.js, PostgreSQL), MVPs, technical SEO and fractional CTO work.",
    "",
    `Contact: ${SOCIAL.email} · [Contact page](${SITE_URL}/contact)`,
    "",
    "## Starting prices",
    "",
    "Starting prices in Indian rupees. These are floors, not fixed quotes: the final price is given after a short free call, once the scope is clear. Hosting, domain, paid plugins, payment-gateway fees and ad spend are paid separately.",
    "",
    "### One-time builds",
    ...ONE_TIME_PRICES.map(priceLine),
    "",
    "### Monthly",
    ...MONTHLY_PRICES.map(priceLine),
    "",
    "### Hourly",
    ...HOURLY_PRICES.map(priceLine),
    "",
    "## Services in Lucknow",
    ...LOCAL_LANDINGS.map((l) => line(`/${l.slug}`, l.h1, l.metaDescription)),
    "",
    ...NCR_CITIES.flatMap((c) => [
      `## Services in ${c.name}`,
      ...c.landings.map((l) => line(`/${l.slug}`, l.h1, l.metaDescription)),
      "",
    ]),
    ...KANPUR_CITIES.flatMap((c) => [
      `## Services in ${c.name}`,
      ...c.landings.map((l) => line(`/${l.slug}`, l.h1, l.metaDescription)),
      "",
    ]),
    "## Services across India",
    ...NATIONAL_LANDINGS.map((l) => line(`/${l.slug}`, l.h1, l.metaDescription)),
    "",
    "## हिंदी पेज (Hindi pages)",
    line("/hi", "हिंदी होमपेज", HI_HOME.metaDescription),
    ...HI_PAGES.map((p) => line(`/hi/${p.slug}`, p.h1, p.metaDescription)),
    "",
    "## Free tools (run in the browser, no sign-up)",
    line("/tools", "All free tools", "invoice, bill and quotation formats, amount in words, UPI QR codes, image resizers"),
    ...TOOLS.map((t) => line(`/tools/${t.slug}`, t.h1, t.metaDescription)),
    "",
    "## Case studies",
    ...[...LIVE_PROJECTS, ...TEMPLATE_PROJECTS].map((p) => line(`/work/${p.slug}`, p.name, p.tagline)),
    "",
    "## Engineering guides",
    ...POSTS.map((p) => line(`/blog/${p.slug}`, p.title, p.description)),
    "",
    "## About",
    line("/about", "About Harshit Dixit", "background, experience, education and talks"),
    line("/packages", "Website packages", "what each website tier includes"),
    line("/services", "All services", "every service explained in plain language"),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
