import Link from "next/link";
import PostHelpBox from "@/components/PostHelpBox";

// Decision page (2026-12-27, docs/aeo-geo-roadmap.md Step 2): one of the
// questions AI assistants ask back before recommending a developer. Plain
// verdict first, table second; no invented statistics.
export const meta = {
  slug: "wordpress-vs-custom-website",
  tag: "Choosing a website",
  title: "WordPress or a Custom-Built Website: Which Is Right for Your Business?",
  metaTitle: "WordPress or Custom Website? A Plain Answer",
  description:
    "WordPress suits content-heavy sites on a tight budget; a custom build suits sites that must be fast, secure or do something specific. How to choose.",
  keyword: "wordpress vs custom website",
  keywords: [
    "wordpress or custom website for small business",
    "is wordpress good for business website",
    "custom website vs wordpress cost",
    "wordpress website hacked",
    "nextjs vs wordpress",
  ],
  datePublished: "2026-12-27",
  readingMinutes: 5,
  relatedLanding: "website-redesign-lucknow",
  faqs: [
    {
      question: "Is WordPress good for a small business website?",
      answer:
        "Yes, when someone keeps it updated. WordPress is a sound choice for a content-heavy site that staff will edit often. Most of the trouble we see comes from WordPress sites that were never updated, carry too many plugins, or were set up on the developer's account.",
    },
    {
      question: "When is a custom-built website better than WordPress?",
      answer:
        "When the site has to load very fast on phones, has to do something specific such as bookings, logins or orders, or when you don't want to look after plugin and security updates. A custom site has fewer moving parts to break or get hacked.",
    },
    {
      question: "Can I still edit a custom-built website myself?",
      answer:
        "Yes, if it is built with that in mind. We give business owners a simple admin screen for the parts they change often, such as prices, photos, offers or blog posts, so they don't need a developer for every edit.",
    },
    {
      question: "Can you move my WordPress site to a custom build without losing Google rankings?",
      answer:
        "Yes. We keep the same page addresses, or redirect old ones to the new pages, and check Search Console after launch so the rankings carry over.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        <strong>
          Choose WordPress if your site is mostly articles and pages your staff will edit every week and you have
          someone to keep it updated. Choose a custom-built site if it has to be fast on phones, has to do
          something specific, or you don&apos;t want to look after plugins and security updates.
        </strong>{" "}
        Both are good tools. The wrong one for your situation costs you in speed, security or maintenance.
      </p>
      <p>
        We build custom sites, mostly with Next.js, and we also fix and take over WordPress sites, so we see both
        sides. Here is how we&apos;d decide if it were our business.
      </p>

      <h2>Side by side</h2>
      <div className="lp-table-wrap">
        <table className="lp-table">
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">WordPress</th>
              <th scope="col">Custom-built (e.g. Next.js)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Best for</th>
              <td>Blogs, news, content-heavy sites edited daily</td>
              <td>Business sites, bookings, logins, orders, anything specific</td>
            </tr>
            <tr>
              <th scope="row">Speed on phones</th>
              <td>Good when lean; often slow with heavy themes and plugins</td>
              <td>Fast by default, because nothing is loaded that the page doesn&apos;t use</td>
            </tr>
            <tr>
              <th scope="row">Security</th>
              <td>Safe if core, theme and plugins are updated; outdated plugins are the usual way in</td>
              <td>Fewer moving parts, so less to patch and less to attack</td>
            </tr>
            <tr>
              <th scope="row">Editing yourself</th>
              <td>Built in, with a familiar editor</td>
              <td>An admin screen for the parts you change often</td>
            </tr>
            <tr>
              <th scope="row">Upkeep</th>
              <td>Regular updates needed, or it ages badly</td>
              <td>Little routine upkeep</td>
            </tr>
            <tr>
              <th scope="row">Custom features</th>
              <td>Through plugins, which can clash</td>
              <td>Built for exactly your workflow</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>What we usually see go wrong</h2>
      <p>
        The WordPress sites we&apos;re called in to rescue rarely fail because WordPress is bad. They fail because
        nobody updated them for years, plugin after plugin was added to do what one should, or the whole
        thing lives on an account the business owner can&apos;t log in to. The result is a slow site, a hacked
        site, or a site nobody can change. If yours has already been hacked or vanished, start with{" "}
        <Link href="/blog/website-disappeared-what-to-do">what to do when your website disappears</Link>.
      </p>
      <p>
        Custom sites fail differently: when they&apos;re built without an easy way to edit them, the owner has to
        call a developer to change a phone number. That&apos;s avoidable, and it&apos;s the first thing we design
        for.
      </p>

      <PostHelpBox
        title="Stuck with a slow or fragile WordPress site?"
        landing="website-redesign-lucknow"
        landingLabel="See how a redesign works"
        source="blog-wordpress-vs-custom"
      >
        Send us the address. We&apos;ll tell you honestly whether it needs fixing, updating or rebuilding, and
        keep your Google rankings intact either way.
      </PostHelpBox>

      <h2>Three quick questions to decide</h2>
      <ul>
        <li>
          <strong>Will someone publish articles every week?</strong>{" "}If yes, WordPress has a head start.
        </li>
        <li>
          <strong>Does the site need to do something, such as bookings, logins, orders or a dashboard?</strong>{" "}If
          yes, a custom build is usually cleaner.
        </li>
        <li>
          <strong>Who will keep it updated?</strong>{" "}If the honest answer is nobody, choose the option that needs
          the least looking after.
        </li>
      </ul>
      <p>
        Wondering what either costs? Our{" "}
        <Link href="/blog/website-cost-india">plain guide to website costs in India</Link>{" "}gives our starting
        figures and what moves them.
      </p>
    </>
  );
}
