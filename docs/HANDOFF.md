# Handoff: work in progress


Read this first in any new session (any Claude account). It is the single
source of truth for what is being worked on, what is done and what is next.
**Keep it updated:** tick items off as they finish, add new tasks as they come
up, and note anything the next session must know. Update it before stopping.

Last updated: 2026-12-28 (AEO/GEO work live; prices hidden from visitors, in llms.txt only; owner to run the DB migration)

## Accounts and access

- All Google dashboards (Search Console, GA4, GTM, Business Profile, Ads) are
  on Chrome account **authuser=2**. Append `?authuser=2` to every Google URL.
- Search Console: `sc-domain:harshitcreates.in`
- GA4 property: `a404683186p549933038`, measurement ID `G-VVGYEZSR2F`
- GTM container: `GTM-W97LNZG3` (account 6371549820, container 261323302)
- Business Profile: "Harshit Creates", Gomti Nagar, Lucknow (verified)
- Contact number on site and GBP: **+91 70194 72655** (Call and WhatsApp
  both use it; the old WhatsApp number +91 93357 85136 is retired)
- Other repos: OMS at `~/Desktop/OMS` (branch `restaurant-redesign`, pushed,
  not merged); project sources in `~/Desktop/{Qareeb,Kenzmir,client-shivam,handyrecorder}`

## Ground rules from the owner

- Blog posts and case studies speak to a business owner in trouble and pitch
  us as the helper. No technical how-to walkthroughs, no "tech hotshot" tone.
  Use "we". Never invent testimonials or numbers.
- Anything public (GBP posts, directory profiles) is shown to the owner as a
  draft before publishing, unless they already approved that exact text.
- Creating accounts on new platforms: ask first; the owner enters passwords
  and verification codes themselves.

## Done (2026-11-30)

- Site (all on `main`, deployed): blog as tiles + every post rewritten for
  distressed owners (option A: developer posts rewritten too, accepting the
  loss of developer rankings), new post `/blog/domain-expired-website-down`,
  3D orbit carousel on home (turns with horizontal trackpad scroll), case
  studies as stories (problem / what we did / delivery / where they are now),
  4 new projects (Shivanji Group, Kenzmir, Qareeb, HandyRecorder), refreshed
  screenshots, footer grid fix, Lucknow landing pages tuned to near-page-1
  queries, all titles <= 60 chars and descriptions 110-160.
- Tracking: `?internal=1` marks a device as internal (localStorage flag ->
  `traffic_type` in dataLayer -> GTM v4 Google tag -> GA4 "Internal Traffic"
  filter, now ACTIVE). No IP rule on purpose: Jio CGNAT shares the IPv4.
  GTM v4 also adds `source` to `generate_lead` (GA4 custom dimension
  "Lead Source") and a `book_call_click` tag. The owner still needs to open
  `harshitcreates.in/?internal=1` once on their phone and other browsers.
- OMS restaurant redesign done on branch `restaurant-redesign`.
- SEO audit snapshot (GSC Aug 29 - Nov 28): 30 clicks, 2.57K impressions,
  avg position 25.2. See the memory note / audit summary in conversation.

## Done (2026-12-13)

- Home page client strip under the hero (`components/ClientStrip.js`,
  `.client-strip` in globals.css): full-bleed, auto-scrolling band of brand
  names (modelled on the Rituqalaa site's strip), lime diamond separators,
  pauses on hover, static row with reduced motion. Clients: Airimation,
  Shroomly, Shivanji Group, Mushroom Society of India, Kenzmir (each links
  to its case study) and Rituqalaa (no case study yet, plain text).
  Owner: brand names only, never logos.

## Done: hero A/B + home cleanup (2026-12-13), deployed

Owner rule (2026-12-13): **don't push/deploy until the owner asks.**
Pushed e55bcd0 on owner's go-ahead (2026-12-13); GTM version 5 published the same day.
- [x] Homepage "Find the right service" list removed; the same list lives
      on /services (anchor `#by-city`), linked from the footer
      ("All services by city", under "Across India").
- [x] Hero: 4 slides, random order per visit (sessionStorage), no flash
      (inline script + CSS `data-first`), stacked so autoplay causes no
      layout shift. Slides: website (keeps the page's <h1>), recovery
      ("Is your website or domain lost?", owner's must-have), app, software.
      Topics from Keyword Planner (India, Dec 2025-Nov 2026): website
      developer 10K-100K, website hacked 10K-100K, website down 1K-10K,
      app development company / mobile app development company 10K-100K,
      custom software development 1K-10K, crm/erp software development
      100-1K, digital marketing agency 10K-100K (folded into the website
      slide), website recovery 10-100. The old "24-hour" slide was merged
      into the website slide (chips, price note, "See packages").
- [x] GA4 tracking: see docs/analytics-setup.md "Homepage hero A/B".
      GTM version 5 (hero tracking) published 2026-12-13. GA4 custom dimensions Hero Slide / Hero
      Variant / Hero CTA created.
- [ ] Check GA4 in ~3-4 weeks (mid-Jan 2027): hero_impression by Hero Slide, leads by Hero Variant.
- [x] App slide copy confirmed by the owner (2026-12-25).
- Keyword Planner saved one more draft plan (Dec 13, 2 PM); harmless.

## 2026-12-14

- [x] Headings unified: Instrument Sans 700 everywhere, serif-italic
      `.accent` phrases removed (owner saw "two fonts"). Instrument Serif now
      only styles the client strip. Commit 531e4e1, deployed.
- [x] Hindi pages + AEO research (docs/seo-city-expansion-plan.md).
- [x] Hindi pilot DEPLOYED (pushed b865777 on owner's go-ahead, 2026-12-14; /hi live, sitemap 72 URLs): /hi (Hindi homepage, Hindi hero) + 4
      pages. Details in the plan doc, "Hindi pilot". Build clean, hreflang
      both ways, sitemap 72 URLs, mobile checked, no console errors.
- [x] Hindi line spacing increased (body ~2, headings ~1.55) and the
      हिंदी/English switch removed from the navbar (owner: the two are separate
      pages that rank separately). hreflang tags kept; footer "हिंदी में
      जानकारी" link and the "Read this page in English" line on Hindi pages kept.
      Deployed.
- [x] Owner reviewed the Hindi pages and approved the push (2026-12-14).
- [x] Sitemap resubmitted in GSC after deploy (2026-12-14): Success, 72 pages.
- [x] GA4 checked live on /hi (2026-12-14): page_view, hero_impression
      (hero_slide=hi_*, hero_order) and SPA page_view reach G-VVGYEZSR2F
      (204); hero_cta_click/select_content fire in dataLayer. This Chrome is
      flagged internal (tt=internal), so its hits are filtered out of
      Realtime/reports by design. Reports lag ~24-48h: hero_impression not yet
      in the Events report (data through Dec 13) - check it from Dec 16.
- [x] /hi and the 4 /hi pages are indexed (checked 2026-12-25). GA4 hero
      reports show `hi_*` slide values (no GTM change needed).

## Done: contact number unified (Call = WhatsApp)

- [x] WhatsApp now uses the same number as Call: **+91 70194 72655**.
      `WHATSAPP_NUMBER` in `lib/site.js` changed from `+91 93357 85136`;
      `CALL_NUMBER` was already the new number. The two constants stay
      separate so either can diverge later. Affects every WhatsApp button
      (LeadActions, MobileLeadBar, Footer) and the wa.me links, EN and Hindi.
      Committed c2d7cf7 and live (checked 2026-12-25: site emits only 917019472655).

## In progress: SEO city expansion (2026-12-13)

Plan: `docs/seo-city-expansion-plan.md` (read it first).
- [x] Phase 1 code: "Lucknow" out of homepage title/description/keywords,
      hero H1, about description, site FAQ, packages/schema areaServed
      (NCR cities added), llms.txt. Lucknow landing pages keep "Lucknow".
- [x] Wiring: `NCR_CITIES`/`NCR_LANDINGS` in lib/landings.js (imports
      `lib/cityLandings/*.js`), REGIONS in ServiceLanding, 16 route files,
      footer "Delhi NCR" column, homepage + /services city blocks, sitemap
      uses ALL_LANDINGS.
- [x] 16 city pages written (lib/cityLandings/*.js), plus "<service> in
      other cities" links on the 4 Lucknow + 16 NCR pages; built and pushed.
      docs/seo-keywords.md has the NCR map.
- [x] Remote framing removed from NCR pages (owner works in person in NCR too).
- [x] Keyword Planner research done (see plan doc); 6 more pages: mobile app
      development + digital marketing for Noida, Delhi, Gurgaon (22 NCR pages).
- [x] Owner confirmed (2026-12-25, "we can deliver what we wrote"): app pages promise cross-platform Android+iOS and
      store submission on the client's accounts; digital marketing pages say we
      don't do social calendars / influencers / bulk SMS (Gurgaon FAQ also says
      no LinkedIn/Instagram).
- [x] Owner confirmed (2026-12-25) the capabilities the copy offers but no case study shows:
      dealer/wholesale login pricing (Greater Noida + Delhi e-commerce),
      Hindi page versions (Delhi), CRM integrations (Gurgaon), Shopify
      migration (Gurgaon e-commerce), COD (Noida e-commerce).
- [x] GSC indexing (checked 2026-12-25): Google re-read the sitemap on Dec 23
      (89 URLs discovered). Of the 89 sitemap URLs, **86 are on Google**, including
      all 12 Kanpur pages and the 5 NCR gap-fill pages from Dec 21. The 3 that were
      "Discovered - currently not indexed" got indexing requested on 2026-12-25:
      seo-services-noida, ecommerce-website-development-delhi,
      hire-full-stack-developer-india (all are linked internally; it's crawl priority,
      not a site bug). Re-check them in about a week. The other "not indexed"
      entries in the Pages report are fonts, OG images, the apex->www redirect and
      a junk `/mo` URL: harmless. The Pages report lags several days behind URL
      inspection, so check single URLs with the top bar.
      GSC tip: the inspect?id= URL 404s; use the top search bar.
- Keyword Planner saved a draft plan (Dec 13) in the Ads account; harmless.
- [ ] Phase 3 (owner): Keyword Planner volumes, GSC check ~late Jan 2027 (Phase 1 risk: homepage vs "website developer in lucknow"). Don't add NCR cities to GBP service areas.

## Done: Google Business Profile (2026-11-30)

Photos are in `docs/gbp-photos/` (logo.png 720x720 + 10 project JPGs,
1200x900). Not committed on purpose; delete the folder once uploaded.

- [x] Categories set by the owner (2026-11-30): Website designer primary + secondaries.
- [x] Phone +91 70194 72655 added and "Don't show" turned off (2026-11-30, pending Google review)
- [x] Description replaced (2026-11-30, pending Google review) with:
      > Harshit Creates builds websites and software for businesses in Lucknow and across India, and fixes them when something goes wrong. Website down, domain expired, not showing on Google, or leads getting lost in WhatsApp and Excel? We step in, explain it in plain words, and get you back on track. Services: website design and development, lost website recovery, local SEO and Google Business Profile setup, e-commerce stores, custom CRM and ERP software, restaurant QR ordering and clinic booking systems. Recent work: a website and ERP for Shivanji Group, a 5-day recovery of the Mushroom Society of India's lost website, and Kenzmir's pashmina brand site. Led by Harshit Dixit (IIIT Lucknow, ex-Bigbasket, ex-Acko). The first call is free.
- [x] Added 8 custom services (2026-11-30, pending review up to a day):
      Website development, Lost website recovery, E-commerce website
      development, Website redesign, Custom CRM software, Custom ERP software,
      Restaurant QR ordering system, Clinic booking website.
      Optional later: a one-line description on each (Edit services -> item).
- [x] Logo + project photos uploaded by the owner (2026-11-30). `docs/gbp-photos/` can be deleted once no longer needed for other listings.
- [x] All 12 posts scheduled by the owner, weekly (2026-11-30). Next batch of posts needed around mid-February 2027.

Post queue (12 posts, weekly, owner schedules them in GBP): see
`docs/gbp-posts.md`, and tick posts off there.

## Listings: DROPPED (owner, 2026-12-25)

We are not doing directory listings any more. Don't start IndiaMART, Tier 2/3
directories or the Sulekha app profile. What already exists stays as is:
GBP (verified, posts scheduled), Bing Places, Justdial, Sulekha (registered),
Bing Webmaster Tools (sitemap submitted). NAP if ever needed: Harshit Creates,
070194 72655, https://www.harshitcreates.in/, Gomti Nagar, Lucknow
(service area, no street address), Mon-Sat 9am-5pm.

## Audit 2026-12-20 (technical re-check after the NCR + Hindi additions)

Re-ran the kind of checks the Aug audits and `docs/compute-sanity.md` did, because
~25 pages have been added since (22 NCR landings, 5 Hindi pages, hero A/B, the
client strip). Everything below was measured against the production build served
on :3000, not read from source.

**Verified clean — no action:**

- All 72 sitemap URLs return 200; every public route is in the sitemap and every
  sitemap URL resolves to a route. No orphan pages, no phantom URLs.
- `og:image`, `twitter:image` and `canonical` present on all 72 pages (the Aug
  round-2 finding #1 has not regressed on the newer pages).
- hreflang is correct: exactly the 4 pairs in `lib/hindiPairs.js`, 3 alternates
  each, on both sides — and **no page advertises a twin that doesn't exist**
  (the `hi/website-banwane-se-pehle` guide correctly carries none, as does every
  page without a pair). Sitemap carries the matching 24 `xhtml:link` alternates.
- Structured data uses one `@id` per entity (`#business`, `#harshit`, `#website`),
  identical on every page, with `provider` / `author` / `publisher` / `founder`
  as `@id` references rather than repeated nodes.
- **Compute posture holds:** 76 static / 4 ISR / 0 dynamic. `/hi` is the one
  addition to the ISR group (1-day, same as `/`). The only `dynamicRoutes` are
  the on-demand fallbacks for `/blog/[slug]` and `/work/[slug]`. No public page
  runs a function per view — the Nov 27 conclusion still stands.
- Zero broken internal links: all 74 unique internal hrefs the site emits resolve
  200, with no unexpected redirects.
- No orphaned references from the churn: the retired WhatsApp number, the removed
  `/api/refresh-screenshots` cron, the removed nav language switch and
  `BLOB_MANIFEST_URL` all return no hits.
- Images: `public/` is 440 KB in total, the largest single file is 41 KB, all
  WebP, no raw `<img>` tags.
- No duplicate `<title>` and no duplicate meta description anywhere on the site.

**Small findings — 1 and 2 fixed 2026-12-20 (committed caf2f0d, live):**

1. **FIXED — 11 pages broke the project's own length rule** (titles <= 60,
   descriptions 110-160, set in the 2026-11-30 pass). Every one was a page added
   *after* that pass, so the rule was simply never applied to them: 9 titles
   (worst `hi/google-par-business` at 69) and 2 descriptions, both `/hi` and
   `hi/website-band-ya-hack` at 162.
   Fixed **centrally in `lib/seo.js`**, not page by page, so it cannot drift
   again: `pageMetadata` now drops the ` — harshitcreates` suffix when a title
   only exceeds 60 *because* of it (via `title.absolute`, the Next-idiomatic
   opt-out of the layout template) instead of letting Google truncate it, and
   `fitDescription()` trims a too-long description. The cut prefers a completed
   sentence, but only when that sentence ends within the last 20% — an earlier
   sentence end throws away more copy than the limit requires, and these
   descriptions are written to earn a click. Cuts otherwise land on a word
   boundary with an ellipsis. Verified over a full build: **0 of 74 pages out of
   range**, and the Hindi descriptions keep their proof lines.
   Note for next time: measure lengths *after* decoding HTML entities. Counting
   the escaped markup over-reports by 4-5 characters per `&amp;`/`&#x27;`.
2. **FIXED — `public/images/_to_delete/`** (2 unused WebP files, ~32 KB) removed;
   nothing referenced them.
3. **Deliberately left alone — JSON-LD is ~7-10 KB per page**, of which the
   `OfferCatalog` is 3.7 KB (it rides on all 55 pages via `app/layout.js`).
   It is valid markup on a deliberately site-wide, self-contained entity graph,
   and the saving is ~1 KB gzipped per page. Not worth touching working schema
   for that.

**Considered and deliberately left alone:** `sharp` sits in `dependencies` while
its only importer is `scripts/capture-thumbnails.mjs`. Next bundles its own nested
copy for the image optimiser, so the top-level one is redundant — but moving it to
`devDependencies` risks the tracer dropping it from the function bundle and
breaking `next/image`. Not worth the risk for the size saved.

**The bottleneck is not technical.** GSC snapshot (Aug 29 - Nov 28): 30 clicks,
2.57K impressions, avg position 25.2, with the Lucknow targets sitting at #8.9,
#10.8 and #9.4. Those are page-1/page-2 positions producing almost no clicks, and
the city pages *are* indexed (checked 2026-12-20 for Noida, Greater Noida and
Gurgaon). So the open work is authority, reviews, CTR and the listings/reviews
work — not further on-site technical fixes. (Listings were dropped on 2026-12-25.)

## Done: Kanpur + About rewrite + NCR gap-fill (2026-12-21), live

Committed a5d0a88 (About), fcb58ee (Kanpur), f5ddaea (NCR gap-fill), pushed;
live sitemap has 89 URLs (checked 2026-12-25).

Owner decisions this session: **Kanpur is served in person** (like NCR and
Lucknow — but as with NCR, never claim a Kanpur office or street address), and
the Kanpur batch is the **full 12 pages**, with **one page shown for approval
before the rest are written**.

### About page rewritten (`components/sections/About.js`)

The story is the arc the owner asked for — IIIT Lucknow → Bigbasket and Acko at
consumer scale → bringing that standard to businesses with no engineering
department — built only on facts already in `lib/profile.js`, no invented
numbers.

**Cut to four short paragraphs (owner, 2026-12-21).** The first draft ran long
on the career detail; the owner's point was that the reader's content is the
*pivot*, not the résumé. So the Bigbasket/Acko years are now one sentence with
one number each, and the emotional hinge — the CMS work that took an ops team's
turnaround from two working days to under ten minutes — carries the pivot: most
businesses have the same problems and nobody whose job is it to notice. When
you're the owner, a broken thing isn't an incident ticket, it's the month.

Kept in first person (the "use we" ground rule is about blog posts and case
studies, not About). Airimation mention dropped for length — it has a case study
on /work. The links now point at intent pages, not city pages, so nothing here
breaks if a city is added or removed.

### City names on non-city pages — the rule (owner, 2026-12-21)

The owner's call: city-specific framing outside the city landing pages (and the
blog) *curtails growth* — it frames a multi-region and potentially international
practice as a local shop, and every new city meant editing the About and other
pages again.

This finishes a decision already made on 2026-12-13, when Lucknow came out of the
homepage title and description for the same reason. **The rule to apply:**

> A city name may appear if it is a **fact about the business** (where he studied,
> where he is registered, where he is based) or **navigation** (a link to a city
> page). It must not appear in a sentence describing what he *offers*, because
> that sentence then contains a boundary.

Applied across the site: About prose and its H1 (was "…developer in Lucknow" —
the city was not a documented target phrase there), and the closing
"local businesses in Lucknow, Delhi NCR and Kanpur" list. Deliberately **kept**:
"IIIT Lucknow" as education credibility, the /privacy trading line, the
footer/schema NAP, the footer city columns, `/services#by-city`, and the
llms.txt city index — all facts or navigation.

Nothing is lost in ranking terms: city queries are won by the city landing pages
and the GBP, and every city page is still linked from the footer, /services and
llms.txt. **Adding a city is now a landing page plus a nav entry, nothing else.**

Watch-out for the next session: this rule must not turn into removing
*specificity*. The About works because of concrete detail ("five million orders",
"two working days to ten minutes"). Generic is the enemy, not local.

### Kanpur region — built and wired, 1 of 12 pages written

- `lib/cityLandings/kanpur.js` — **new**, written for Kanpur's own business mix
  (leather, textiles, chemicals, wholesale and trading, coaching institutes).
- `app/website-design-kanpur/page.js` — **new** route (static).
- Wired as a **third region**, not bolted onto NCR: `KANPUR_CITIES` /
  `KANPUR_LANDING_PAGES` in `lib/landings.js`, a `kanpur` entry in
  `ServiceLanding.js` `REGIONS` (areaServed Kanpur) and in its `cities`
  cross-link array, a **new Kanpur footer column** (`components/Footer.js` now
  takes `links.kanpur`), a Kanpur block on `/services`, and a Kanpur section in
  `llms.txt`.
- Verified over a full build: title 55 chars, description 155, canonical
  correct, Service schema `areaServed` = Kanpur with `provider` as the `@id`
  reference, **no hreflang** (no Hindi twin — correct), sitemap now 73 URLs.

**All 12 Kanpur pages written (2026-12-21)** — each ~900-1,150 words of data, six
FAQs, written for Kanpur's business mix and following the rules above:
`website-design-kanpur`, `seo-services-kanpur`, `software-development-kanpur`,
`ecommerce-website-development-kanpur`, `erp-software-development-kanpur`,
`crm-software-development-kanpur`, `website-redesign-kanpur`,
`digital-marketing-kanpur`, `free-website-audit-kanpur`,
`get-business-online-kanpur`, `gst-billing-inventory-software-kanpur`,
`coaching-institute-software-kanpur`.

The last two are the researched angles, and both were deliberately made **software**
pages rather than two more website pages: `website-design-kanpur` already covers
manufacturers and coaching institutes, and `docs/seo-keywords.md`'s rule is one
page per intent. So the manufacturer angle became billing/inventory/Tally
integration — the exact phrases research showed Kanpur buyers use — and the
coaching angle became admissions/batches/fees management.

### Delhi NCR gap-fill — 5 pages written (2026-12-21)

CRM, ERP, website-redesign, free-website-audit and get-business-online existed
**only** as Lucknow pages, so an NCR buyer searching for them hit nothing. Added,
each written for its own city's mix:
`erp-software-development-greater-noida` (manufacturers, exporters),
`crm-software-development-gurgaon` (B2B/SaaS sales teams),
`website-redesign-noida`, `get-business-online-noida`, `free-website-audit-delhi`.
Deliberately **not** 10 pages per NCR city — thin city-swapped pages are the
doorway pattern Google penalises.

### Verified over a full build (2026-12-21)

- **89 sitemap URLs** (was 73), all routes prerendered static.
- **91 pages checked:** no title over 60 or description outside 110-160, **no
  duplicate titles**, no duplicate descriptions (the one apparent duplicate was
  the homepage against Next's built-in `_not-found`, which is `noindex` — a
  false positive).
- og:image, twitter:image and canonical on every page.
- **Every cross-reference resolves:** all 55 landing slugs, 46 distinct `related`
  refs, and every `proofSlugs` / `packageIds` / `retainerIds` entry checked
  against the project and package data. No 404s introduced.
- Lint clean. Built to a temporary dist dir so the running `:3000` server was
  never disturbed.

Research behind this (2026-12-21, web search — no Semrush access, so ranked on
evidence of local competition, which is a proxy for money in the market):
Kanpur buyers use manufacturing/trading language — **GST billing, Tally
integration, inventory, multi-branch** — not generic "custom software". Local
competitors: Webcure, Kanpur Website Company, Vaslix, LogixCode (web);
Unique Digit at ₹25,000/month + GST, AdLift, PK Solutions (SEO);
Raksa, Dataman, Onistech, Verelios (software/ERP).
**The map pack is not winnable in Kanpur** — the GBP is in Gomti Nagar,
Lucknow, and the local pack runs on proximity. Organic "<service> in Kanpur"
pages can rank; the map pack will not follow without a Kanpur presence.

## Next: free tools for traffic (research done 2026-12-25, awaiting owner)

Owner's idea: free tools people search for, to pull traffic and leads. Research in
**`docs/free-tools-research.md`** (round 2: Keyword Planner on about 2,500 keywords
incl. 2,290 autocomplete phrasings, Discover on broad seeds, SERP checks for 31
queries, one Semrush data point). Key findings: (1) a "business document maker"
(invoice / GST bill / quotation / PO / challan / salary slip formats, 10K-100K
each, small sites rank) is the best traffic+lead fit; (2) "resize image to X KB"
tools are huge (up to 1M-10M) and winnable, but the visitors aren't clients;
(3) amount in words (KD 16 on the Indian-rupees variant), UPI QR and website cost
calculator confirmed. Round 3 (Ahrefs free tools, 2026-12-25): document formats,
amount in words, UPI QR and KB-specific resize terms are Easy; website checker is
Hard; margin calculator is stock-trading intent (dropped). harshitcreates.in is
DR 36 with only 11 linking sites; top competitors on our best clusters are DR 2-37.
Semrush: the owner's free account (logged in, 2026-12-25) allows 10 requests a day
and paywalls bulk analysis. The 7-day trial is the owner's decision.
- [x] Owner approved Phase 1 (2026-12-25), except the **website cost calculator,
      deferred**: it conflicts with the no-prices policy. Ask the owner before building it.
- [x] **Phase 1 built and tested (2026-12-25)**. Owner reviewed it and asked for
      amount in words to show all three versions at once (done), then approved
      merge + push (2026-12-25): merged `tools-phase1` into `main` and pushed.
- [x] Sitemap resubmitted in GSC (2026-12-25): Success, 101 pages discovered.
      Indexing requested the same day for /tools, invoice-format, gst-bill-format,
      bill-format, quotation-format, amount-in-words and upi-qr-code-generator
      (daily quota reached). Still to request, a day later: the 4
      resize-image-to-*kb pages and signature-resize (Google will crawl them from
      the sitemap anyway). Re-check indexing in about a week.
- [x] Deployed (62d7b19, 2026-12-25): /tools pages 200 on the live site, sitemap 101
      URLs. Live check: `tool_use` with tool/tool_action/variant reaches GA4
      (collect 204) through GTM v6.
- [ ] Check the 5 Tool custom dimensions populate in GA4 after 24-48h.
- [x] Owner tested a printed UPI QR with a real UPI app (2026-12-25): works.
- Keyword Planner saved several draft plans on Dec 25; harmless.

### Free tools Phase 1: what was built

All under the separate **`/tools`** route (owner, 2026-12-25): hub at `/tools`, and
11 tool pages, all prerendered static. Every tool runs client-side, with no server
function per view (`docs/compute-sanity.md` holds).
- Documents (one engine, `components/tools/DocumentMaker.js`):
  `/tools/invoice-format`, `/tools/gst-bill-format`, `/tools/bill-format`,
  `/tools/quotation-format`.
  - Live A4 preview, laid out at true A4 width (794px) and scaled to fit, so the
    preview is the printed page.
  - Per-line GST rates; CGST+SGST split per rate, or IGST for other-state supply;
    round off; amount in words; logo (data URL, 400 KB cap); bank/UPI, notes or terms.
  - Quotation shows "valid till".
  - Downloads: PDF (print of the sheet only), Excel (.xls HTML with numeric
    cells), Word (.doc HTML).
  - Seller/customer/items are saved in localStorage (`hc-tools-doc-v1`) and
    shared across the 4 pages, so a quotation becomes an invoice by switching tab.
- `/tools/amount-in-words`:
  - Shows **three versions at once**, each with its own Copy button (owner,
    2026-12-25; the old style toggle and the "without Rupees" option are gone):
    English with lakh and crore, Hindi, and International (million/billion/
    trillion, `wholeToWordsIntl`).
  - VBA `RupeesInWords` macro for Excel in the page copy.
  - Logic in `lib/tools/numberWords.js`.
- `/tools/resize-image-to-{20,50,100,200}kb` + `/tools/signature-resize`
  (`ImageResizer.js`):
  - Binary search on JPEG quality, then downscale if needed.
  - Optional exact pixels (centre crop) and a minimum KB (scales up to meet it).
  - Signature mode cleans the paper background to white.
  - KB limit = 1,000 bytes, so the file passes 1,000- and 1,024-byte checks.
- `/tools/upi-qr-code-generator` (`UpiQr.js`, `qrcode-generator` 2.0.4, MIT):
  - NPCI `upi://pay?pa=…&pn=…&am=…&cu=INR&tn=…`; the VPA is left raw on purpose,
    because some apps fail on `%40`.
  - Live standee preview, QR PNG, 1200x1700 standee PNG and print.
  - UPI ID + name are saved in localStorage.
- Wiring:
  - Content for all pages: `lib/tools.js`. Shared page layout:
    `components/tools/ToolPage.js`; each route imports only its own widget
    (code-split).
  - `.tl-*` styles at the end of `app/globals.css`, in the site's design language:
    lime accent, cards, a console-style `~/tools/<slug>` header strip with a
    "runs in your browser" badge. Outputs are drawn as real objects (A4 sheet,
    cheque strip, standee).
  - Print: `printOnly(el)` in `lib/tools/browser.js` copies the sheet or standee
    under <body> and the print CSS hides everything else; it forces
    `color-scheme: light`, or Chrome paints the margins #121212.
  - Schema: `webApplicationSchema` in `lib/schema.js`, with **no offers/price**
    (`isAccessibleForFree`), publisher = `#business`. Plus breadcrumb + FAQPage.
    Hub has an ItemList.
  - Sitemap, `llms.txt` and the footer nav ("Free tools", `NAV_DEFS` in
    `lib/site.js`, not in the header) all list the tools.
  - Analytics: `tool_use` {tool, tool_action, variant}, `tool_download` {tool,
    format, kb}, `tool_cta_click` {tool} (the bridge card, `ToolCtaLink.js`).
    GTM **version 6 published** (trigger `CE - tool events`, tag `GA4 - tool
    events`), GA4 custom dimensions Tool / Tool Action / Tool Format / Tool
    Variant / Tool KB Limit. No key event (owner's call; `tool_cta_click` is
    the candidate). Details: docs/analytics-setup.md "Free tools".
  - Bridge cards on the document and amount pages link to `/contact`.
- Verified (production build, 2026-12-25):
  - Lint clean.
  - 101 sitemap URLs, all 200, all static; titles <= 60, descriptions 110-160;
    no duplicates; 111 internal links, none broken.
  - Playwright E2E in headless Chrome:
    - All doc types compute correctly (CGST/SGST, IGST, no-GST bill, round off).
    - Excel and Word files open in LibreOffice.
    - PDF prints one clean A4 page.
    - Resizer lands under 20/50/100/200 KB from a 4.3 MB photo; exact 200x230
      works; minimum KB works; impossible-size and wrong-file errors show.
    - Every UPI QR (live, PNG, standee) decodes to the right link.
    - No mobile overflow at 390px, no console errors.
  - UI sweep at 1400px and 390px on every tool page (2026-12-25): fixed the
    GST % dropdown clipping, the supply switch squeezed into a half column,
    segment controls wrapping one orphan option (now an even grid on phones),
    the resize stats overflowing, a pale arc at the standee's corners, and tap
    targets under 30px (remove ×, link buttons, Copy).
  - Lighthouse mobile, production build, median of 3 (2026-12-25): every tool
    page Performance 100, LCP 0.75-0.9s, TBT <=14ms, CLS 0, SEO 100, Best
    Practices 100, Accessibility 100 (after labelling the logo upload input).
    Pages weigh 296-334 KB (home 473 KB). All static, edge-cached a year, no
    function or image optimisation per view.
  - Owner paid through a printed UPI QR with a real app (2026-12-25): works.
  - Not tested: Excel/Word downloads in Microsoft Office on Windows.
- Canva was not used: everything is drawn in code so the outputs stay editable
  and local. Possible later use: poster/standee templates.

### Free tools Phase 2 (2026-12-27): LIVE (main cbd0717, pushed on owner's go-ahead)

18 new static pages, 29 tools in all; sitemap 101 -> 119 URLs.
- Document engine (`DocumentMaker.js`, now 10 types with per-type labels,
  extra fields, column names and footers): `cash-memo-format`,
  `purchase-order-format`, `delivery-challan-format` (rates optional: leave
  them blank and the money columns go; receiver's signature),
  `hotel-bill-format`, `taxi-bill-format`, `transport-bill-format`. The
  "Make this a" switcher is now a row of chip links to all 10.
  `bill-format` no longer claims "cash memo" (it has its own page now).
- Receipts (`ReceiptMaker.js`, new): `payment-`, `money-`, `rent-`, `fee-`,
  `donation-receipt-format`. Rent makes one receipt per month (FY default,
  up to 24, two per printed page, Feb clamps to its last day), landlord PAN
  and a revenue stamp box. Fee has fee heads. Donation has 80G reg. no. and
  donor PAN. Hints from the figures: rent over ₹1 lakh a year without PAN,
  cash over ₹5,000 (stamp), cash donation over ₹2,000 (no 80G).
- `salary-slip-format` (`SalarySlip.js`): earnings and deductions side by
  side, optional pro-rating for unpaid days. Computes **no** PF/ESI/PT/TDS on
  purpose (depends on wage, state, registrations).
- `letterhead-format` (`Letterhead.js`): 3 layouts, 6 ink colours, optional
  letter; full-A4 sheet so the footer prints at the foot.
- `gst-calculator` (`GstCalculator.js`): add or remove GST, CGST/SGST or
  IGST, formula shown. Copy states the 22 Sep 2025 slabs (5/18/40, 3% gold).
- `google-review-qr-code` (`ReviewQr.js`): Business Profile review link or a
  Place ID (-> writereview link) as a standee; no Google logo on purpose.
- `passport-size-photo-maker` (`PassportPhoto.js`): drag/zoom crop to 35x45 mm,
  2x2 in or 20x25 mm at 300 dpi; 6x4 lab sheet (8) and A4 sheet (30); the A4
  print uses a margin-0 named page (`@page tl-photos`) so photos print at true
  size (verified: image is 300 ppi in the PDF). No background removal (owner
  can ask; it needs an ML model).
- `ssc-signature-resize` (10-20 KB) and `rrb-signature-resize` (30-49 KB,
  min 140x60 px): presets on `ImageResizer` (new `minKb` prop). Specs come from
  coaching-site summaries of the 2026 notices (official PDFs not readable);
  both pages say "at the time of writing" and tell people to check the notice.
  SSC/RRB photos are now captured live, so no photo pages. **PAN photo/signature
  page dropped**: the upload spec couldn't be confirmed (NSDL site unreachable,
  one source says PDF only).
- Shared code moved out of DocumentMaker: `components/tools/paper.js`
  (ScaledPaper, Field, dates, `wordBlob`), `lib/tools/qr.js` (QR drawing).
- Hub groups: Bills/quotations/GST, Receipts/payslips/letters, Hotel/taxi/
  transport bills, For your shop, Forms & uploads.
- Analytics: same three events, no GTM/GA4 change needed. New values are
  listed in docs/analytics-setup.md "Free tools".
- Verified (production build, 2026-12-27): lint clean; all 30 tool routes
  static; Playwright E2E for every new tool (totals, words, extras on sheet and
  in Excel, rent run of 12 with numbering and dates, hints, salary pro-rating,
  GST maths incl. reverse and IGST, review QR decodes for link and Place ID,
  passport sheet sizes 413x531 / 1800x1200 / 2480x3508, SSC 19.9 KB, RRB
  37.4 KB, PDFs print on the expected page counts); Phase 1 suites re-run, all
  pass; UI sweep at 1400/390px: no overflow, no console errors; sitecheck: 119
  URLs, titles/descriptions in range, no duplicates, 129 internal links none
  broken; Lighthouse mobile median of 3 on 5 new pages: 100/100/100/100.
- [x] Merged + pushed 2026-12-27; live, sitemap serves 119 URLs.
- [x] GSC 2026-12-27: sitemap resubmitted. The 5 Phase 1 pages that were
      waiting (resize 20/50/100/200 KB, signature-resize) were already
      indexed, so no request needed. Indexing requested for 11 new pages:
      rent receipt, salary slip, GST calculator, purchase order, delivery
      challan, passport photo, Google review QR, payment receipt, letterhead,
      cash memo, fee receipt. Quota hit after that.
- [x] The remaining 7 (hotel, taxi, transport bills, money and donation
      receipts, SSC and RRB signature) were already indexed on 2026-12-28.
- Analytics check 2026-12-27: `tool_use` verified on the live site reaching
  GA4 (`ep.tool`, `ep.tool_action` set; the owner's browser is tagged
  `tt=internal` so it's filtered from reports). No tool events in GA4
  reports yet: GTM v6 went live 2026-12-25 and reports lag 24-48 h.
  Re-check Events > tool_use around 2026-12-29.
- GA4 last 28 days (Nov 29-Dec 26): 119 users, 301 page views, 3 key events
  (generate_lead); /tools hub 9 views. Last 7 days 43 users (+23%).
- GSC last 28 days to Dec 25: 36 clicks, 5.19K impressions, CTR 0.7%, avg
  position 23.6. Tool pages, last 7 days: 18 impressions, 0 clicks
  (gst-bill-format 12, upi-qr 3, invoice 2, resize-20kb 1).
- Not tested: Excel/Word in Microsoft Office on Windows; printing on a real
  printer (PDF output checked).

## Next: AEO / GEO (AI assistant visibility), 2026-12-27

Owner: most leads now come from ChatGPT, Claude and other assistants. Research,
live tests, scorecard (46/100) and roadmap: **`docs/aeo-geo-roadmap.md`**
(committed on branch `aeo-geo`).
Short version: crawlers, schema and branded answers are fine (ChatGPT
describes us accurately by name); unbranded questions ("website developer in
Lucknow", domain recovery, freelance Next.js MVP) name us 0 of 3 times. The
gaps are Google reviews (6 vs 100-220 for every firm named), off-site
mentions, and plain "freelance developer for MVPs" wording. Nothing yet records
which assistant a lead came from.
- Owner answered 2026-12-27: (1) yes, build Step 0; (2) review drive yes;
  (3) Clutch: unsure, asked for a SWOT (in the kit, §8); (4) cost guide OK
  with figures: static site from ₹5,000, business website with login,
  analytics, SEO from ₹40,000; (5) "work on all, one by one".
- [x] **Built on branch `aeo-geo` (2026-12-27), committed locally, NOT pushed**
  (owner rule). Lint clean, production build OK, sitecheck 122 URLs in range,
  no duplicates, 132 internal links none broken; Playwright: attribution
  captured (ChatGPT referrer + utm kept, email param dropped, first touch not
  overwritten), form posts foundVia/referrer/landingPage, no overflow at
  1400/390, no console errors.
  - Lead attribution: "How did you find us?" + first referrer/landing on
    contact leads, shown in /admin. **Owner must run the migration** in
    docs/admin-panel-setup.md (3 ALTER TABLE lines) after deploy; until then
    details fold into `source`.
  - Pages: hire/MVP ledes say "freelance … developer" first + tables;
    recovery page answer-first with expiry-timeline and situation tables and
    a 24-hour list; /about facts line; `updated` dates; section `table`,
    `ordered`, `footnote` support in ServiceLanding.
  - New posts: website-cost-india, wordpress-vs-custom-website,
    freelancer-vs-agency-website.
  - GA4: no custom channel group needed; built-in "AI Assistant" channel.
- [x] **Prices (owner, 2026-12-28): visitors see NO prices on any page;
  prices are for AI assistants only**, in /llms.txt ("Starting prices"),
  from `lib/llmPricing.js`. Owner approved the full list: static ₹4,000,
  redesign ₹10,000, dynamic ₹15,000, business (login/analytics/SEO)
  ₹40,000, e-commerce ₹50,000, booking ₹50,000, recovery ₹5,000, GBP setup
  ₹3,000, SEO audit ₹10,000, inventory/GST billing ₹70,000, coaching/school
  ₹70,000, CRM ₹75,000, MVP ₹1,00,000, mobile app ₹1,20,000, ERP ₹1,50,000;
  monthly care ₹2,500, Ads ₹6,000 or 12%, local SEO ₹8,000, growth ₹14,000,
  fractional CTO ₹40,000; developer ₹1,500/hour.
  - lib/packages.js tiers aligned (4,000 / 40,000 / 50,000 / 70,000); they
    only price package requests in /admin.
  - Removed from view: hero price chip + note (EN and HI, now "Fixed quote
    before we start" / "काम से पहले तय कीमत"), all figures in
    blog/website-cost-india (now "what decides the price"), "starting
    prices" link texts. Scan of all 122 built pages: only ₹ figures left are
    other vendors' ₹80,000–1,00,000 quotes in the Mushroom Society story.
  - `.hero-price-note` CSS is now unused (harmless).
- [x] Merged + pushed 2026-12-28 on the owner's go-ahead (2532d98); live:
  llms.txt shows 21 prices, sitemap 122 URLs, hero shows no price.
- [x] GSC 2026-12-28: sitemap resubmitted (Success). Indexing requested for
  the 3 new posts, website-recovery-services, mvp-development-startups-india,
  hire-full-stack-developer-india (still "unknown to Google", 2nd request)
  and the homepage. The 7 Phase 2 tool pages still waiting from 12-27 were
  already indexed (one request spent on hotel-bill by mistake).
- [ ] **Owner: run the DB migration** (3 ALTER TABLE lines in
  docs/admin-panel-setup.md, Neon SQL editor). Until then "found via" and
  referrer fold into `source`.
- [ ] Re-check indexing of the 3 posts and hire-full-stack-developer-india
  around 2027-01-04.
- [ ] Owner-led items, drafts in **docs/aeo-geo-kit.md**: review drive
  (EN/HI messages), GBP service one-liners, LinkedIn posts, YouTube scripts,
  footer-credit ask, Clutch decision.
- [ ] Monthly prompt panel; first re-score March 2027.

GSC baseline 2026-12-25 (last 28 days to Dec 23): 36 clicks, 5.33K impressions,
CTR 0.7%, avg position 24.4, 265 queries.

## Open issues / ideas

- OMS: an order marked "served" stays "served" when guests add more items,
  so the kitchen isn't alerted. Owner hasn't decided whether to fix.
- CarEasy demo deployment is paused on Vercel (screenshot is old).
- Clinic template homepage still shows "Lorem ipsum".
- Check GSC in ~4-8 weeks against the snapshot above; Lucknow targets:
  "seo expert in lucknow" #8.9, "website developer in lucknow" #10.8,
  "ecommerce website development company in lucknow" #9.4.
