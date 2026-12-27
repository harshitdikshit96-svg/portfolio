import Link from "next/link";
import { colors } from "@/lib/colors";
import { TOOLS, TOOL_GROUPS } from "@/lib/tools";
import { ToolCard } from "@/components/tools/ToolPage";
import JsonLd from "@/components/JsonLd";
import ToolCtaLink from "@/components/tools/ToolCtaLink";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/data";

export const metadata = pageMetadata({
  title: "Free Tools for Indian Businesses",
  description:
    "Free invoice, GST bill, receipt and salary slip formats, a GST calculator, UPI and Google review QR codes, and photo tools for forms. Nothing is uploaded.",
  path: "/tools",
});

const PROMISES = [
  ["Runs in your browser", "Nothing you type or upload is sent to a server."],
  ["Made for India", "Lakh and crore, GST, UPI, and the limits Indian forms use."],
  ["Free, no sign-up", "Open it, use it, download the result. That's all."],
];

export default function ToolsHub() {
  return (
    <section data-screen-label="Free tools" style={{ padding: "64px 0 40px", animation: "fadeUp 0.25s ease both" }}>
      <JsonLd
        schema={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Free tools", path: "/tools" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Free tools by Harshit Creates",
            itemListElement: TOOLS.map((t, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: t.cardTitle,
              url: `${SITE_URL}/tools/${t.slug}`,
            })),
          },
        ]}
      />

      <div style={{ fontSize: 13, color: colors.accent, marginBottom: 12 }}>{"// free tools · no sign-up"}</div>
      <h1 style={{ fontSize: "clamp(32px, 4.8vw, 54px)", margin: "0 0 18px", letterSpacing: "-0.02em", maxWidth: 820, lineHeight: 1.08 }}>
        Free tools for the paperwork every business does
      </h1>
      <p style={{ fontSize: 17.5, lineHeight: 1.75, color: colors.textDim, maxWidth: 680, margin: "0 0 36px" }}>
        Bills, receipts, payslips, the GST on a price, a QR for your counter, a photo that finally fits the form. Small jobs
        that eat an hour, done in a minute. We build software for businesses; these are the pieces we could give away.
      </p>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: "0 0 64px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 12,
        }}
      >
        {PROMISES.map(([title, text]) => (
          <li
            key={title}
            style={{
              padding: "16px 18px",
              borderRadius: 10,
              border: `1px solid ${colors.border}`,
              background: colors.bgCard,
            }}
          >
            <div style={{ display: "flex", gap: 8, alignItems: "baseline", fontWeight: 600, fontSize: 15.5 }}>
              <span style={{ color: colors.teal }}>✓</span>
              {title}
            </div>
            <div style={{ fontSize: 14, lineHeight: 1.6, color: colors.textDimmer, marginTop: 4 }}>{text}</div>
          </li>
        ))}
      </ul>

      {TOOL_GROUPS.map((g) => {
        const tools = TOOLS.filter((t) => t.group === g.id);
        if (!tools.length) return null;
        return (
          <div key={g.id} style={{ marginBottom: 56 }}>
            <h2 style={{ fontSize: "clamp(22px,2.6vw,28px)", margin: "0 0 6px", letterSpacing: "-0.01em" }}>{g.title}</h2>
            <p style={{ fontSize: 15, color: colors.textDim, margin: "0 0 20px" }}>{g.text}</p>
            <div className="tl-cards">
              {tools.map((t) => (
                <ToolCard key={t.slug} tool={t} />
              ))}
            </div>
          </div>
        );
      })}

      <aside className="tl-bridge">
        <div>
          <h2>Need something these don&apos;t do?</h2>
          <p>
            Billing that tracks stock, a quotation that turns into an order, a form that fills itself. That&apos;s the
            software we build for businesses every week.
          </p>
        </div>
        <ToolCtaLink tool="hub" href="/contact" className="btn-primary" style={{ display: "inline-block" }}>
          Tell us what you need →
        </ToolCtaLink>
      </aside>
    </section>
  );
}
