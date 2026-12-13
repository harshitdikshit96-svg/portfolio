# SEO keyword targets

## Keyword → page map (September 2026)

One page per search intent. If a new keyword fits an existing page's
intent, add it to that page's `keywords` in `lib/landings.js` rather than
creating a second page for it — two pages chasing one query split the
signal. Landing-page copy lives in `lib/landings.js`; posts in `lib/blog/`.

### Lucknow

| Page | Head term | Also written for |
|---|---|---|
| `/` (homepage) | website & software developer (no city since 2026-12-13) | freelance website developer, small business website developer |
| `/website-design-lucknow` | website design lucknow | website developer in lucknow, best website developer in lucknow, website developer near me |
| `/seo-services-lucknow` | seo services lucknow | seo expert in lucknow, best seo company in lucknow, local seo services in lucknow |
| `/software-development-lucknow` | custom software development lucknow | custom software developer in lucknow, software development company in lucknow near me |
| `/ecommerce-website-development-lucknow` | ecommerce website development lucknow | ecommerce website developer lucknow |
| `/website-redesign-lucknow` | website redesign services lucknow | website redesign lucknow |
| `/digital-marketing-lucknow` | digital marketing agency lucknow | google ads management lucknow |
| `/crm-software-development-lucknow` | crm software development lucknow | crm development company in lucknow, custom crm software lucknow, lead management software for small business, whatsapp crm |
| `/erp-software-development-lucknow` | erp software development lucknow | erp software company in lucknow, custom erp for small business, inventory management software lucknow |
| `/free-website-audit-lucknow` | free website audit lucknow | website seo audit, free seo audit, why is my website not showing on google |
| `/get-business-online-lucknow` | take my business online lucknow | how to get my business online, new website for my business, online presence for small business |

### Delhi NCR (added 2026-12-13, see docs/seo-city-expansion-plan.md)

Copy in `lib/cityLandings/<city>.js`. No Keyword Planner volumes yet.

| Page | Head term | Also written for |
|---|---|---|
| `/website-design-noida` | website design noida | website developer in noida, website designer in noida, web design company noida, business website noida |
| `/seo-services-noida` | seo services noida | seo company in noida, seo expert in noida, local seo noida, seo agency noida |
| `/ecommerce-website-development-noida` | ecommerce website development noida | ecommerce website developer noida, online store development noida, ecommerce company in noida |
| `/software-development-noida` | custom software development noida | software development company in noida, custom software developer noida, crm software noida, software company noida |
| `/website-design-greater-noida` | website design greater noida | website developer in greater noida, website designer greater noida, web design company greater noida, manufacturer website greater noida |
| `/seo-services-greater-noida` | seo services greater noida | seo company in greater noida, seo expert greater noida, local seo greater noida, seo for manufacturers |
| `/ecommerce-website-development-greater-noida` | ecommerce website development greater noida | ecommerce website developer greater noida, b2b ecommerce website, online store greater noida |
| `/software-development-greater-noida` | custom software development greater noida | software development company greater noida, erp for manufacturers, school management software greater noida, custom software developer greater noida |
| `/website-design-delhi` | website design delhi | website developer in delhi, website designer in delhi, web design company in delhi, affordable website design delhi |
| `/seo-services-delhi` | seo services delhi | seo company in delhi, seo expert in delhi, local seo services delhi, seo agency delhi |
| `/ecommerce-website-development-delhi` | ecommerce website development delhi | ecommerce website developer delhi, ecommerce company in delhi, d2c website development delhi, online store delhi |
| `/software-development-delhi` | custom software development delhi | software development company in delhi, custom software developer delhi, billing and inventory software delhi, clinic software delhi |
| `/website-design-gurgaon` | website design gurgaon | website developer in gurgaon, website designer gurugram, web design company gurgaon, website development gurugram |
| `/seo-services-gurgaon` | seo services gurgaon | seo company in gurgaon, seo agency gurugram, seo expert gurgaon, b2b seo gurugram |
| `/ecommerce-website-development-gurgaon` | ecommerce website development gurgaon | ecommerce website developer gurgaon, d2c website development gurugram, shopify alternative gurgaon, online store gurugram |
| `/software-development-gurgaon` | custom software development gurgaon | software development company in gurgaon, custom software developer gurugram, mvp development gurgaon, internal tools development gurugram |

### India / remote

| Page | Head term | Also written for |
|---|---|---|
| `/hire-full-stack-developer-india` | hire freelance full stack developer india | hire remote full stack engineer india, react node js developer india, react js developer for hire india, full stack nextjs developer freelance |
| `/nextjs-development-company-india` | next js development company india | hire nextjs developer india, nextjs seo expert india |
| `/mvp-development-startups-india` | mvp development for startups india | custom software development services india, scalable web application development india |
| `/technical-seo-consultant-india` | technical seo consultant india | website speed optimization services india, web application performance audit india, nextjs seo expert india |
| `/fractional-cto-india` | fractional cto for early stage startups india | fractional cto india |
| `/website-recovery-services` | lost website recovery | recover deleted website, domain expired, developer left with logins, restore from wayback machine, hacked website recovery |

### Blog (informational)

| Post | Keyword |
|---|---|
| `/blog/fix-core-web-vitals-nextjs` | fix core web vitals nextjs |
| `/blog/nextjs-app-router-seo` | nextjs app router seo optimization |
| `/blog/nodejs-memory-leak-debugging` | node js memory leak debugging guide |
| `/blog/react-state-management-best-practices` | react state management best practices |
| `/blog/optimize-postgresql-query-performance` | how to optimize postgresql query performance |

### Considered and dropped

- **white label web development services india** — an agency-reseller offer the site doesn't make.
- **programmatic seo services india** — no proof on the site to back it.
- **tailwind css developer india**, **supabase developer india** — tool-level searches with low buying intent; the stack is mentioned on the pages that fit.
- **system design for high traffic applications**, **distributed systems architecture for startups** — dominated by large publishers and course platforms; not winnable from this domain yet.

---

## Earlier notes (kept for history)


Tracking doc for every keyword this site is optimized for — created per the
explicit ask to document the full list and where each one is placed. All of
these live in `app/layout.js`'s `metadata.keywords` array (low ranking
weight on its own, per the comment in that file, but harmless to keep
accurate for the engines/aggregators that still read it). The real ranking
signal is on-page visible copy, headings and structured data — the "Also
placed in" column is what actually moves the needle; a keyword with no
second placement is metadata-only for now.

## Explicit target list (from the user)

| Keyword | Also placed in |
|---|---|
| website developer near me | — (metadata only; "near me" queries are won mostly by Google Business Profile proximity signals, not on-page copy — see `components/GbpSection.js`) |
| website developer in Lucknow | `app/layout.js` `businessJsonLd.areaServed`, footer location line |
| freelance website developer | `app/about/page.js` meta description, FAQ "Are you a freelance website developer in Lucknow?" (`lib/data.js` → `FAQ_ITEMS`) |
| freelance website developer in Lucknow | FAQ question + answer (`lib/data.js` → `FAQ_ITEMS`) |
| portfolio website developer | Starter package tagline (`lib/data.js` → `PACKAGE_TIERS[0].tagline`), FAQ "Do you build portfolio websites?" |
| portfolio website developer in Lucknow | — (metadata only) |

## Competitor-research-derived terms

Sourced from the Lucknow web-developer competitive scan in
`docs/v2-deliverables.md` §1 (Deep Infotech, Duplex Technologies, Webguard,
Webdigitronix, Mojo Technologies, Softgen, Abhi Web Solutions, Ajay
Upadhyay, Digital Bhaiya) — these are the phrase patterns that market
appears to target.

| Keyword | Also placed in |
|---|---|
| web developer near me | — (metadata only) |
| web developer in Lucknow | `/work` intro copy ("a Next.js and React developer based in Lucknow") |
| website design Lucknow | — (metadata only) |
| website development Lucknow | — (metadata only) |
| website development company Lucknow | — (metadata only) |
| hire web developer Lucknow | — (metadata only) |
| best web developer in Lucknow | — (metadata only) |
| affordable website design Lucknow | — (metadata only) |
| small business website developer | Home hero copy targets this audience directly ("For dentists, clinics, salons and local service businesses") without using the exact phrase |
| custom website development Lucknow | Custom Web App package tier (`lib/data.js` → `PACKAGE_TIERS`) |
| ecommerce website developer Lucknow | E-commerce Website package tier |

## Pre-existing terms (carried over, unchanged)

| Keyword | Also placed in |
|---|---|
| website audit service | `/services` page (Audits category) |
| technical SEO audit | `/services` page |
| SEO audit Lucknow | — (metadata only) |
| Core Web Vitals audit | `/services` page |
| SEO management services | `/services` page (SEO & Growth category) |
| Google Business Profile optimization | `/services` page, `components/GbpSection.js` on the Contact page |
| restaurant QR ordering system developer | `/services` page (Industry Solutions category) |
| booking website development | `/services` page, Custom Web App package tier |
| technical consultant | `app/layout.js` `personJsonLd.jobTitle` |
| React developer | `/work` intro copy |
| Next.js developer | `/work` intro copy |
| web solutions architect | `app/layout.js` `businessJsonLd.name`, `personJsonLd.jobTitle` |
| fractional CTO | `lib/data.js` → `SERVICES` ("Technical Advisory / Fractional CTO") |
| Harshit Dixit | `app/layout.js` `personJsonLd.name`, page titles |

## Structured data already in place

- `personJsonLd` (Person) and `businessJsonLd` (ProfessionalService) in
  `app/layout.js` — `areaServed` lists Lucknow, Uttar Pradesh, and Remote.
- `FAQPage` JSON-LD emitted by `components/FaqSection.js`, generated
  directly from `FAQ_ITEMS` — several answers are written in
  near-verbatim search-query phrasing (see the two Lucknow/portfolio
  entries above) specifically so both classic SEO (featured snippets) and
  AI answer engines can extract them directly.
- `ItemList` of `CreativeWork` JSON-LD emitted by
  `components/sections/Work.js`, one entry per live/template project —
  lets search and answer engines extract "here are Harshit's actual
  projects" as structured entities instead of only unstructured card copy.

## Not yet done

- Most "near me" / exact-city-name long-tail phrases are metadata-only —
  weaving all of them into visible copy without keyword-stuffing would
  need more page surface area than currently exists (e.g. dedicated
  location-landing content), which wasn't part of this pass.
- The single highest-leverage thing outside this codebase: getting the
  real Google Business Profile live and verified. "Near me" and
  proximity-based queries are won there, not through on-page SEO — see
  `components/GbpSection.js` and `docs/v2-deliverables.md` §6 for what's
  still needed from Harshit directly (Google account verification can't be
  automated here).
