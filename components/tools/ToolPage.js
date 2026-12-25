import Link from "next/link";
import { colors } from "@/lib/colors";
import { findTool } from "@/lib/tools";
import JsonLd from "@/components/JsonLd";
import ToolCtaLink from "@/components/tools/ToolCtaLink";
import { webApplicationSchema, faqPageSchema } from "@/lib/schema";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";

/**
 * One free-tool page (/tools/<slug>), rendered from its entry in lib/tools.js.
 * Server component: the copy, FAQ and links are plain HTML from first paint.
 * The interactive widget arrives as `children` from the route file, so each
 * route ships only its own widget's JavaScript, never the other tools'.
 */
export default function ToolPage({ slug, children }) {
  const tool = findTool(slug);
  const related = (tool.related || []).map(findTool).filter(Boolean);
  const path = `/tools/${tool.slug}`;

  return (
    <section data-screen-label={tool.navLabel} style={{ padding: "56px 0 40px", animation: "fadeUp 0.25s ease both" }}>
      <JsonLd
        schema={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Free tools", path: "/tools" },
            { name: tool.navLabel, path },
          ]),
          webApplicationSchema({
            name: tool.h1,
            description: tool.metaDescription,
            path,
            category: tool.group === "uploads" ? "MultimediaApplication" : "BusinessApplication",
          }),
          faqPageSchema(tool.faqs),
        ]}
      />

      <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: colors.textFaint, marginBottom: 18 }}>
        <Link href="/tools" style={{ color: colors.textDimmer }}>
          Free tools
        </Link>{" "}
        <span aria-hidden="true">/</span> <span>{tool.navLabel}</span>
      </nav>

      <div style={{ fontSize: 13, color: colors.accent, marginBottom: 12 }}>{tool.kicker}</div>
      <h1
        style={{
          fontSize: "clamp(30px, 4.4vw, 48px)",
          margin: "0 0 16px",
          letterSpacing: "-0.02em",
          maxWidth: 780,
          lineHeight: 1.1,
        }}
      >
        {tool.h1}
      </h1>
      <p style={{ fontSize: 17, lineHeight: 1.75, color: colors.textDim, maxWidth: 680, margin: "0 0 32px" }}>
        {tool.lede}
      </p>

      <ToolBench slug={tool.slug}>{children}</ToolBench>

      <h2 className="sr-only">How it works</h2>
      <ol className="tl-steps">
        {tool.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>

      {tool.sections.map((section) => (
        <div key={section.heading} style={{ maxWidth: 720, marginBottom: 48 }}>
          <h2 style={{ fontSize: "clamp(22px,2.6vw,28px)", margin: "0 0 14px", letterSpacing: "-0.01em" }}>
            {section.heading}
          </h2>
          {(section.paragraphs || []).map((para) => (
            <p key={para} style={{ fontSize: 16, lineHeight: 1.8, color: colors.textDimmer, margin: "0 0 14px" }}>
              {para}
            </p>
          ))}
          {section.bullets && (
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 7 }}>
              {section.bullets.map((b) => (
                <li key={b} style={{ fontSize: 15.5, lineHeight: 1.7, color: colors.textDimmer }}>
                  {b}
                </li>
              ))}
            </ul>
          )}
          {section.code && (
            <pre className="tl-code">
              <code>{section.code}</code>
            </pre>
          )}
        </div>
      ))}

      {tool.bridge && (
        <aside className="tl-bridge">
          <div>
            <h2>{tool.bridge.heading}</h2>
            <p>{tool.bridge.text}</p>
          </div>
          <ToolCtaLink tool={tool.slug} href={tool.bridge.href} className="btn-primary" style={{ display: "inline-block" }}>
            {tool.bridge.label} →
          </ToolCtaLink>
        </aside>
      )}

      <h2 style={{ fontSize: "clamp(22px,2.6vw,28px)", margin: "0 0 20px", letterSpacing: "-0.01em" }}>
        Questions people ask
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 56, maxWidth: 780 }}>
        {tool.faqs.map((f) => (
          <details key={f.question} className="faq-item">
            <summary>{f.question}</summary>
            <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.7, color: colors.textDimmer }}>{f.answer}</p>
          </details>
        ))}
      </div>

      {related.length > 0 && (
        <nav aria-label="More free tools" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: "clamp(20px,2.2vw,24px)", margin: "0 0 16px", letterSpacing: "-0.01em" }}>
            More free tools
          </h2>
          <div className="tl-cards">
            {related.map((t) => (
              <ToolCard key={t.slug} tool={t} />
            ))}
          </div>
          <p style={{ marginTop: 18, fontSize: 14.5 }}>
            <Link href="/tools">All free tools →</Link>
          </p>
        </nav>
      )}
    </section>
  );
}

/** The console-style frame every widget sits in. */
export function ToolBench({ slug, children }) {
  return (
    <div className="tl-bench">
      <div className="tl-bench-head">
        <span className="tl-path">
          ~/tools/<b>{slug}</b>
        </span>
        <span className="tl-local">
          <span className="tl-local-dot" aria-hidden="true" />
          runs in your browser · nothing is uploaded
        </span>
      </div>
      {children}
    </div>
  );
}

export function ToolCard({ tool }) {
  return (
    <Link href={`/tools/${tool.slug}`} className="tl-card">
      <span className="tl-card-path">~/tools/{tool.slug}</span>
      <strong>{tool.cardTitle}</strong>
      <span>{tool.cardText}</span>
      <em>Open the tool →</em>
    </Link>
  );
}

export function toolMetadata(slug) {
  const tool = findTool(slug);
  return pageMetadata({
    title: tool.metaTitle,
    description: tool.metaDescription,
    path: `/tools/${tool.slug}`,
  });
}
