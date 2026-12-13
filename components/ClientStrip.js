import Link from "next/link";
import { LIVE_PROJECTS } from "@/lib/data";

// Client strip under the hero: a full-bleed band where the clients' brand
// names drift slowly and endlessly (modelled on the Rituqala site's strip).
// Brand names, never logos (owner, 2026-12-13). A client with a case study
// links to it; one without (slug: null) shows as plain text. Order is the
// owner's. Slugs must exist in lib/projects.js.
//
// The row is rendered twice so the loop is seamless: each copy animates to
// -100% of its own width, so when the first copy has fully left, the second
// sits exactly where the first started. The copy is hidden from assistive
// tech and keyboard focus. Pauses on hover/focus; with reduced motion it
// becomes one static, wrapping row.
const CLIENT_LIST = [
  { slug: "airimation" },
  { slug: "shroomly" },
  { slug: "shivanji-group" },
  { slug: "mushroom-dmr" },
  { slug: "kenzmir" },
  { slug: null, name: "Rituqalaa" },
];

const CLIENTS = CLIENT_LIST.map(({ slug, name }) => {
  if (!slug) return { slug: null, name };
  const p = LIVE_PROJECTS.find((x) => x.slug === slug);
  return p ? { slug, name: p.name } : null;
}).filter(Boolean);

function Row({ copy = false }) {
  return (
    <ul className="client-strip-row" aria-hidden={copy || undefined}>
      {/* Five names are narrower than a wide screen, so each copy repeats
          the list to always be wider than the viewport. */}
      {[0, 1].flatMap((rep) =>
        CLIENTS.map((c) => (
          <li key={`${rep}-${c.name}`} className="client-strip-item" aria-hidden={rep > 0 || undefined}>
            {c.slug ? (
              <Link
                href={`/work/${c.slug}`}
                className="client-strip-name"
                tabIndex={copy || rep > 0 ? -1 : undefined}
              >
                {c.name}
              </Link>
            ) : (
              <span className="client-strip-name">{c.name}</span>
            )}
            <span className="client-strip-dot" aria-hidden="true" />
          </li>
        ))
      )}
    </ul>
  );
}

export default function ClientStrip() {
  return (
    <section className="client-strip" aria-labelledby="client-strip-title">
      <h2 id="client-strip-title" className="sr-only">
        Businesses we&apos;ve built for
      </h2>
      <div className="client-strip-track">
        <Row />
        <Row copy />
      </div>
    </section>
  );
}
