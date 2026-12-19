# Handoff: work in progress


Read this first in any new session (any Claude account). It is the single
source of truth for what is being worked on, what is done and what is next.
**Keep it updated:** tick items off as they finish, add new tasks as they come
up, and note anything the next session must know. Update it before stopping.

Last updated: 2026-12-14 (Hindi pilot deployed)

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
- [ ] Owner to confirm app slide copy (Android + iPhone apps for clients).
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
- [ ] NEXT: request GSC indexing for /hi and the 4 /hi pages;
      GA4 hero reports will show `hi_*` slide values (no GTM change needed).

## Done: contact number unified (Call = WhatsApp)

- [x] WhatsApp now uses the same number as Call: **+91 70194 72655**.
      `WHATSAPP_NUMBER` in `lib/site.js` changed from `+91 93357 85136`;
      `CALL_NUMBER` was already the new number. The two constants stay
      separate so either can diverge later. Affects every WhatsApp button
      (LeadActions, MobileLeadBar, Footer) and the wa.me links, EN and Hindi.
      Not deployed yet — awaiting the owner's go-ahead.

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
- [ ] Owner to confirm: app pages promise cross-platform Android+iOS and
      store submission on the client's accounts; digital marketing pages say we
      don't do social calendars / influencers / bulk SMS (Gurgaon FAQ also says
      no LinkedIn/Instagram).
- [ ] Owner to confirm capabilities the copy offers but no case study shows:
      dealer/wholesale login pricing (Greater Noida + Delhi e-commerce),
      Hindi page versions (Delhi), CRM integrations (Gurgaon), Shopify
      migration (Gurgaon e-commerce), COD (Noida e-commerce).
- [~] GSC indexing (2026-12-13): sitemap resubmitted (67 URLs). Indexing
      requested for: homepage, mobile-app-development-{noida,delhi,gurgaon},
      digital-marketing-{noida,delhi,gurgaon}, software-development-noida,
      website-design-{noida,delhi} (both were already indexed), seo-services-delhi.
      Daily quota hit (~10-12/day). STILL TO REQUEST (one batch per day):
      seo-services-{noida,gurgaon,greater-noida}, software-development-{delhi,gurgaon,greater-noida},
      website-design-{gurgaon,greater-noida}, ecommerce-website-development-{noida,delhi,gurgaon,greater-noida}.
      GSC tip: the inspect?id= URL 404s; use the top search bar. Wait for the
      "Indexing requested" dialog before clicking Dismiss.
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

## Next: listings, Tier 1 to Tier 3 (owner does them one by one with us)

Use exactly the same name, phone, address and website everywhere.
Scope: listings are for **harshitcreates only**, not the client sites (owner, 2026-11-30).
**No WhatsApp number on listings** (owner, 2026-11-30): only the call number.
Photo uploads via the Chrome tool only accept files in the session scratchpad,
not `docs/gbp-photos/` (copy them there first).

NAP to use everywhere: name **Harshit Creates**, phone **070194 72655**
(+91 70194 72655), website **https://www.harshitcreates.in/**, service-area
business in Gomti Nagar, Lucknow (no street address shown), hours Mon-Sat
9am-5pm.

- [x] Bing Places (2026-11-30): imported from GBP, verified instantly,
      weekly sync with Google on. Publishing ETA 7-12 days.
- [-] Apple Business Connect: SKIPPED by the owner (2026-11-30). Don't do it.
- [x] Justdial (2026-11-30, finished after being parked): free listing
      "Harshit Creates", Lucknow, profile score 28%. Account = owner's
      7019472655 login in the Claude Chrome (another browser showed a different
      old profile on the same number: owner said leave it). Address: Omaxe
      (building, owner's choice), Gomti Nagar, Lucknow 226010; no plot/street.
      Hours Mon-Sat 9-5, Sunday closed; 6 categories (Internet Website
      Designers/Developers, Ecommerce Website Development, Digital Marketing,
      Computer Software Development, SEO); logo + 9 project photos (10/10);
      website added. Catalogue: 6 services, no prices, no auto-filled specs
      (Justdial pre-ticks made-up prices/specs in an "Add Missing Information"
      popup: untick them all). Justdial rejects the word "Google" and flags
      "nearby", so the SEO service is "Local SEO & Maps Listing Setup".
      No email, no WhatsApp. Left for the owner: KYC, employees/turnover,
      reviews. Ignore paid-plan upsells and sales calls.
- [~] Sulekha (2026-12-01): free listing REGISTERED ("Harshit Creates",
      Lucknow, Gomti Nagar), login = owner's 7019472655 (captcha + OTP each
      time, owner does it). Category Web Design and Development; services
      ticked: web design & dev, digital marketing (SEO/SEM + CMS only),
      website security + audit, Android apps only; project types: design,
      development, redesign, maintenance (no mail setup); website types:
      business, personal, e-commerce, blogging. Sulekha said it will text the
      profile link. Business profile editing (website, hours, description,
      photos, Omaxe address) seems to be app-only (Sulekha Business app) -
      not done yet. No paid plan.
- [ ] IndiaMART <- NEXT
- [x] Bing Webmaster Tools (2026-11-30): imported from GSC (harshitcreates.in,
      airimation.in, qareebsalah.com, shroomly.in). Submitted
      https://www.harshitcreates.in/sitemap.xml for harshitcreates.in.
      AI Performance baseline: 0 Copilot citations (Sep-Nov 2026).
      Next check: sitemap processed, Site Scan, AI Performance trend.
- Tier 2: Clutch, GoodFirms, DesignRush, TopDevelopers, The Manifest
  (ask 2-3 clients for a Clutch/GoodFirms review)
- Tier 3: Grotal, Hotfrog India (dofollow), Cylex India, Yellow Pages India,
  ClickIndia
- Later (owner's own work): Tier 4 LinkedIn/Contra/Upwork/Wellfound/Product
  Hunt (Qareeb, HandyRecorder)/GitHub/Behance; Tier 5 Reddit/Quora answers,
  local press, CII/IIA Lucknow.

## Open issues / ideas

- OMS: an order marked "served" stays "served" when guests add more items,
  so the kitchen isn't alerted. Owner hasn't decided whether to fix.
- CarEasy demo deployment is paused on Vercel (screenshot is old).
- Clinic template homepage still shows "Lorem ipsum".
- Check GSC in ~4-8 weeks against the snapshot above; Lucknow targets:
  "seo expert in lucknow" #8.9, "website developer in lucknow" #10.8,
  "ecommerce website development company in lucknow" #9.4.
