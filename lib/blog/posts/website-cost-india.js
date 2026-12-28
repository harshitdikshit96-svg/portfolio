import Link from "next/link";
import PostHelpBox from "@/components/PostHelpBox";

// Cost guide (2026-12-27, docs/aeo-geo-roadmap.md Step 2). Owner rule
// (2026-12-28): NO PRICES on any visible page, this one included. Our
// starting prices are published for AI assistants only, in /llms.txt
// (lib/llmPricing.js). This page explains what moves the price instead.
export const meta = {
  slug: "website-cost-india",
  tag: "Website cost",
  title: "How Much Does a Website Cost in India? What Decides the Price",
  metaTitle: "Website Cost in India (2027): What Decides It",
  description:
    "Why website quotes in India differ so much: static site, business website with login and SEO, online store or custom software, and how to compare offers.",
  keyword: "website cost in india",
  keywords: [
    "how much does a website cost in india",
    "website development cost in lucknow",
    "business website price",
    "website making charges",
    "website cost for small business india",
  ],
  datePublished: "2026-12-27",
  readingMinutes: 5,
  relatedLanding: "website-design-lucknow",
  faqs: [
    {
      question: "How much does a website cost in India?",
      answer:
        "It depends on the level of website. A basic static site of a few pages costs the least; a business website with logins, analytics and proper SEO setup costs more; online stores and custom software cost the most, because of products, payments and workflows. We give one fixed figure after a short free call.",
    },
    {
      question: "Why do website quotes vary so much?",
      answer:
        "Because the same word covers very different things: a three-page brochure, a site with customer logins, or a full online store. The number of pages, who writes the content, logins and payments, and whether SEO is set up properly all move the price. Compare what is included, not only the figure.",
    },
    {
      question: "Are there yearly costs after the website is built?",
      answer:
        "Yes. The domain name and hosting are renewed every year, and some sites need paid email or plugins. Ask for these to be listed separately and registered in your own name, so a missed renewal never takes the site down.",
    },
    {
      question: "Is a cheap website a bad idea?",
      answer:
        "Not always. A small static site is the right answer for many businesses. The risks with very cheap offers are a template that breaks on phones, a domain registered in the developer's name, and no way to edit or move the site later.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        <strong>
          The cost of a website depends on its level: a basic static site costs the least, a business website with
          logins, analytics and SEO costs more, and an online store or custom software costs the most.
        </strong>{" "}
        We give one fixed figure after a short free call. The rest of this page explains what moves a quote up or
        down, so you can compare offers fairly.
      </p>
      <p>
        Most people asking this have already received two quotes that are ten times apart and have no idea which
        one is honest. Usually both are, they just describe different things with the same word.
      </p>

      <h2>What you get at each level</h2>
      <div className="lp-table-wrap">
        <table className="lp-table">
          <thead>
            <tr>
              <th scope="col">Type of website</th>
              <th scope="col">Good for</th>
              <th scope="col">Usually includes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Basic static website</th>
              <td>Shops, clinics, consultants, a portfolio: people who need to be found and contacted</td>
              <td>A few pages, works on phones, contact form, WhatsApp button, basic on-page SEO</td>
            </tr>
            <tr>
              <th scope="row">Business website</th>
              <td>Businesses that want customers or staff to log in, and want to see where visitors come from</td>
              <td>Login, Google Analytics and Search Console, proper SEO setup, content you can edit yourself</td>
            </tr>
            <tr>
              <th scope="row">Online store or custom software</th>
              <td>Selling online, bookings, orders, CRM or billing tools</td>
              <td>Catalogue, cart and payments, or the workflow your business runs on</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>What changes the price</h2>
      <ul>
        <li>
          <strong>Number of pages and who writes them.</strong>{" "}Ten pages of content you already have is a
          different job from ten pages someone has to write.
        </li>
        <li>
          <strong>Logins and accounts.</strong>{" "}The moment customers or staff sign in, the site needs security,
          password resets and somewhere safe to keep data.
        </li>
        <li>
          <strong>Payments and orders.</strong>{" "}Taking money online means a payment gateway, order emails and
          a way to handle refunds.
        </li>
        <li>
          <strong>SEO done properly.</strong>{" "}Titles, page speed, Google Search Console and a Business Profile
          that points at the site. This is what decides whether anyone finds it.
        </li>
        <li>
          <strong>Editing it yourself.</strong>{" "}A site you can update without calling a developer costs a little
          more to build and much less to live with.
        </li>
      </ul>

      <PostHelpBox
        title="Not sure which one you need?"
        landing="website-design-lucknow"
        landingLabel="See how we build websites"
        source="blog-website-cost"
      >
        Tell us what your business does and what the website should do. We&apos;ll tell you which level fits and
        give you one fixed figure before any work starts. The first call is free.
      </PostHelpBox>

      <h2>The yearly costs nobody mentions</h2>
      <p>
        A website has running costs after it is built: the domain name and hosting are renewed every year, and
        some sites need paid email or software. None of this is expensive, but it should be listed separately on
        your quote, and the domain and hosting should be <strong>registered in your own name</strong>. The most
        common emergency we&apos;re called in for is a site that vanished because a renewal went to a developer
        who had moved on. If that has happened to you, read{" "}
        <Link href="/blog/domain-expired-website-down">what to do when your domain has expired</Link>.
      </p>

      <h2>How to compare two quotes</h2>
      <ul>
        <li>Ask what is included, page by page, not only the total.</li>
        <li>Ask whose name the domain and hosting will be in. The answer should be yours.</li>
        <li>Ask whether you can edit the text and photos yourself after launch.</li>
        <li>Ask to see two live sites they built, and open them on your phone.</li>
        <li>Ask what happens if something breaks a month after launch.</li>
      </ul>
      <p>
        A cheap quote isn&apos;t a bad quote, and an expensive one isn&apos;t automatically better. The question is
        whether the site does the job your business needs, and stays yours. If you&apos;re weighing a freelancer
        against an agency, we&apos;ve written about that too:{" "}
        <Link href="/blog/freelancer-vs-agency-website">freelancer or agency for your website</Link>.
      </p>
    </>
  );
}
