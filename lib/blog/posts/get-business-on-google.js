import Link from "next/link";

export const meta = {
  slug: "get-business-on-google",
  title: "How to Get Your Business on Google: A Step-by-Step Guide for Local Businesses",
  metaTitle: "How to Get Your Business on Google (Step by Step)",
  description:
    "Get your business showing on Google Search and Maps: set up a Business Profile, pick the right category, add a website, collect reviews — in the right order.",
  keyword: "how to get my business on google",
  keywords: [
    "how to list business on google maps",
    "google business profile setup",
    "how to get business online",
    "why is my business not showing on google",
    "local business online presence",
  ],
  datePublished: "2026-11-27",
  readingMinutes: 8,
  relatedLanding: "get-business-online-lucknow",
  faqs: [
    {
      question: "Is a Google Business Profile free?",
      answer:
        "Yes. Creating and managing a Google Business Profile costs nothing. Be wary of calls claiming to be from Google asking for payment to list or verify your business.",
    },
    {
      question: "How long does it take for my business to show on Google Maps?",
      answer:
        "Once the profile is verified it can appear within days, but ranking well in the local results usually takes weeks of complete information, photos, posts and reviews.",
    },
    {
      question: "Do I need a website if I have a Google Business Profile?",
      answer:
        "A profile alone can bring calls from nearby searches. A website helps you rank for more searches, gives customers detail before they call, and is the one online presence you fully own. The two work best linked together.",
    },
    {
      question: "Why is my business not showing on Google?",
      answer:
        "Common reasons are an unverified or suspended profile, the wrong primary category, an incomplete profile, a mismatched name, address or phone number across the web, too few reviews, or a website that Google has not indexed.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        When someone nearby searches for what you sell, Google shows two things: a map with three businesses on
        it, and a list of websites below. Getting into both is mostly a matter of doing a few things properly, in
        the right order. Here is that order.
      </p>

      <h2>Step 1: create and verify your Google Business Profile</h2>
      <p>
        Go to google.com/business and sign in with a Google account <strong>you</strong> control — not your
        developer&apos;s or an agency&apos;s. Search for your business name; if a listing already exists, claim it
        instead of creating a duplicate. Google will then verify that you really run the business, usually by
        video, phone, SMS or email.
      </p>
      <p>
        If you serve customers at their location rather than a shop (a plumber, tutor or web developer), set it up
        as a <strong>service-area business</strong> and hide your home address.
      </p>

      <h2>Step 2: fill in every field, especially the category</h2>
      <ul>
        <li>
          <strong>Primary category</strong> is the single most important choice. Pick the most specific one that
          matches what people search for — “Dental clinic”, not “Health”. Add secondary categories for other
          services.
        </li>
        <li>
          <strong>Name</strong> exactly as on your signboard — no extra keywords stuffed in; that can get a profile
          suspended.
        </li>
        <li>
          <strong>Phone, hours, service area, services and a description</strong> — all of it. Incomplete profiles
          rank below complete ones.
        </li>
        <li>
          <strong>Photos</strong>: your storefront, work, team and products. Real photos, added regularly.
        </li>
      </ul>

      <h2>Step 3: make your details identical everywhere</h2>
      <p>
        Google cross-checks your business name, address and phone number across the web. List your business on
        the directories people in India actually use — Justdial, Sulekha, IndiaMART, and the ones specific to your
        trade — and make every detail match your Google profile exactly. Mismatches make Google less sure
        you&apos;re a real, established business.
      </p>

      <h2>Step 4: add a website and link it</h2>
      <p>
        The profile wins nearby “near me” searches; a website wins everything else — searches from a little
        further away, specific services, and questions people ask before buying. Link the website from the
        profile, and the profile from the website. The site doesn&apos;t need to be big. It needs to load fast on a
        phone, say clearly what you do and where, have a page for each main service, and put call and WhatsApp
        buttons within one tap.
      </p>
      <p>
        Then add it to <strong>Google Search Console</strong> (free) and submit its sitemap, so Google indexes the
        pages and tells you if anything goes wrong.
      </p>

      <h2>Step 5: collect reviews, and reply to all of them</h2>
      <p>
        Reviews are one of the strongest local ranking signals and the first thing customers read. Ask every happy
        customer, at the moment they&apos;re happiest — with a direct review link sent on WhatsApp. Reply to every
        review, good or bad, politely and specifically. Never buy reviews or offer anything in exchange; Google
        removes them and can penalise the profile.
      </p>

      <h2>Step 6: keep it alive</h2>
      <p>
        Post an update, offer or photo every week or two, keep hours current on holidays, and answer questions in
        the Q&amp;A. Active profiles tend to outrank abandoned ones.
      </p>

      <h2>Still not showing up?</h2>
      <p>
        Search <code>site:yourdomain.com</code> to see whether Google has indexed your website at all, and check
        that your profile isn&apos;t suspended or still unverified. If it&apos;s still unclear, a{" "}
        <Link href="/free-website-audit-lucknow">free website and Google profile audit</Link> will show what&apos;s
        missing. If you&apos;d rather have it all set up for you — profile, website and reviews together — that&apos;s
        what <Link href="/get-business-online-lucknow">getting your business online</Link> covers.
      </p>
    </>
  );
}
