// Server component: nothing here needs the browser, so none of it ships as
// client JavaScript. SiteChrome (a client component) receives it already
// rendered, via its `footer` prop, from app/layout.js.
import Link from "next/link";
import { NAV_DEFS, SOCIAL } from "@/lib/data";

// Deliberately its own dark island (neutral-900) rather than the site's
// light `colors.*` tokens — matches the "Harshit Creates" design, which
// keeps the footer dark for contrast regardless of page theme.
const footerColors = {
  // On the light theme the footer differentiated itself by being darker than
  // the page. On a dark page that reads as a hole, so it now differentiates by
  // sitting one step ABOVE the ground (card surface + a hairline top rule)
  // instead of below it.
  bg: "#0D0E12",
  heading: "#F3F5F8",
  text: "#D6DAE0",
  textMuted: "#949CA8",
  textFaint: "#79818D",
  accentHover: "#A8D832",
};

const linkStyle = { color: footerColors.text, fontSize: 14, textDecoration: "none" };

export default function Footer({ links = { lucknow: [], ncr: [], kanpur: [], india: [] } }) {
  const year = new Date().getFullYear();

  return (
    <footer style={{ position: "relative", zIndex: 1, background: footerColors.bg, color: footerColors.text }}>
      <div
        className="footer-grid"
        style={{ maxWidth: 1180, margin: "0 auto", padding: "64px 6vw 32px" }}
      >
        {/* Layout lives in globals.css (.footer-grid): a 5-column grid on
            desktop, brand on its own row above 4 columns on tablets, 2
            columns on phones. A wrapping flex row with space-between left
            orphaned columns pinned to opposite edges. */}
        <div className="footer-brand">
          <span style={{ fontSize: 20, fontWeight: 600, color: footerColors.heading }}>harshitcreates</span>
          <p style={{ marginTop: 10, fontSize: 14, color: footerColors.textMuted, maxWidth: "34ch" }}>
            Websites, technical consulting and freelance app development for founders and small businesses —
            remote-friendly, wherever you are.
          </p>
          <a
            href={`mailto:${SOCIAL.email}`}
            className="freelance-pill"
            style={{ marginTop: 16, borderColor: footerColors.textFaint, color: footerColors.text }}
          >
            <span className="freelance-pill-dot" style={{ background: "#44D4E2" }} />
            open to freelance
          </a>
        </div>

        <div className="footer-col">
          <span style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: footerColors.textFaint, marginBottom: 4 }}>
            Explore
          </span>
          {NAV_DEFS.map((item) => (
            <Link key={item.id} href={item.href} className="footer-link" style={linkStyle}>
              {item.label}
            </Link>
          ))}
        </div>

        {/* Sitewide links to every landing page. These carry the keywords
            the site is built to rank for, so each needs an internal link
            from every page rather than being reachable only by paid click.
            The lists arrive as props from app/layout.js — see the note
            there on why they aren't imported here. */}
        {[
          ["Lucknow", links.lucknow],
          ["Delhi NCR", links.ncr],
          ["Kanpur", links.kanpur],
          ["Across India", links.india],
        ].map(([heading, items]) => (
          <div key={heading} className="footer-col">
            <span style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: footerColors.textFaint, marginBottom: 4 }}>
              {heading}
            </span>
            {items.map((l) => (
              <Link key={l.href} href={l.href} className="footer-link" style={linkStyle}>
                {l.label}
              </Link>
            ))}
            {heading === "Across India" && (
              <>
                <Link href="/services#by-city" className="footer-link" style={{ ...linkStyle, color: footerColors.accentHover }}>
                  All services by city
                </Link>
                <Link href="/hi" lang="hi" hrefLang="hi" className="footer-link" style={{ ...linkStyle, color: footerColors.accentHover }}>
                  हिंदी में जानकारी
                </Link>
              </>
            )}
          </div>
        ))}

        <div className="footer-col">
          <span style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: footerColors.textFaint, marginBottom: 4 }}>
            Elsewhere
          </span>
          {/* Allow a line break only after the "@", never mid-domain. */}
          <a href={`mailto:${SOCIAL.email}`} className="footer-link" style={linkStyle}>
            {SOCIAL.email.split("@")[0]}@<wbr />
            {SOCIAL.email.split("@")[1]}
          </a>
          <a href={SOCIAL.resumeHref} target="_blank" rel="noopener noreferrer" className="footer-link" style={linkStyle}>
            resume
          </a>
          <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link" style={linkStyle}>
            linkedin
          </a>
          <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="footer-link" style={linkStyle}>
            github
          </a>
          {SOCIAL.gbpUrl && (
            <a href={SOCIAL.gbpUrl} target="_blank" rel="noopener noreferrer" className="footer-link" style={linkStyle}>
              google reviews
            </a>
          )}
          <span style={{ color: footerColors.textMuted, fontSize: 14, marginTop: 4 }}>Lucknow, Uttar Pradesh</span>
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "16px 6vw 28px", fontSize: 12, color: footerColors.textFaint }}>
        © {year} harshitcreates · Lucknow, India. Every project is quoted as one fixed figure before work starts. ·{" "}
        <Link href="/privacy" className="footer-link" style={{ color: footerColors.textFaint }}>
          Privacy
        </Link>
      </div>
    </footer>
  );
}

