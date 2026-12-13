# SEO plan: drop "Lucknow" from the brand, add Delhi NCR (2026-12-13)

Owner's ask: (1) take "Lucknow" out of the site-wide titles and copy, and
(2) build out Noida, Greater Noida, Delhi and Gurgaon the way Lucknow is
built out.

## Phase 1: de-Lucknow the brand pages

The site-wide pages stop saying "Lucknow". The 10 Lucknow landing pages keep
it, because they exist to rank for Lucknow searches and three of them are
close to page 1 ("website developer in lucknow" #10.8, "seo expert in
lucknow" #8.9, "ecommerce website development company in lucknow" #9.4).

- Homepage `<title>` and description (`app/layout.js`), meta keywords
- Hero `<h1>` eyebrow and the agency-price line (`components/HeroCarousel.js`)
- About page description
- `/services` heading for the city pages
- Structured data `areaServed` (`lib/schema.js`, `app/packages/page.js`):
  add Delhi, Noida, Greater Noida, Gurugram. The GeoCircle around Lucknow
  stays, because it mirrors the Google Business Profile.
- `llms.txt` summary and section headings
- Site FAQ: "Do you only work with businesses in Lucknow?" is reworded
- **Kept on purpose:** footer "Lucknow, Uttar Pradesh" (it's the business
  address, and it must match the Google Business Profile everywhere),
  "IIIT Lucknow" (a fact), and the author bio "based in Lucknow"

Risk: the homepage may lose some of its "website developer in Lucknow"
ranking. `/website-design-lucknow` is the page meant to win that search,
and the Google Business Profile still points to Lucknow. Watch GSC for 4-8 weeks.

## Phase 2: Delhi NCR city pages

**4 pages per city, 16 in total. Not a copy of all 10 Lucknow pages per city.**
40 near-identical city pages is the textbook "doorway pages" pattern that
Google demotes, and it would drag down the pages that already rank. We start
with the four highest-intent services and add more only for a city that
shows impressions in GSC.

| Service | Noida | Greater Noida | Delhi | Gurgaon |
|---|---|---|---|---|
| Website design | `/website-design-noida` | `/website-design-greater-noida` | `/website-design-delhi` | `/website-design-gurgaon` |
| SEO services | `/seo-services-noida` | `/seo-services-greater-noida` | `/seo-services-delhi` | `/seo-services-gurgaon` |
| E-commerce website | `/ecommerce-website-development-noida` | ...-greater-noida | ...-delhi | ...-gurgaon |
| Custom software | `/software-development-noida` | ...-greater-noida | ...-delhi | ...-gurgaon |

Slugs say "gurgaon", because that's what most people search. The copy also
says "Gurugram".

Rules for every city page (this is what keeps them from reading as doorway pages):
- Written for that city: its business mix (Noida: IT/ITES, startups,
  Sector 18/62/63 offices; Greater Noida: industry, manufacturers, the
  education belt, Knowledge Park; Delhi: traders and old markets, clinics,
  D2C brands; Gurgaon: corporates, startups, Cyber City/Golf Course Road
  businesses), its search habits and its questions. No find-and-replace of
  the Lucknow copy.
- Honest about location: we're based in Lucknow and work with NCR
  businesses remotely (calls, WhatsApp, live draft links). No office, no
  NCR address and no "visit us" anywhere.
- No invented local clients, testimonials or numbers. Proof means the real
  case studies, described as they are.
- No prices (same rule as every landing page).
- `volume` stays unset until real Keyword Planner numbers are pulled.
- Each page cross-links its siblings in the same city and the matching
  service in the other cities.

Code:
- City entries live in `lib/cityLandings/<city>.js` and join `ALL_LANDINGS`
  as `NCR_LANDINGS`, so the sitemap and llms.txt pick them up.
- `components/ServiceLanding.js` `REGIONS` gets one entry per city (its
  kicker line and `areaServed` City/State).
- One `app/<slug>/page.js` per page, same 3-line pattern as the rest.
- Internal links: a "Delhi NCR" block on the homepage's "Find the right
  service" section and on `/services`, plus a "Delhi NCR" footer column
  that links the four website-design pages.

## Phase 3: off-site (owner)

- Google Business Profile: **don't** add NCR cities as service areas.
  They're 500 km from the business, and Google may treat that as a
  misrepresentation. The pages rank on their own content.
- Google Ads (when running): an NCR campaign that sends each city's ad
  groups to its city pages.
- Pull Keyword Planner volumes for the 16 head terms and fill in `volume`.
- GSC check ~4-8 weeks after launch: impressions per city page. Add more
  services only where a city shows demand.
