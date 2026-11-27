# Analytics guide: what's tracked and where to see it

A practical guide to checking how harshitcreates.in is doing: which events
the site sends, what each one means, and the exact clicks in GA4, Search
Console and the admin panel to see them.

> Google account: all Google dashboards for this site are on the account
> signed in as **authuser 2** in Chrome. If a link opens the wrong account,
> add `?authuser=2` to the URL or switch accounts from the avatar at the
> top right.

| Tool | What it answers | Link |
|---|---|---|
| **GA4** | Who visited, from where, what they did, how many leads | [analytics.google.com](https://analytics.google.com/analytics/web/?authuser=2#/a404683186p549933038/reports/intelligenthome) |
| **Search Console** | Which Google searches show the site, rankings, indexing problems | [search.google.com/search-console](https://search.google.com/search-console?resource_id=sc-domain%3Aharshitcreates.in&authuser=2) |
| **Admin panel** | The actual contact-form and package-request submissions | [harshitcreates.in/admin](https://www.harshitcreates.in/admin) |
| **Google Tag Manager** | The plumbing that forwards site events into GA4 (rarely needed) | [tagmanager.google.com](https://tagmanager.google.com/?authuser=2), container `GTM-W97LNZG3` |

GA4 property: **harshitcreates.in** (measurement ID `G-VVGYEZSR2F`).

---

## 1. What the site tracks

### Events the site sends on purpose

Every custom event goes through one helper, `trackEvent()` in
`lib/analytics.js`. It pushes to the GTM dataLayer, and GTM forwards it to GA4.

| Event | When it fires | Parameters | Fired from |
|---|---|---|---|
| `generate_lead` | Someone takes a step that is a real enquiry (see lead types below) | `lead_type`, sometimes `source` | see below |
| `select_item` | A package tier is clicked on `/packages` | `item_id` = tier id (`starter`, `business`, `ecommerce`, `custom`) | `components/PackageBuilder.js` |
| `select_content` | A case study page is opened | `content_type` = `case_study`, `item_id` = project slug | `components/TrackContentView.js` (on `/work/[slug]`) |
| `book_call_click` | A "Book a free call" link to Calendly is clicked | none | `components/CalendlyLink.js` |

**`generate_lead` lead types**, from the `lead_type` parameter:

| `lead_type` | Meaning | Fired from |
|---|---|---|
| `call` | Tapped a **Call** button | `LeadActions.js` (landing pages, `source` = page slug), `MobileLeadBar.js` (`source` = `mobile_bar`) |
| `whatsapp` | Tapped a **WhatsApp** button | same two components as `call` |
| `contact_form` | Contact form submitted **and saved** (fires only after `/api/contact` succeeds) | `components/ContactForm.js` |
| `package_request` | Package request submitted on `/packages` | `components/PackageRequestSheet.js` |
| `calendly_booking` | A Calendly slot was actually **booked** inside an embedded calendar (on `/contact`, `/packages`) | `components/CalendlyBookingTracker.js` |

`generate_lead` is marked as a **Key event** in GA4, so it is what
"Key events" means in every report. A call or WhatsApp tap counts as a lead
even if the person never actually calls, so treat those as *intent*.
Form, package and booking leads are confirmed enquiries.

### Events GA4 collects by itself

No code for these; GA4's enhanced measurement sends them automatically.

| Event | Meaning |
|---|---|
| `page_view` | A page was opened |
| `session_start`, `first_visit` | A visit started / a brand-new visitor |
| `user_engagement` | Time spent with the page in focus |
| `scroll` | Scrolled to 90% of a page |
| `click` | Clicked a link to **another website** (outbound), e.g. LinkedIn, Calendly, a project's live site |
| `form_start` | Started typing into a form |

### Known gaps

- **`book_call_click` has not appeared in GA4** in the last 28 days. Either
  nobody clicked a Calendly link in that time, or there is no GTM tag
  forwarding it. Check in GTM that a `CE - book_call_click` trigger and
  `GA4 - book_call_click` tag exist (section 6). Until then, outbound
  Calendly clicks still show up as the automatic `click` event.
- **Bookings made on calendly.com in a new tab are not tracked.** Only
  bookings inside the embedded calendars fire `calendly_booking`. Check
  Calendly's own dashboard or your inbox for those.
- **`source` is not a GA4 dimension yet**, so "which landing page did the
  call come from" is read from the page path instead (recipe in 3.4). To
  report on `source` directly, register it in **Admin → Custom definitions**
  (event-scoped, parameter `source`).
- **`select_item` is noisy.** It fires on every tier click, so a single
  visitor flicking between tiers can log dozens. Look at *users*, not
  event count.
- **The `lead_type` dimension was created on 6 Sep 2026.** Leads before
  that date show as `(not set)`.
- **GTM loads on first interaction** (scroll, tap, key press) or 6 seconds
  after the page loads, to keep the site fast. A visitor who leaves within a
  few seconds without touching anything is not counted. Ad clicks (with a
  `gclid`) are always counted immediately.

---

## 2. GA4 basics

- **Date range** is at the top right of every report. The default is
  *Last 28 days*; switch to *Last 90 days* or a custom range when numbers
  are small.
- **Reports** (bar-chart icon, left) holds the ready-made reports.
  **Explore** (compass icon) is for custom tables.
- In any report table, the **dimension dropdown** above the first column
  (e.g. "Session primary channel group") changes what the rows are. The
  **+** next to it adds a second breakdown.
- **Realtime** (Reports → Realtime overview) shows the last 30 minutes. Use
  it to test that tracking works.

---

## 3. Recipes: how to see specific things

### 3.1 How many leads, and what kind

1. **Reports → Engagement → Events**.
2. Click **`generate_lead`** in the table.
3. Scroll to the **Lead Type** card. It splits leads into call / whatsapp /
   contact_form / package_request / calendly_booking.

### 3.2 Where visitors come from, and which source brings leads

1. **Reports → Acquisition → Traffic acquisition**.
2. Rows are channels: Organic Search (Google, unpaid), Paid Search
   (Google Ads), Direct, Referral, Organic Social, AI Assistant.
3. Useful columns: **Sessions**, **Engagement rate** (above roughly 50% is
   healthy), **Average engagement time**, **Key events** (= leads).
4. To see leads only, open the **Key events** column header dropdown and
   pick `generate_lead`.

**Organic Search** is the number the SEO work is meant to grow.

### 3.3 Which pages people land on, and how they perform

1. **Reports → Engagement → Landing page**.
2. Rows are the first page of each visit. Compare **Average engagement
   time** and **Key events**. A landing page with many sessions but a few
   seconds of engagement means visitors leave immediately; check what ad or
   search sends them there.

### 3.4 Which page a call or WhatsApp lead came from

1. **Explore → Blank exploration**.
2. Under **Dimensions** click **+** and import **Event name**,
   **Lead Type** and **Page path and screen class**. Under **Metrics** import
   **Event count** and **Total users**.
3. Drag *Page path and screen class* and *Lead Type* into **Rows**, and
   *Event count* into **Values**.
4. Under **Filters** add *Event name* exactly matches `generate_lead`.
5. Set the date range at the top left. Name and save it so you can reopen
   it next time.

### 3.5 Which package tiers people look at

**Reports → Engagement → Events → `select_item`**. The *Item ID* breakdown
(or an exploration with Item ID as rows) shows which tiers get clicked. Use
the **Total users** column.

### 3.6 Which case studies get read

**Reports → Engagement → Events → `select_content`**, or **Reports →
Engagement → Pages and screens** filtered to `/work/`.

### 3.7 Is traffic from AI assistants growing?

**Reports → Acquisition → Traffic acquisition** → the **AI Assistant** row
(ChatGPT, Perplexity, Gemini, Copilot referrals). Switch the dimension to
*Session source* to see which assistant.

### 3.8 Test that tracking still works (after a deploy)

1. Open **Reports → Realtime overview**. (*Admin → DebugView* only shows
   visits made with GTM Preview / Tag Assistant switched on.)
2. On your phone, open the site, scroll once, then tap **WhatsApp** on any
   service page.
3. Within about 30 seconds, `generate_lead` should appear in the
   *Event count by Event name* card. Click it to see `lead_type`.

---

## 4. Search Console: how the site does on Google search

GA4 shows what happens **after** someone arrives. Search Console shows what
happens **before**: which searches showed the site and whether people
clicked.

| Question | Where |
|---|---|
| Which searches show the site, and the rank for each | **Performance → Search results → Queries** tab. Tick **Average position** at the top to show rank. |
| How each page performs in search | same report → **Pages** tab |
| Track one keyword over time | **+ Add filter → Query** → contains → e.g. `lucknow` |
| Compare this month with last | Date filter → **Compare** → *Compare last 28 days to previous period* |
| Pages Google hasn't indexed, and why | **Indexing → Pages** → *Why pages aren't indexed* table |
| Ask Google to (re)crawl a page | Paste the full URL in the **Inspect** bar at the top → **Request indexing** (about 10 per day) |
| Sitemap status | **Indexing → Sitemaps** (submit as the full URL `https://www.harshitcreates.in/sitemap.xml`) |

How to read it:
- **Impressions** = times the site appeared in results. **Clicks** = times
  someone clicked. **CTR** = clicks ÷ impressions.
- **Average position**: 1–10 is page one. 11–20 is page two, where most
  pages that are almost winning sit.
- High impressions with 0 clicks at a good position means the title and
  description aren't compelling. Rewrite them.
- New pages typically take **2–8 weeks** to show stable rankings.

**Baseline to beat** (26 Aug – 26 Nov 2026): 27 clicks, 2.2K impressions,
CTR 1.2%, average position 23.6; in GA4, 47 Organic Search sessions.

---

## 5. Admin panel: the real enquiries

[harshitcreates.in/admin](https://www.harshitcreates.in/admin) lists every
saved **contact form** and **package request** (name, phone, message, which
page it came from, time received). This is the source of truth for form
leads. GA4's `contact_form` / `package_request` counts should match it.
Call and WhatsApp taps never appear here, because those conversations happen
on your phone.

---

## 6. How an event gets from the site into GA4 (for changes)

```
button tap → trackEvent("generate_lead", { lead_type: "call" })      lib/analytics.js
          → window.dataLayer.push(...)
          → GTM container GTM-W97LNZG3:
               trigger  "CE - generate_lead"   (Custom Event)
               variable "DLV - lead_type"      (Data Layer Variable)
               tag      "GA4 - generate_lead"  (GA4 Event → G-VVGYEZSR2F)
          → GA4
```

To **add a new event**:
1. Call `trackEvent("event_name", { param: value })` in the component.
2. In GTM, add a `DLV - <param>` variable per parameter, a
   `CE - <event_name>` trigger and a `GA4 - <event_name>` tag. Then
   **Submit** the workspace; nothing changes on the live site until you do.
3. In GA4, **Admin → Custom definitions → Create custom dimension** for each
   parameter you want to break reports down by.
4. Optionally, mark it as a **Key event** in **Admin → Events**.

More background on the original GTM setup is in `docs/analytics-setup.md`.
Its note about a `calendly_click` lead type is outdated: link clicks now
fire `book_call_click`, and only real bookings count as leads.
