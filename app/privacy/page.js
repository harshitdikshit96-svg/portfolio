import Link from "next/link";
import { colors } from "@/lib/colors";
import { SOCIAL } from "@/lib/data";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

// Plain-language privacy policy. Describes only what this codebase actually
// does: the two lead forms (app/api/contact, app/api/package-requests →
// Neon Postgres), GTM/GA4 + Google Ads measurement (lib/gtmLoader.js), and
// the read-only Google reviews section (lib/gbpReviews.js). Update it when
// any of those change. Also the privacy link on the Google Cloud OAuth
// consent screen for the Business Profile API sign-in.

const UPDATED = "27 November 2026";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "What harshitcreates collects through this website, why we collect it, where it's stored, who can see it, and how to have it deleted.",
  path: "/privacy",
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: "/privacy" },
]);

const h2 = { fontSize: 20, fontWeight: 650, margin: "40px 0 12px", color: colors.text };
const p = { fontSize: 15.5, lineHeight: 1.7, color: colors.textDim, margin: "0 0 14px" };
const li = { ...p, margin: "0 0 8px" };
const a = { color: colors.accent };

export default function Page() {
  return (
    <>
      <JsonLd schema={breadcrumbs} />
      <article style={{ maxWidth: 720, margin: "0 auto", padding: "120px 0 80px" }}>
        <h1 style={{ fontSize: "clamp(28px, 3.6vw, 40px)", fontWeight: 700, margin: "0 0 8px" }}>Privacy Policy</h1>
        <p style={{ ...p, color: colors.textFaint, fontSize: 14 }}>Last updated {UPDATED}</p>

        <p style={p}>
          This website (www.harshitcreates.in) is run by Harshit Dixit, trading as harshitcreates, Lucknow, Uttar
          Pradesh, India. This page explains what information the site collects, why, and what you can ask us to do
          with it. Questions go to <a style={a} href={`mailto:${SOCIAL.email}`}>{SOCIAL.email}</a>.
        </p>

        <h2 style={h2}>What we collect</h2>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={li}>
            <strong>Contact form:</strong>{" "}your name, phone number, and optionally your email, the service you&apos;re
            interested in and your message, plus which page of the site you sent it from.
          </li>
          <li style={li}>
            <strong>Package requests:</strong>{" "}your name, phone number and the package and add-ons you selected.
          </li>
          <li style={li}>
            <strong>Usage analytics:</strong>{" "}Google Tag Manager and Google Analytics record pages visited, approximate
            location, device and browser, and actions such as tapping Call or WhatsApp or submitting a form. If you
            arrive from a Google ad, the ad-click identifier is used to measure whether the ad led to an enquiry.
            These tools use cookies.
          </li>
          <li style={li}>
            <strong>Email, WhatsApp or phone:</strong>{" "}if you contact us directly, we keep that conversation to reply
            and to do the work.
          </li>
        </ul>

        <h2 style={h2}>Why</h2>
        <p style={p}>
          To reply to your enquiry, quote and deliver the work you ask for, and understand which pages and ads bring
          in enquiries so the site can be improved. We don&apos;t sell your information, and we don&apos;t use it
          for anything unrelated to your enquiry.
        </p>

        <h2 style={h2}>Where it&apos;s stored and who else sees it</h2>
        <p style={p}>
          Form submissions are stored in a database hosted by Neon (Postgres), and the site is hosted on Vercel.
          Analytics and advertising data is processed by Google under{" "}
          <a style={a} href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google&apos;s privacy policy
          </a>
          . These providers may store data outside India. Nobody else receives your details unless the law requires
          it.
        </p>

        <h2 style={h2}>Google reviews on this site</h2>
        <p style={p}>
          The reviews section shows public reviews of our own Google Business Profile, fetched from Google at most
          once a day. Where we connect to Google&apos;s Business Profile API, it is only to read our own
          profile&apos;s reviews and rating; that access isn&apos;t used for anything else or shared, and our use of
          information received from Google APIs follows the{" "}
          <a
            style={a}
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google API Services User Data Policy
          </a>
          , including its Limited Use requirements. Reviewers&apos; names and photos are shown as Google provides
          them.
        </p>

        <h2 style={h2}>How long we keep it</h2>
        <p style={p}>
          Enquiries are kept while we&apos;re talking or working together, and for a reasonable period afterwards for
          our records. Analytics data is kept for Google Analytics&apos; configured retention period.
        </p>

        <h2 style={h2}>Your choices</h2>
        <p style={p}>
          You can ask to see, correct or delete the details you&apos;ve sent us by emailing{" "}
          <a style={a} href={`mailto:${SOCIAL.email}`}>{SOCIAL.email}</a>. You can block or clear cookies in your
          browser, or opt out of Google Analytics with Google&apos;s{" "}
          <a style={a} href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
            browser add-on
          </a>
          ; the site works the same without them.
        </p>

        <h2 style={h2}>Changes</h2>
        <p style={p}>
          If this policy changes, the updated version will be posted here with a new date.{" "}
          <Link style={a} href="/contact">
            Get in touch
          </Link>{" "}
          with any questions.
        </p>
      </article>
    </>
  );
}
