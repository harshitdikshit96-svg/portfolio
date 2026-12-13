import Link from "next/link";
import { colors } from "@/lib/colors";
import { WHATSAPP_URL_HI } from "@/lib/site";
import { HI_PAGES } from "@/lib/hindi";
import { faqPageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import CalendlyLink from "@/components/CalendlyLink";
import LeadActions from "@/components/LeadActions";

// Small building blocks shared by the Hindi homepage and the Hindi pages.
// No letter-spacing on any Hindi text: tracking pulls apart the headline
// bar (shirorekha) that joins Devanagari letters.

export const hiH2 = { fontSize: "clamp(24px, 2.8vw, 34px)", lineHeight: 1.35, margin: "0 0 14px", fontWeight: 700 };
export const hiKicker = { display: "inline-block", fontSize: 14, fontWeight: 700, color: colors.accentDeep, marginBottom: 8 };
export const hiBody = { fontSize: 16.5, lineHeight: 1.85, color: colors.textDimmer, margin: "0 0 16px", maxWidth: "62ch" };

export const HI_LEAD_LABELS = { call: "अभी कॉल करें", whatsapp: "WhatsApp पर बात करें" };
export const HI_BAR_LABELS = { call: "कॉल", whatsapp: "WhatsApp", form: "कॉल बुक करें" };

export function HindiBookingLink({ className = "btn-ghost" }) {
  return <CalendlyLink className={className}>मुफ़्त 30 मिनट की कॉल बुक करें</CalendlyLink>;
}

// Call / WhatsApp / booking, in that order (see LeadActions for why the
// phone comes first for this audience).
export function HindiContactRow({ source }) {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <LeadActions source={source} labels={HI_LEAD_LABELS} whatsappUrl={WHATSAPP_URL_HI} />
      <HindiBookingLink />
    </div>
  );
}

// Questions as <details>, with the FAQPage schema built from the same array
// so the two can't drift (see FaqSection.js).
export function HindiFaq({ items, heading = "लोग अक्सर पूछते हैं" }) {
  return (
    <section style={{ margin: "0 0 80px", maxWidth: 780 }}>
      <JsonLd schema={faqPageSchema(items)} />
      <h2 style={hiH2}>{heading}</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
        {items.map((item) => (
          <details key={item.question} className="faq-item">
            <summary>{item.question}</summary>
            <p style={{ margin: "10px 0 0", fontSize: 16, lineHeight: 1.85, color: colors.textDimmer }}>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function HindiCta({ source, heading = "मुफ़्त कॉल पर बात कीजिए" }) {
  return (
    <section
      style={{
        margin: "0 0 80px",
        padding: "32px clamp(20px, 4vw, 40px)",
        borderRadius: 10,
        background: colors.accentTint,
        border: `1px solid ${colors.accentBorderSoft}`,
      }}
    >
      <h2 style={hiH2}>{heading}</h2>
      <p style={{ ...hiBody, marginBottom: 24 }}>
        अपना काम हिंदी में बताइए, कोई टेक्निकल शब्द जानने की ज़रूरत नहीं। कॉल पर साफ़ जवाब मिलेगा कि क्या बनेगा, कितने
        समय में, और कितने में। बात करने का कोई पैसा नहीं।
      </p>
      <HindiContactRow source={source} />
    </section>
  );
}

// Cards linking the Hindi pages (all, or the given slugs).
export function HindiPageLinks({ slugs, heading }) {
  const pages = slugs ? slugs.map((s) => HI_PAGES.find((p) => p.slug === s)).filter(Boolean) : HI_PAGES;
  return (
    <nav aria-label={heading} style={{ margin: "0 0 80px" }}>
      <h2 style={hiH2}>{heading}</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 14,
          marginTop: 20,
        }}
      >
        {pages.map((p) => (
          <Link
            key={p.slug}
            href={`/hi/${p.slug}`}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              padding: "20px 22px",
              borderRadius: 10,
              background: colors.bgCard,
              border: `1px solid ${colors.border}`,
              color: "inherit",
              textDecoration: "none",
            }}
          >
            <span style={{ fontSize: 13.5, color: colors.accentDeep, fontWeight: 600 }}>{p.kicker}</span>
            <span style={{ fontSize: 17.5, fontWeight: 700, lineHeight: 1.45 }}>{p.h1}</span>
            <span style={{ fontSize: 14.5, color: colors.accent, marginTop: "auto" }}>पढ़ें →</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
