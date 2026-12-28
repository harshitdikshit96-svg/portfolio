import Link from "next/link";
import { colors } from "@/lib/colors";
import { EXPERIENCE, SKILL_GROUPS, TALKS, SOCIAL } from "@/lib/data";
import ImageSlot from "@/components/ImageSlot";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";

export default function About() {
  return (
    <section data-screen-label="About" style={{ padding: "80px 0 40px", animation: "fadeUp 0.25s ease both" }}>
      <div style={{ fontSize: 13, color: colors.accent, marginBottom: 12 }}>
        {"// who I am"}
      </div>
      <h1 style={{ fontSize: "clamp(34px, 4.4vw, 50px)", margin: "0 0 22px", fontWeight: 700, letterSpacing: "-0.02em" }}>
        Harshit Dixit — freelance full-stack developer
      </h1>
      {/* One plain facts line (2026-12-27, docs/aeo-geo-roadmap.md Step 2):
          AI answers to "freelance Next.js developer for an MVP" quote the
          first lines of a page, so they should say what's on offer. The
          story below stays as the owner approved it. */}
      <p style={{ fontSize: 15, lineHeight: 1.7, color: colors.textDim, maxWidth: 700, margin: "-8px 0 24px" }}>
        Next.js, React and Node.js · taking on MVPs, websites, custom software and fixed-scope projects · based in
        Lucknow, working with businesses and startups across India
      </p>

      <div className="about-bio-grid" style={{ marginBottom: 20 }}>
        <div>
          <p style={{ fontSize: 17.5, lineHeight: 1.8, color: colors.textMuted, maxWidth: 700, margin: "0 0 20px" }}>
            I spent five years building consumer products at Bigbasket and Acko — a checkout doing five million
            orders a month, an insurance engine issuing fifty thousand policies a month. The work I actually
            remember is smaller than that: a content tool I extended so an operations team could publish a change
            themselves. Two working days of waiting became under ten minutes.
          </p>
          <p style={{ fontSize: 17.5, lineHeight: 1.8, color: colors.textMuted, maxWidth: 700, margin: 0 }}>
            It changed what I thought my job was. The problems I was paid to solve at that scale — a site too slow
            to trust, an enquiry form that had quietly stopped reaching anyone, a process eating two days of
            somebody’s week — were never really <em>big-company</em> problems. Most businesses have the same ones,
            and nobody whose job it is to notice. No test team, no one on call when it breaks, no product manager
            watching the numbers. When you’re the owner, a broken thing isn’t an incident ticket. It’s the month.
          </p>
          <p style={{ fontSize: 17.5, lineHeight: 1.8, color: colors.textMuted, maxWidth: 700, margin: "20px 0 0" }}>
            So that&rsquo;s the work now: the same standard I was held to at big-company scale, brought to
            businesses that will never have an engineering department of their own. Harder in some ways — no spec,
            no design system, no handover at 6pm, and the person asking is the person paying. I&rsquo;ve found I
            prefer that.
          </p>
          <p style={{ fontSize: 17.5, lineHeight: 1.8, color: colors.textMuted, maxWidth: 700, margin: "20px 0 0" }}>
            Two kinds of people come here. Businesses that need a{" "}
            <Link href="/services">website or software that actually works</Link> — including the unglamorous
            business of <Link href="/website-recovery-services">fixing one that has already broken</Link>. And
            startups and teams that need senior hands on a deadline:{" "}
            <Link href="/hire-full-stack-developer-india">full-stack work</Link>,{" "}
            <Link href="/mvp-development-startups-india">MVP builds</Link> and{" "}
            <Link href="/fractional-cto-india">technical leadership</Link>. Either way, the person on the first call
            is the person who does the work.
          </p>
        </div>
        <ImageSlot
          src="/images/about-portrait.webp"
          alt="Harshit Dixit portrait"
          width={220}
          height={260}
          shape="rounded"
          radius={14}
          placeholder="portrait photo"
          style={{ display: "block" }}
        />
      </div>

      <div style={{ fontSize: 13, color: colors.teal, margin: "40px 0 20px" }}>
        {"// 02 — experience"}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginBottom: 60,
          borderLeft: `1px solid ${colors.borderLight}`,
          paddingLeft: 30,
        }}
      >
        {EXPERIENCE.map((job) => (
          <Reveal key={job.company} delay={job.delay} style={{ position: "relative", paddingBottom: 34 }}>
            <span
              style={{
                position: "absolute",
                left: -35.5,
                top: 4,
                width: 9,
                height: 9,
                borderRadius: "50%",
                background: colors.accent,
                border: `2px solid ${colors.bg}`,
              }}
            />
            <div style={{ fontSize: 12, color: colors.textFaint, marginBottom: 6 }}>
              {job.period}
            </div>
            <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 3 }}>{job.role}</div>
            <div style={{ fontSize: 15, color: colors.accent, marginBottom: 10 }}>{job.company}</div>
            <div style={{ fontSize: 15.5, lineHeight: 1.7, color: colors.textDimmer, maxWidth: 640 }}>{job.desc}</div>
          </Reveal>
        ))}
      </div>

      <div className="about-two-col" style={{ marginBottom: 60 }}>
        <div>
          <div style={{ fontSize: 13, color: colors.teal, marginBottom: 18 }}>
            {"// education"}
          </div>
          <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 4 }}>IIIT Lucknow</div>
          <div style={{ fontSize: 15, color: colors.textDimmer }}>B.Tech, Information Technology — 2017 to 2021</div>
        </div>
        <div>
          <div style={{ fontSize: 13, color: colors.teal, marginBottom: 18 }}>
            {"// talks"}
          </div>
          {TALKS.map((talk, i) => (
            <div
              key={talk.org}
              style={{
                fontSize: 15.5,
                marginBottom: i === TALKS.length - 1 ? 0 : 10,
                color: i === 0 ? colors.text : colors.textDimmer,
              }}
            >
              <span style={{ fontWeight: 600, color: colors.text }}>{talk.org}</span> — {talk.topic}
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 13, color: colors.teal, marginBottom: 18 }}>
          {"// stack"}
        </div>
        {SKILL_GROUPS.map((grp) => (
          <Reveal
            key={grp.label}
            delay={grp.delay}
            style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 14, flexWrap: "wrap" }}
          >
            <div style={{ fontSize: 12, color: colors.textFaint, width: 78, flexShrink: 0 }}>
              {grp.label}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {grp.items.map((s) => (
                <span
                  key={s}
                  className="tag-chip"
                  style={{
                    fontSize: 12.5,
                    padding: "5px 11px",
                    borderRadius: 6,
                    background: colors.bgChip,
                    border: `1px solid ${colors.border}`,
                    color: colors.textChip,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <a
        href={SOCIAL.resumeHref}
        target="_blank"
        rel="noopener noreferrer"
        className="dashed-link"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          marginTop: 30,
          fontSize: 13,
          color: colors.textFaint,
          borderBottom: `1px dashed ${colors.borderStrong}`,
          paddingBottom: 2,
        }}
      >
        ↓ download resume (pdf)
      </a>

      <CtaBand />
    </section>
  );
}
