import Link from "next/link";
import { colors } from "@/lib/colors";
import { LIVE_PROJECTS, TEMPLATE_PROJECTS, SITE_URL } from "@/lib/data";
import { CALENDLY_URL, WHATSAPP_URL_HI } from "@/lib/site";
import { findHindiPage } from "@/lib/hindi";
import { HI_PAIRS, languageAlternates } from "@/lib/hindiPairs";
import { serviceSchema, PERSON_ID, BUSINESS_ID, WEBSITE_ID } from "@/lib/schema";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import MobileLeadBar from "@/components/MobileLeadBar";
import { HindiContactRow, HindiCta, HindiFaq, HindiPageLinks, HI_BAR_LABELS, hiBody, hiH2 } from "@/components/HindiParts";

const AREA = {
  lucknow: { "@type": "City", name: "Lucknow", containedInPlace: { "@type": "State", name: "Uttar Pradesh" } },
  india: { "@type": "Country", name: "India" },
};

const EN_BY_HI = Object.fromEntries(Object.entries(HI_PAIRS).map(([en, hi]) => [hi, en]));

/**
 * One Hindi page from lib/hindi.js: a service page (kind "service") or the
 * guide (kind "guide"). Mobile-first and short on chrome: the call and
 * WhatsApp buttons sit under the opening paragraph, the mobile bar keeps
 * them one thumb away, and there is no enquiry form (it's English-only, and
 * this audience calls).
 */
export default function HindiPage({ page }) {
  const path = `/hi/${page.slug}`;
  const allProjects = [...LIVE_PROJECTS, ...TEMPLATE_PROJECTS];
  const proof = (page.proofSlugs || []).map((s) => allProjects.find((p) => p.slug === s)).filter(Boolean);
  const english = EN_BY_HI[path];

  const graph =
    page.kind === "guide"
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${SITE_URL}${path}#article`,
          headline: page.h1,
          description: page.metaDescription,
          url: `${SITE_URL}${path}`,
          mainEntityOfPage: `${SITE_URL}${path}`,
          datePublished: page.datePublished,
          dateModified: page.dateModified || page.datePublished,
          author: { "@id": PERSON_ID },
          publisher: { "@id": BUSINESS_ID },
          isPartOf: { "@id": WEBSITE_ID },
          image: `${SITE_URL}/opengraph-image`,
          inLanguage: "hi-IN",
        }
      : {
          ...serviceSchema({
            name: page.h1,
            serviceType: page.serviceType,
            description: page.metaDescription,
            path,
            areaServed: AREA[page.region] || AREA.india,
          }),
          inLanguage: "hi-IN",
        };

  return (
    <article data-screen-label={page.navLabel} style={{ padding: "56px 0 40px", animation: "fadeUp 0.25s ease both" }}>
      <JsonLd schema={graph} />

      <div style={{ fontSize: 14, fontWeight: 600, color: colors.accent, marginBottom: 12 }}>{page.kicker}</div>
      <h1 style={{ fontSize: "clamp(30px, 4.4vw, 48px)", lineHeight: 1.3, margin: "0 0 20px", maxWidth: 780 }}>{page.h1}</h1>
      <p style={{ ...hiBody, fontSize: 18, color: colors.textDim, maxWidth: 680, marginBottom: 28 }}>{page.lede}</p>

      <div style={{ marginBottom: 56 }}>
        <HindiContactRow source={path} />
        {english && (
          <p style={{ fontSize: 14, color: colors.textFaint, margin: "16px 0 0" }}>
            <Link href={english} hrefLang="en" lang="en" style={{ color: colors.textFaint }}>
              Read this page in English
            </Link>
          </p>
        )}
      </div>

      {page.problem && (
        <section style={{ marginBottom: 56, maxWidth: 680 }}>
          <h2 style={hiH2}>क्या आपके साथ भी ऐसा हो रहा है?</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
            {page.problem.map((line) => (
              <div
                key={line}
                style={{
                  padding: "14px 18px",
                  background: colors.bgCard,
                  border: `1px solid ${colors.border}`,
                  borderRadius: 10,
                  fontSize: 16.5,
                  lineHeight: 1.75,
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </section>
      )}

      {page.sections.map((section) => {
        const List = section.ordered ? "ol" : "ul";
        return (
          <section key={section.heading} style={{ maxWidth: 700, marginBottom: 52 }}>
            <h2 style={hiH2}>{section.heading}</h2>
            {section.bullets && (
              <List style={{ margin: "0 0 16px", paddingLeft: 22, display: "flex", flexDirection: "column", gap: 10 }}>
                {section.bullets.map((b) => (
                  <li key={b} style={{ fontSize: 16.5, lineHeight: 1.8, color: colors.textDimmer }}>
                    {b}
                  </li>
                ))}
              </List>
            )}
            {(section.paragraphs || []).map((para) => (
              <p key={para} style={hiBody}>
                {para}
              </p>
            ))}
            {section.link && (
              <Link href={section.link.href} style={{ fontSize: 15.5, color: colors.accent }}>
                {section.link.label} →
              </Link>
            )}
          </section>
        );
      })}

      {proof.length > 0 && (
        <section style={{ marginBottom: 64 }}>
          <h2 style={hiH2}>असली काम, जिसे आप खुद देख सकते हैं</h2>
          <p style={{ ...hiBody, marginBottom: 24 }}>कोई नकली रिव्यू या स्टॉक फ़ोटो नहीं। (पूरी कहानी अंग्रेज़ी में है।)</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
            {proof.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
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
                <span lang="en" style={{ fontSize: 16.5, fontWeight: 600 }}>{p.name}</span>
                <span lang="en" style={{ fontSize: 14, lineHeight: 1.6, color: colors.textDimmer }}>{p.outcome ?? p.tagline}</span>
                <span style={{ fontSize: 14.5, color: colors.accent, marginTop: "auto" }}>काम देखें →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <HindiCta source={path} />

      <HindiFaq items={page.faqs} />

      <HindiPageLinks slugs={page.related} heading="ये भी पढ़ें" />

      <MobileLeadBar labels={HI_BAR_LABELS} whatsappUrl={WHATSAPP_URL_HI} formHref={CALENDLY_URL} formExternal />
    </article>
  );
}

export function hindiPageMetadata(slug) {
  const page = findHindiPage(slug);
  const path = `/hi/${slug}`;
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path,
    type: page.kind === "guide" ? "article" : "website",
    languages: languageAlternates(path),
    locale: "hi_IN",
  });
}

export function HindiPageRoute({ slug }) {
  const page = findHindiPage(slug);
  return (
    <>
      <JsonLd
        schema={breadcrumbJsonLd([
          { name: "होम", path: "/hi" },
          { name: page.navLabel, path: `/hi/${page.slug}` },
        ])}
      />
      <HindiPage page={page} />
    </>
  );
}
