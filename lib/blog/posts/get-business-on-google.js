import Link from "next/link";
import PostHelpBox from "@/components/PostHelpBox";

export const meta = {
  slug: "get-business-on-google",
  tag: "Not on Google",
  title: "Why Isn't My Business Showing on Google? (And How We Get You Found)",
  metaTitle: "Business Not Showing on Google? How to Get Found",
  description:
    "Customers search for what you sell and find your competitors instead. Here's why your business isn't showing on Google Search and Maps, and how we get you listed and found.",
  keyword: "how to get my business on google",
  keywords: [
    "why is my business not showing on google",
    "how to list business on google maps",
    "google business profile setup",
    "how to get business online",
    "business not showing on google maps",
  ],
  datePublished: "2026-11-27",
  dateModified: "2026-11-30",
  readingMinutes: 5,
  relatedLanding: "get-business-online-lucknow",
  faqs: [
    {
      question: "Why is my business not showing on Google?",
      answer:
        "The usual reasons are a Business Profile that was never verified or got suspended, the wrong business category, an incomplete profile, a name, address or phone number that doesn't match across the web, too few reviews, or a website Google hasn't picked up. Most can be fixed within days.",
    },
    {
      question: "Is a Google Business Profile free?",
      answer:
        "Yes. Creating and managing a Google Business Profile costs nothing. Be wary of calls claiming to be from Google that ask for payment to list or verify your business.",
    },
    {
      question: "How long does it take to show up on Google Maps?",
      answer:
        "A verified profile can appear within days. Ranking near the top for nearby searches usually takes a few weeks of complete information, photos and genuine reviews.",
    },
    {
      question: "Do I need a website if I have a Google Business Profile?",
      answer:
        "A profile alone can bring calls. A website lets you show up for many more searches, answers customers' questions before they call, and is the one online presence you fully own. The two work best together.",
    },
  ],
};

export default function Post() {
  return (
    <>
      <p>
        Someone two streets away searches for exactly what you sell. Google shows them three of your competitors,
        with photos, reviews and a &ldquo;Call&rdquo; button. You&apos;re nowhere. You may have even tried to set
        up a listing yourself and got stuck on verification, or it went live and then quietly vanished.
      </p>
      <p>
        <strong>You&apos;re not invisible because you&apos;re a worse business.</strong>{" "}Usually something small
        and fixable is stopping Google from showing you. We find it and fix it for you.
      </p>

      <h2>Why Google isn&apos;t showing you</h2>
      <ul>
        <li>
          <strong>No Business Profile, or one that was never verified.</strong>{" "}Without it you can&apos;t appear on
          Maps at all.
        </li>
        <li>
          <strong>The profile was suspended.</strong>{" "}This often happens after an edit, without any clear warning.
        </li>
        <li>
          <strong>The wrong category.</strong>{" "}If Google thinks you&apos;re a &ldquo;store&rdquo; when you&apos;re a
          &ldquo;clinic&rdquo;, you won&apos;t show for the searches that matter.
        </li>
        <li>
          <strong>Mismatched details.</strong>{" "}A different phone number or address on JustDial, Facebook and your
          website makes Google unsure you&apos;re real.
        </li>
        <li>
          <strong>Few or no reviews</strong>{" "}compared to competitors.
        </li>
        <li>
          <strong>No website, or one Google can&apos;t read.</strong>{" "}It&apos;s the single biggest source of
          search traffic you can own.
        </li>
      </ul>

      <h2>What it&apos;s costing you</h2>
      <p>
        Most people now find local businesses by searching on their phone and calling straight from the results.
        Every one of those searches you don&apos;t appear in is a customer who never knew you existed, and they
        don&apos;t come back later.
      </p>

      <PostHelpBox
        title="Not on Google? We'll get you there."
        landing="get-business-online-lucknow"
        landingLabel="See how we get businesses online"
        source="blog-get-business-on-google"
      >
        Tell us your business name and area. We&apos;ll check how Google sees you right now and tell you exactly
        what&apos;s stopping you from showing up, free. Then we can set everything up for you.
      </PostHelpBox>

      <h2>How we get you found</h2>
      <ol>
        <li>
          <strong>Google Business Profile, done properly.</strong>{" "}Created or recovered, verified, in the right
          category, with photos, hours and services filled in.
        </li>
        <li>
          <strong>A fast, simple website</strong>{" "}that Google understands, linked to your profile, with a click-to-call
          and WhatsApp button for customers.
        </li>
        <li>
          <strong>Consistent details everywhere</strong>, so Google trusts that your business is real and current.
        </li>
        <li>
          <strong>A simple way to collect reviews</strong>{" "}from happy customers, the thing that moves you up the
          local results most.
        </li>
      </ol>
      <p>
        You don&apos;t need to learn any of it. We set it up, show you the two or three things worth doing each
        month, and stay on call if anything breaks.
      </p>

      <h2>Watch out for &ldquo;Google&rdquo; sales calls</h2>
      <p>
        A Google Business Profile is free. If someone calls claiming to be from Google and asks for money to list or
        verify you, hang up. It isn&apos;t Google.
      </p>

      <h2>Ready to be found?</h2>
      <p>
        Whether you&apos;re starting from nothing or your listing has disappeared, <Link href="/contact">get in
        touch</Link>{" "}or see our <Link href="/get-business-online-lucknow">get your business online</Link>{" "}package. If
        you already have a website that isn&apos;t bringing in customers, start with a{" "}
        <Link href="/free-website-audit-lucknow">free website audit</Link>.
      </p>
    </>
  );
}
