import { colors } from "@/lib/colors";
import { LIVE_PROJECTS, TEMPLATE_PROJECTS, SITE_URL } from "@/lib/data";
import TileCarousel from "@/components/TileCarousel";
import ProjectCard from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import GbpSection from "@/components/GbpSection";
import JsonLd from "@/components/JsonLd";

// One ListItem/CreativeWork per project so both classic search and answer
// engines can extract "here are Harshit's actual projects" as structured
// entities rather than only unstructured card copy — `url` points at the
// live site when one exists, the case-study page otherwise, so every
// entry resolves to something real either way.
function projectsJsonLd(projects) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.name,
        description: p.tagline,
        url: p.url || `${SITE_URL}/work/${p.slug}`,
        creator: { "@id": `${SITE_URL}/#business` },
        keywords: p.tags.join(", "),
      },
    })),
  };
}

export default async function Work() {
  // Thumbnails are static files in public/images, refreshed by hand with
  // `npm run thumbnails` (scripts/capture-thumbnails.mjs).
  const liveProjects = LIVE_PROJECTS;
  const templateProjects = TEMPLATE_PROJECTS;
  const allProjectsJsonLd = projectsJsonLd([...liveProjects, ...templateProjects]);

  return (
    <section data-screen-label="Work" style={{ padding: "80px 0 40px", animation: "fadeUp 0.25s ease both" }}>
      <JsonLd schema={allProjectsJsonLd} />

      <div style={{ fontSize: 13, color: colors.accent, marginBottom: 12 }}>
        {"// people we've helped"}
      </div>
      <h1 style={{ fontSize: "clamp(34px, 4.4vw, 50px)", margin: "0 0 16px", fontWeight: 700, letterSpacing: "-0.02em" }}>
        Real problems, solved
      </h1>
      <p style={{ fontSize: 17, color: colors.textDimmer, maxWidth: 640, margin: "0 0 60px", lineHeight: 1.65 }}>
        A group of companies drowning in registers, a society whose website vanished overnight, a new brand that
        needed to be trusted from day one. Every project here started with someone stuck on a problem. Read how we
        helped, how it was delivered, and where they are now.
      </p>

      <div style={{ marginBottom: 80 }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: colors.accentDeep, marginBottom: 8 }}>
          Client stories
        </div>
        <h2 style={{ fontSize: "clamp(22px,2.6vw,30px)", fontWeight: 700, margin: "0 0 8px", letterSpacing: "-0.01em" }}>
          Businesses and people we&apos;ve helped.
        </h2>
        <p style={{ fontSize: 15, color: colors.textDim, maxWidth: 640, margin: "0 0 28px" }}>
          Live websites, apps and business software, each one built around a real person&apos;s problem.
        </p>
        <TileCarousel label="live projects">
          {liveProjects.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </TileCarousel>
      </div>

      <div style={{ marginBottom: 40 }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: colors.accentDeep, marginBottom: 8 }}>
          Products, packages &amp; demos
        </div>
        <h2 style={{ fontSize: "clamp(22px,2.6vw,30px)", fontWeight: 700, margin: "0 0 8px", letterSpacing: "-0.01em" }}>
          Ready-made fixes for everyday problems.
        </h2>
        <p style={{ fontSize: 15, color: colors.textDim, maxWidth: 640, margin: "0 0 28px" }}>
          Things we built because we saw the same problem again and again: restaurant ordering, clinic bookings,
          quick enquiries. Most can be set up for your business in days.
        </p>
        <TileCarousel label="template projects">
          {templateProjects.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </TileCarousel>
      </div>

      <div style={{ marginBottom: 40 }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: colors.accentDeep, marginBottom: 8 }}>
          Reviews
        </div>
        <h2 style={{ fontSize: "clamp(22px,2.6vw,30px)", fontWeight: 700, margin: "0 0 8px", letterSpacing: "-0.01em" }}>
          Don&apos;t just take the screenshots&apos; word for it.
        </h2>
        <p style={{ fontSize: 15, color: colors.textDim, maxWidth: 620, margin: "0 0 24px" }}>
          No cherry-picked quotes here — real, verifiable reviews live on the Google Business Profile below. Read
          them there, or leave one yourself if we&apos;ve worked together.
        </p>
        <GbpSection />
      </div>

      <CtaBand
        heading="Stuck on something similar?"
        subtext="Tell us what's going wrong. We'll tell you honestly how we can help."
      />
    </section>
  );
}
