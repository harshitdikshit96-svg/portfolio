import Link from "next/link";
import PostHelpBox from "@/components/PostHelpBox";

export const meta = {
  slug: "nextjs-app-router-seo",
  tag: "Not ranking",
  title: "Your New Next.js Website Isn't Showing Up on Google. Here's Why.",
  metaTitle: "Next.js Site Not Ranking on Google? We Fix Next.js SEO",
  description:
    "You launched a beautiful new Next.js site and traffic fell, or never arrived. Here's why Next.js sites often go missing from Google, and how we get yours indexed and ranking.",
  keyword: "nextjs app router seo optimization",
  keywords: [
    "nextjs site not indexed",
    "nextjs seo problems",
    "traffic dropped after website redesign",
    "nextjs app router seo",
    "website not showing on google after launch",
  ],
  datePublished: "2026-09-30",
  dateModified: "2026-11-30",
  readingMinutes: 4,
  relatedLanding: "nextjs-development-company-india",
  faqs: [
    {
      question: "Is Next.js bad for SEO?",
      answer:
        "No. Next.js can be excellent for SEO. Problems come from how a particular site was set up: missing page titles, wrong canonical tags, no sitemap, or content Google can't see. They are usually quick to fix once found.",
    },
    {
      question: "Why did my traffic drop after we launched the new website?",
      answer:
        "The most common causes are old page addresses that now lead nowhere, a setting left over from development that tells Google not to index the site, and pages that lost their titles and descriptions in the rebuild.",
    },
    {
      question: "How long until my Next.js site shows up on Google after it's fixed?",
      answer:
        "Google usually re-crawls important pages within days of the fixes and an indexing request. Rankings then recover or build over the following weeks.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        You paid for a modern, fast new website. It looks great. But since launch, enquiries have dried up. Search
        for your services and you&apos;re nowhere; search for your business name and Google shows your old pages,
        or nothing at all.
      </p>
      <p>
        <strong>This is one of the most common things we&apos;re called in for</strong>, and it&apos;s almost never
        because Next.js is &ldquo;bad for SEO&rdquo;. Something in how the site was set up is hiding it from Google.
      </p>

      <h2>Why a new Next.js site goes missing</h2>
      <ul>
        <li>
          <strong>Google is being told to stay away.</strong>{" "}A setting from development, meant to keep the
          unfinished site private, was never removed.
        </li>
        <li>
          <strong>Old pages lead nowhere.</strong>{" "}Every link and ranking your old site had now points at an error
          page.
        </li>
        <li>
          <strong>Pages lost their titles and descriptions</strong>, so Google can&apos;t tell what they&apos;re
          about.
        </li>
        <li>
          <strong>Google sees an empty page.</strong>{" "}The content loads in the visitor&apos;s browser, but not in a
          way Google reliably reads.
        </li>
        <li>
          <strong>Pages compete with each other</strong>, so Google can&apos;t decide which one to show.
        </li>
      </ul>

      <h2>What it&apos;s costing you</h2>
      <p>
        If your old site was bringing in enquiries from Google, every week of this is lost business, and the
        rankings you built over years are being handed to competitors. If the site is new, you&apos;re paying for a
        website nobody can find.
      </p>

      <PostHelpBox
        title="Launched a new site and lost your traffic? We can find out why."
        landing="nextjs-development-company-india"
        landingLabel="See our Next.js service"
        source="blog-nextjs-seo"
      >
        Send us your web address. We&apos;ll check what Google can and can&apos;t see, and tell you exactly what is
        holding the site back, free. Most issues are fixed within days.
      </PostHelpBox>

      <h2>How we fix it</h2>
      <ol>
        <li>
          <strong>We look at your site the way Google does</strong>{" "}and list every problem, most important first.
        </li>
        <li>
          <strong>We fix the blockers</strong>, and bring old page addresses back so lost rankings return.
        </li>
        <li>
          <strong>We help Google understand your business</strong>: proper titles, descriptions, sitemaps and the
          structured information that also helps you appear in AI answers.
        </li>
        <li>
          <strong>We ask Google to re-check the site</strong>{" "}and track progress with you until traffic is back.
        </li>
      </ol>
      <p>
        We build every site on this portfolio, including this one, in Next.js, with search set up from day one.
      </p>

      <h2>Get found again</h2>
      <p>
        <Link href="/contact">Get in touch</Link>{" "}or start with a{" "}
        <Link href="/free-website-audit-lucknow">free website audit</Link>. If Google is also flagging your site as
        slow, see{" "}
        <Link href="/blog/fix-core-web-vitals-nextjs">what failing Core Web Vitals costs you</Link>.
      </p>
    </>
  );
}
