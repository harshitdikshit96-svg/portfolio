import Link from "next/link";
import { LIVE_PROJECTS } from "@/lib/data";

// "Businesses we've worked with" strip under the hero. Names are set as
// matching wordmarks rather than logos: only some clients have a usable logo
// file, and a row of mismatched logos looks worse than a uniform row of names.
// Each name links to that client's case study, so the claim can be checked.
// Order is the owner's (2026-12-13). Slugs must exist in lib/projects.js.
const CLIENT_SLUGS = ["airimation", "shroomly", "shivanji-group", "mushroom-dmr", "kenzmir"];

const CLIENTS = CLIENT_SLUGS.map((slug) => LIVE_PROJECTS.find((p) => p.slug === slug)).filter(Boolean);

export default function ClientStrip() {
  return (
    <section className="client-strip" aria-label="Clients">
      <p className="client-strip-label">Businesses we&apos;ve built for</p>
      <ul className="client-strip-list">
        {CLIENTS.map((c) => (
          <li key={c.slug}>
            <Link href={`/work/${c.slug}`} className="client-strip-name">
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
