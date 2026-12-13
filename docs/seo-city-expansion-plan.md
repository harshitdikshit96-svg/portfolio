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
- Location (owner, 2026-12-13): the owner works in person in both Lucknow
  and Delhi NCR, so pages say we meet clients in person. Still no NCR
  office or street address claimed.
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

## Update 2026-12-13: Keyword Planner research (India, Dec 2025 - Nov 2026)

Avg monthly searches (ranges; no active campaign, so no exact figures):
- mobile app development company in noida / delhi: 1K-10K; gurgaon 100-1K;
  app development company in noida 1K-10K
- digital marketing company in noida, agency in delhi / gurgaon: 1K-10K
- software company / it company in noida, delhi, gurgaon: 1K-10K (greater noida 100-1K)
- web / website development company in noida, delhi: 1K-10K
- seo company in noida, delhi, gurgaon: 1K-10K
- crm / erp / billing software <city>: 10-100 (no pages); ai development
  company <city>: no data

Added 6 pages: mobile-app-development-{noida,delhi,gurgaon} and
digital-marketing-{noida,delhi,gurgaon} (22 NCR pages in total). The
"software company", "website development company" and "seo company" terms
were added to the existing pages' `keywords`.

## Research 2026-12-14: Hindi pages + AEO (not built, awaiting owner)

Keyword Planner, India, all languages, Dec 2025 - Nov 2026, avg monthly searches:
- Buying intent, Hindi/Hinglish: website banane wala 100-1K (YoY +900%),
  app banane wala 100-1K, website banwani hai 10-100, वेबसाइट डेवलपर 10-100,
  वेबसाइट डिजाइन 10-100, सॉफ्टवेयर कंपनी 10-100, बिलिंग सॉफ्टवेयर 10-100,
  वेबसाइट हैक 10-100, website banane ka kharcha 10-100. No data: वेबसाइट
  बनाने वाला, ऐप बनाने वाली कंपनी, website hack ho gayi, website band ho gayi,
  domain expire ho gaya, google par business kaise dale (both scripts),
  lucknow website banane wala, dukan ki website.
- DIY/informational: website kaise banaye 1K-10K, वेबसाइट कैसे बनाएं 100-1K.
- Comparison: "website developer lucknow" alone is 100-1K; English heads are 1K-100K.
- Takeaway: Hindi buying demand is small and mostly typed in Roman script
  (Hinglish), not Devanagari. A full Hindi copy of the site isn't justified;
  a 3-4 page Hindi pilot with hreflang (hi-IN <-> en-IN) is the proposal.
  Google AI Overviews (2024) and AI Mode (Sep 2025) work in Hindi.

## Hindi pilot (built 2026-12-14, local, awaiting owner review)

- `/hi`: Hindi homepage. Hindi hero (same 4 topics and graphics as the
  English hero, call + WhatsApp first), Hindi promises / FAQ / contact
  block; work carousel and Google reviews are the English components.
- `/hi/website-banwana-lucknow` (twin: /website-design-lucknow)
- `/hi/website-band-ya-hack` (twin: /website-recovery-services)
- `/hi/google-par-business` (twin: /get-business-online-lucknow)
- `/hi/website-banwane-se-pehle`: 7-point guide (Article schema), no twin.
- Copy: lib/hindi.js. Pairs/hreflang: lib/hindiPairs.js (en-IN, hi-IN,
  x-default = English), in page metadata and sitemap. Nav "हिंदी"/"English"
  switch, footer link, llms.txt section. Noto Sans Devanagari loaded only
  under /hi (app/hi/layout.js).
- Measure: GSC impressions/clicks for /hi pages ~8 weeks after launch; GA4
  hero_impression for Hero Slide values starting `hi_`; generate_lead
  with source `hi_home_hero` / `hi_home` / `/hi/...`.
