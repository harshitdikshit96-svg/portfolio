# Analytics setup — GTM + GA4 event tracking

Added 2026-08-28. Extends the pageview-only GTM/GA4 wiring that was
already live (see `lib/data.js`'s `GTM_ID` comment) with custom event
tracking, replicating the pattern already proven on shroomly.in's GTM
container (`GTM-PCVGG73C`) — scoped down to the subset that's actually
relevant to a lead-gen portfolio site (no ecommerce events).

## Where tracking is fired from (code side)

`lib/analytics.js` exports a single `trackEvent(name, params)` helper — a
thin wrapper around `window.dataLayer.push({ event: name, ...params })`.
No measurement code lives in the app itself; the helper just pushes a
plain object onto the dataLayer GTM's own snippet (in `app/layout.js`)
already creates. This means new tags/params can be added or changed in
the GTM UI later without another deploy.

Three events are wired up, matching GA4's recommended-event names:

- **`generate_lead`** — fired with a `lead_type` param whenever someone
  takes a lead-gen action. Sources:
  - `components/CalendlyLink.js` (`lead_type: "calendly_click"`) — the
    shared client component every "Book a free call" CTA renders through
    (HeroCarousel, Home.js, app/services/page.js, StickyCta.js all use it
    instead of a raw `<a>`, so the tracking only has to live in one place).
  - `components/ContactForm.js` (`lead_type: "contact_form"`) — fired
    right before the mailto redirect in `handleSubmit`.
  - `components/PackageBuilder.js` (`lead_type: "package_request"`) —
    fired right before the mailto redirect in `handleRequest`.
- **`select_content`** — fired with `content_type` and `item_id` params.
  Source: `components/TrackContentView.js`, a `"use client"` leaf with no
  visible output that fires once on mount via `useEffect`. Rendered from
  `app/work/[slug]/page.js` (a server component) as
  `<TrackContentView contentType="case_study" itemId={project.slug} />`.
- **`select_item`** — fired with an `item_id` param when someone picks a
  package tier. Source: `components/PackageBuilder.js`'s tier-selection
  button `onClick`.

`generate_lead`, `select_content`, and `select_item` were chosen because
they're the subset of shroomly's event set that maps to this site's
actual funnel (browse → pick a package/tier → book a call or send a
contact form). Shroomly's ecommerce-specific events — `add_to_cart`,
`begin_checkout`, `purchase`, `remove_from_cart`, `view_cart`,
`view_item` — were deliberately **not** replicated; there's no
cart/checkout/purchase flow here.

## Where it's picked up (GTM side)

Container `GTM-W97LNZG3` (account "harshitcreates", workspace 3). For
each event above, three things exist:

- A **Data Layer Variable** named `DLV - <param>` (Variable Type: "Data
  Layer Variable", Data Layer Version 2) for each event parameter key —
  `DLV - lead_type`, `DLV - content_type`, `DLV - item_id`.
- A **Custom Event trigger** named `CE - <event>` (Trigger Type: "Custom
  Event", Event name = the literal dataLayer event name, fires on all
  custom events, no extra filter conditions) — `CE - generate_lead`,
  `CE - select_content`, `CE - select_item`.
- A **"Google Analytics: GA4 Event" tag** named `GA4 - <event>`, bound to
  the existing "harshitcreates.in - Web" Google Tag config (Measurement
  ID `G-VVGYEZSR2F`) rather than a separate config, with the matching
  `CE - <event>` trigger as its firing trigger and its Event Parameters
  set to the corresponding `{{DLV - ...}}` variables.

This exactly mirrors shroomly's own tag/trigger/variable naming and
structure, confirmed by reverse-engineering shroomly's container directly
in the GTM UI before building this one.

**If you add a new tracked event:** add the `trackEvent(...)` call in
code, then in GTM add any new `DLV - <param>` variables it needs, a
`CE - <event>` trigger, and a `GA4 - <event>` tag wired to that trigger —
same three-piece pattern as above. No code deploy is needed for anything
past the initial `trackEvent` call (e.g. renaming a GA4 event param) since
that all lives in GTM.

## Publishing

New tags/triggers/variables land in the GTM **workspace** as a draft —
they don't affect the live site until the workspace is reviewed and
**Submitted** as a new container version. Always confirm with whoever
owns the site before submitting, since that's the one step that changes
real tracking behavior in production.

## Homepage hero A/B (added 2026-12-13)

The hero has four slides, one per topic (`website`, `recovery`, `app`,
`software`; ids in `components/HeroCarousel.js`, keep them stable). Each
visit gets a random order (kept in sessionStorage for the visit), so the
first slide is a random variant. Code: `components/HeroSlider.js`.

dataLayer pushes:
- `{hero_variant: "<first slide>"}`: a plain variable, no event. Queued
  with `queueEvent` (lib/analytics.js), which does NOT trigger the GTM
  load, so the first paint stays GTM-free.
- `hero_impression` {hero_slide, hero_order}: once per homepage view, queued.
- `hero_slide_view` {hero_slide, hero_position, method: dot|arrow}: when
  the visitor changes slide (autoplay changes are not sent).
- `hero_cta_click` {hero_slide, cta: primary|secondary}: any link/button
  inside a slide. `book_call_click` still fires for the Calendly button.

GTM (version 5, published 2026-12-13): `DLV - hero_slide / hero_variant / hero_order /
hero_position / cta / method`; trigger `CE - hero events` (Custom Event,
regex `^hero_(impression|slide_view|cta_click)$`); tag `GA4 - hero events`
(event name `{{Event}}`, params hero_slide, hero_order, cta, hero_position,
method); `hero_variant` param added to `GA4 - generate_lead` and
`GA4 - book_call_click`.

GA4 custom dimensions (event scope, created 2026-12-13): Hero Slide
(`hero_slide`), Hero Variant (`hero_variant`), Hero CTA (`cta`).

Reading it: Explore > Free form, rows = Hero Slide, values = event count,
filter event name = hero_impression (exposure); then rows = Hero Variant
with event name = generate_lead or book_call_click (which first slide
leads to enquiries). Give it a few weeks: traffic is small.

### Hindi homepage hero (2026-12-14)

`/hi` uses the same HeroSlider and events. Slide ids are `hi_website`,
`hi_recovery`, `hi_app`, `hi_software`, so they show up in the same Hero
Slide / Hero Variant dimensions; filter on the `hi_` prefix to compare the
two heroes. Its CTAs are call/WhatsApp: `hero_cta_click` with cta `call` /
`whatsapp`, plus `generate_lead` with source `hi_home_hero`. No GTM change
needed.

## Free tools (added 2026-12-25)

The /tools pages (lib/tools.js) report through `trackTool()` in
`lib/tools/browser.js` and `components/tools/ToolCtaLink.js`:

- `tool_use` {tool, tool_action, variant?}: tool_action is `convert` (amount in
  words, first input), `copy` (variant en / hi / intl), `start` (document
  maker, first edit), `upload` (image resizer), `generate` (UPI QR, variant
  fixed_amount / open_amount). Each fires once per page view, except copy.
- `tool_download` {tool, format, kb?}: format pdf / excel / word (documents),
  jpg (+ kb limit, resizers), qr_png / standee_png / print (UPI).
- `tool_cta_click` {tool}: the "talk to us" card at the end of a tool page
  (tool = the slug) or the /tools hub (tool = `hub`). This is the step from
  free tool to enquiry.

`tool` is the page slug (e.g. `gst-bill-format`, `resize-image-to-50kb`).

GTM (version 6, published 2026-12-25): `DLV - tool / tool_action / format /
kb / variant`; trigger `CE - tool events` (Custom Event, regex
`^tool_(use|download|cta_click)$`); tag `GA4 - tool events` (event name
`{{Event}}`, params tool, tool_action, format, kb, variant), a copy of
`GA4 - hero events` on the same Google tag.

GA4 custom dimensions (event scope, created 2026-12-25): Tool (`tool`),
Tool Action (`tool_action`), Tool Format (`format`), Tool Variant
(`variant`), Tool KB Limit (`kb`). None of the tool events is a key event;
`tool_cta_click` is the candidate if the owner wants one.

Reading it: Explore > Free form, rows = Tool, columns = Event name, values =
event count, filter event name matches `tool_`. Which tools bring people
(page views on /tools/*), which get used (tool_use), which deliver
(tool_download) and which lead to an enquiry (tool_cta_click, then
generate_lead in the same session).

Phase 2 (2026-12-27) uses the same three events; new values only:
- tool_action `calculate` (GST calculator, first change), `copy` with variant
  `add` / `remove` (GST breakup), `upload` (passport photo), `generate` with
  variant `link` / `place_id` (Google review QR), `start` (receipts, salary
  slip, letterhead, new document types).
- tool_download format `sheet_6x4` / `sheet_a4` / `single` / `print` with
  variant = photo size (`in` / `us` / `stamp`) for the passport maker;
  `pdf` / `word` with variant `letter` / `blank` for the letterhead;
  `qr_png` / `standee_png` / `print` for the review QR.
No GTM or GA4 change was needed: the trigger matches by event name and the
dimensions already exist.


## AI assistant traffic and lead attribution (2026-12-27)

- GA4's Default Channel Group has a built-in **AI Assistant** channel
  (Google-maintained). ChatGPT visits arrive as `chatgpt.com / ai-assistant`.
  No custom channel group was created. Claude's apps usually send no
  referrer, so those visits are Direct.
- Contact-form leads carry `found_via` (visitor's answer), `referrer` and
  `landing_page` (first external touch, 30 days, `lib/attribution.js`). This
  is stored in the DB only; it is **not** sent to GA4 (no PII risk, no GTM
  change). Adding `found_via` to `generate_lead` would need a GTM tag param,
  a GA4 custom dimension and a GTM publish (owner approval).
