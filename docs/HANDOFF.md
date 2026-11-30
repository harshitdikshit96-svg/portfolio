# Handoff: work in progress

Read this first in any new session (any Claude account). It is the single
source of truth for what is being worked on, what is done and what is next.
**Keep it updated:** tick items off as they finish, add new tasks as they come
up, and note anything the next session must know. Update it before stopping.

Last updated: 2026-11-30 (GBP session)

## Accounts and access

- All Google dashboards (Search Console, GA4, GTM, Business Profile, Ads) are
  on Chrome account **authuser=2**. Append `?authuser=2` to every Google URL.
- Search Console: `sc-domain:harshitcreates.in`
- GA4 property: `a404683186p549933038`, measurement ID `G-VVGYEZSR2F`
- GTM container: `GTM-W97LNZG3` (account 6371549820, container 261323302)
- Business Profile: "Harshit Creates", Gomti Nagar, Lucknow (verified)
- Call number on site and GBP: **+91 70194 72655**; WhatsApp: +91 93357 85136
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

## In progress: Google Business Profile (owner approved all of this)

Photos are in `docs/gbp-photos/` (logo.png 720x720 + 10 project JPGs,
1200x900). Not committed on purpose; delete the folder once uploaded.

- [ ] **OWNER MUST DO** Primary category -> **Website designer**; add secondary:
      Software company, Internet marketing service, Marketing consultant.
      Browser automation can't select from Google's category autocomplete
      (tried 2026-11-30; typing alone is rejected). Takes the owner ~1 min.
- [x] Phone +91 70194 72655 added and "Don't show" turned off (2026-11-30, pending Google review)
- [x] Description replaced (2026-11-30, pending Google review) with:
      > Harshit Creates builds websites and software for businesses in Lucknow and across India, and fixes them when something goes wrong. Website down, domain expired, not showing on Google, or leads getting lost in WhatsApp and Excel? We step in, explain it in plain words, and get you back on track. Services: website design and development, lost website recovery, local SEO and Google Business Profile setup, e-commerce stores, custom CRM and ERP software, restaurant QR ordering and clinic booking systems. Recent work: a website and ERP for Shivanji Group, a 5-day recovery of the Mushroom Society of India's lost website, and Kenzmir's pashmina brand site. Led by Harshit Dixit (IIIT Lucknow, ex-Bigbasket, ex-Acko). The first call is free.
- [x] Added 8 custom services (2026-11-30, pending review up to a day):
      Website development, Lost website recovery, E-commerce website
      development, Website redesign, Custom CRM software, Custom ERP software,
      Restaurant QR ordering system, Clinic booking website.
      Optional later: a one-line description on each (Edit services -> item).
- [ ] **OWNER MUST DO** Upload logo + the 10 project photos from
      `docs/gbp-photos/`. The upload button opens the macOS file picker,
      which browser automation can't operate. Calling the Business Profile
      API with the stored refresh token was blocked by the permission
      classifier; only use it if the owner explicitly allows it.
- [ ] Publish Post 1 (needs its image, so same blocker as photos; owner can paste the text and attach the image) (image 02-mushroom-society.jpg, button Learn more ->
      https://www.harshitcreates.in/blog/domain-expired-website-down):
      > Your domain expired and your website, email and Google listing disappeared overnight? It happens more often than you'd think, and in most cases it can be saved. We recently brought the Mushroom Society of India's website back online in 5 days, archive and all, after quotes of ₹80,000–1,00,000 elsewhere. Send us your web address for a free recovery check.
- [ ] Publish Post 2 (same as Post 1) (image 01-shivanji-group.jpg, Learn more ->
      https://www.harshitcreates.in/work/shivanji-group):
      > Work orders in one register, workmen in another, wages in a spreadsheet? For Shivanji Group we built a website for the whole group and a custom ERP where firms, work orders, workmen, wages and bills live on one dashboard. What used to take an evening is now a click.
- [ ] Post 3 about one week later (image 00-harshitcreates-home.jpg, ->
      /blog/get-business-on-google):
      > Customers search for what you sell and find your competitors instead? Usually something small is stopping Google from showing you: the wrong category, an unverified profile, or a website Google can't read. We'll check how Google sees your business, free, and fix it.
- [ ] Post 4 about two weeks later (image 08-restaurant-qr-ordering.jpg, ->
      /work/oms):
      > Restaurants: guests scan a QR code at the table, order from their phone, and the kitchen sees it instantly. No app, no waiting to be noticed. Ready to set up for your restaurant in days.

Noticed: GBP Advanced settings has "Post to your profile on your behalf"
(Google AI posting) switched ON. Left as is; ask the owner whether they want
Google writing posts in their name.

How to edit: business.google.com/locations?authuser=2 -> "See your profile"
opens Google Search with the manager panel (Edit profile, Edit services,
Photos, Posts). The edit panel is an overlay: use screenshots, page text
does not see it. An earlier edit was still "being reviewed" by Google.

Post queue (12 posts, weekly, owner schedules them in GBP): see
`docs/gbp-posts.md`, and tick posts off there.

## Next: listings, Tier 1 to Tier 3 (owner does them one by one with us)

Use exactly the same name, phone, address and website everywhere.

- Tier 1: Bing Places (bing.com/forbusiness, can import from GBP), Apple
  Business Connect (apple.com/in/business/connect), Justdial, Sulekha
  (may be paid), IndiaMART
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
