# AEO / GEO: research, scorecard and roadmap (2026-12-27)

Why: the owner reports most leads now come from ChatGPT, Claude and other AI
assistants. This doc records what the research says wins AI recommendations,
how harshitcreates.in scores against it today, and the plan.

## 1. What the research says (Dec 2026)

Most published data comes from SEO vendors with small samples; the points
below are the ones several independent sources agree on.

1. **AI answers are mostly built from live web search, not only training
   data.** ChatGPT search needs `OAI-SearchBot` access; Claude uses
   `Claude-SearchBot` (index) and `Claude-User` (fetch on request). Blocking
   them removes you from those answers.
2. **Google AI Overviews / AI Mode use normal Search ranking.** Google's
   2026 guidance says no special markup or files are needed: be indexed,
   snippet-eligible, and helpful. Normal SEO work carries over.
3. **Off-site brand mentions beat backlinks.** Ahrefs (75k brands): branded
   web mentions correlate ~0.66-0.71 with AI visibility, YouTube mentions
   ~0.74, backlinks ~0.22. Seer found similar for ChatGPT. Correlation only.
4. **Engines cite many sources but recommend few names.** For local and
   service questions ChatGPT leans on map/places data, directories and
   "best of" lists; Google AI Mode leans on Google Business Profile and the
   business's own site.
5. **For agency/developer questions, Clutch is the most-cited directory**
   (e.g. 55 of 77 answers in one Ahrefs Brand Radar sample; GoodFirms 18,
   DesignRush 14). Reddit matters more for ChatGPT/Perplexity in some
   studies, not at all in others.
6. **Pages that get quoted are extractable:** a direct answer up top,
   definitions, numbers, comparison tables, steps, named sources. The GEO
   paper's best tactics: cite sources, add quotations, replace vague claims
   with statistics.
7. **llms.txt is weak.** Ahrefs: 97% of llms.txt files got no requests; the
   few reads are mostly coding agents. Keep ours (it is auto-generated and
   costs nothing) but don't invest further.

## 2. What we measured

**GA4, last 90 days (Sep 28-Dec 26):** 331 sessions. chatgpt.com is the
third source (12 sessions, after direct 242 and Google 62) and the best
quality one: 83% engaged, 1m24s average vs 28%/19s for direct. gemini 1
session. All ChatGPT sessions landed on the **homepage**: it recommends the
business, it doesn't cite a deep page. Google AI Overviews sent visits to
`/blog/website-disappeared-what-to-do` (`googsrc=ai-uk`). No claude.ai
sessions appear; Claude's apps usually pass no referrer, so those visits
land in "direct". Leads come mainly by WhatsApp/call, so GA4 can't tie a lead
to an assistant. The owner's "mostly from AI" comes from talking to clients,
and today nothing on the site records it.

**Live ChatGPT tests (2026-12-27, temporary chat in the owner's account, web
search on; memory may personalise results):**

| Prompt | Harshit Creates named? | Who was named, from what |
|---|---|---|
| "Who is a good website developer in Lucknow for a small business?" | No | 7 Lucknow firms from the map layer, each with 100-220 Google reviews (4.7-5.0) |
| "Domain expired, developer stopped responding, who in India can recover it?" | No | 3 map listings (Noida host, a registrar, a data-recovery firm) plus NIXI/ICANN guidance. Our /website-recovery-services page wasn't used |
| "Freelance Next.js developer in India for a startup MVP?" | No | 6 individual developers' portfolio sites that say "MVP development" and "open to freelance" in plain words, plus an Upwork profile |
| "What is Harshit Creates, is it a good choice?" | Yes, accurate and positive | Read our homepage, packages, services, LinkedIn; quoted the right prices and "4.8 from 6 reviews"; verdict "I'd shortlist Harshit Creates" |

Takeaway: once someone asks about us by name, ChatGPT describes us well.
For unbranded buyer questions we're invisible, and the reasons are review
volume, local map signals and how plainly a page says what we offer. The site's
technology isn't the problem.

**Site audit (live):** robots.txt allows every AI crawler (tested
OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, Claude-User,
ClaudeBot, PerplexityBot, Google-Extended, bingbot: all 200). Static pages,
sitemap (119), Bing Webmaster set up, llms.txt (143 lines). One linked JSON-LD graph
(Person, ProfessionalService, WebSite, FAQPage, Service, Breadcrumb,
BlogPosting). `sameAs` has LinkedIn, GitHub, GBP only. 10 blog posts, 11 case
studies, ~2,500 words on the homepage, 684 on /about. Authority: DR 36, 11
linking sites (Ahrefs, 2026-12-25). Directory listings were dropped by the
owner on 2026-12-25 (GBP, Bing Places, Justdial, Sulekha stay).

## 3. Scorecard

| Area | Score | Why |
|---|---|---|
| Crawler access and indexability | 10/10 | Every AI bot allowed, static pages, sitemap, Bing |
| Structured data and entity clarity | 9/10 | One linked graph; few `sameAs` profiles |
| Branded answer accuracy | 9/10 | ChatGPT's brand answer is correct, prices included |
| Extractable answer content | 6/10 | FAQs and guides exist; few numbers, sources, comparison tables or "how much does it cost" answers; developer pages don't say "freelance, available for MVPs" plainly |
| Freshness | 6/10 | Posts carry dates; landing pages have no visible "updated" date |
| Reviews and local signals | 2/10 | 6 Google reviews against 100-220 for every firm ChatGPT named |
| Off-site mentions and authority | 2/10 | 11 linking sites, no Clutch, YouTube or press, listings stopped |
| Measuring AI leads | 2/10 | No "how did you find us", no referrer on leads, no AI channel in GA4 |
| **Overall** | **46/100** | On-site ~8/10. Off-site and measurement ~2/10 |

(Overall = the eight scores weighted toward the areas the research says
decide unbranded recommendations: reviews/local and mentions count double.)

## 4. Roadmap

### Step 0: measure it (this week, code, Claude can do it)
- [x] Contact form: optional "How did you find us?" (built 2026-12-27,
      branch `aeo-geo`): `lib/attribution.js`, `ContactForm.js`,
      `api/contact`, `lib/db.js`, /admin columns "Found via" and "Came from".
      First external referrer + landing page (with utm_source; ChatGPT adds
      `utm_source=chatgpt.com`) kept in localStorage for 30 days. **Owner:
      run the 3-line migration in docs/admin-panel-setup.md**; until then
      the details are folded into `source`, so nothing is lost.
- [ ] WhatsApp/call: ask the same question on the first reply (owner habit,
      one line), and log it in the lead.
- [x] GA4: not needed. GA4's Default Channel Group now has a built-in
      **"AI Assistant"** channel (Google-maintained; checked 2026-12-27), and
      ChatGPT visits already arrive as `chatgpt.com / ai-assistant`. Use
      Reports > Acquisition > Traffic acquisition, Session primary channel
      group = AI Assistant. Claude app visits still show as Direct (no
      referrer): the form question covers those.
- [x] Monthly prompt panel written: docs/aeo-geo-kit.md §1. First full run
      due early January 2027.
- [ ] Monthly prompt panel: the 4 prompts above plus ~16 more (city ×
      service, problem, hire, brand) in ChatGPT, Claude, Gemini, Perplexity
      and Google AI Mode. Log named/not named and who was named, here.

### Step 1: reviews and Business Profile (weeks 1-8, owner-led)
The single biggest gap: ChatGPT's local answers come from the map layer,
and every firm it named has 100+ Google reviews.
- [ ] Ask every past and current client for a Google review, with a direct
      link (our own `/tools/google-review-qr-code` works). Real clients
      only, no incentives, no review swaps (against Google's rules).
      Targets: 20 by end of February, 40 by June.
- [ ] Reply to every review (mentions of the service in replies are fine).
- [ ] GBP: categories (Website designer primary) and 8 services are already
      set (2026-11-30). Still open: a one-line description on each service
      (Claude drafts, owner applies), and check "Software company" is among
      the secondary categories.
- [ ] Keep the weekly GBP posts going (queue in docs/gbp-posts.md).

### Step 2: answer-shaped pages (weeks 2-8, code + copy, drafts to owner)
- [x] Done 2026-12-27 (branch `aeo-geo`): ledes of the hire and MVP pages
      now say "Harshit Dixit, a freelance … developer" first, hire page has an
      "At a glance" table, MVP page a freelancer/agency/first-hire table,
      /about a one-line facts strip under the H1. No prices added (landing
      copy rule).
- [ ] ~~**Freelance developer page / sections.**~~ The MVP prompt picked
      portfolio sites that say in the first lines "freelance Next.js
      developer, open to MVP work". Rework the top of
      `/mvp-development-startups-india` and `/hire-full-stack-developer-india`
      (and the /about intro) to say exactly that, with Harshit's name, years,
      stack, engagement models (fixed price, monthly, fractional CTO) and
      the starting price we already publish.
- [x] Done 2026-12-27: /website-recovery-services answers in its first two
      sentences, plus tables "Which kind of recovery do you need?" and "What
      happens to a domain after it expires" (ICANN ERRP 30-day RGP, registry.in
      FAQ cited) and a numbered first-24-hours list.
- [ ] ~~**Website recovery answer.**~~ Our recovery page and the two recovery
      posts should answer the question ChatGPT answered without us: domain
      vs site vs access recovery, .in and .com redemption periods (cite NIXI
      and ICANN), what to do in the first 24 hours, what it costs, and the
      Mushroom Society case (5 days). Answer in the first two sentences;
      add a steps list and a table.
- [x] Done 2026-12-27: /blog/website-cost-india with the owner's figures
      (static from ₹5,000; business website with login, analytics, SEO from
      ₹40,000). **Mismatch to resolve:** lib/packages.js still says Starter
      ₹4,000 and Business ₹9,000 (shown on /packages and in the hero).
- [ ] ~~**Cost pages.**~~ ChatGPT invents its own Lucknow price ranges. A
      "How much does a website cost in Lucknow / India in 2027" guide with
      our published starting prices and what changes the price would give
      it a real source. Owner decision: fits the published packages, but
      the website cost calculator was deferred for the no-prices policy.
- [x] Done 2026-12-27: /blog/wordpress-vs-custom-website and
      /blog/freelancer-vs-agency-website. "Website or GBP first" skipped:
      /blog/get-business-on-google already answers it (one page per intent).
- [ ] ~~**Decision pages**~~ for the questions assistants ask back: "WordPress
      or custom Next.js for a small business?", "Freelancer or agency in
      Lucknow?", "Website or Google Business Profile first?". Tables,
      plain verdicts, our own experience.
- [ ] Case studies: add the real numbers we have (time to launch, speed
      scores, enquiries) where the client agrees. Never invent figures.
- [x] `updated` field on landings renders "Updated <date>" (set on the 3
      pages changed 2026-12-27). Set it by hand only when copy changes.

### Step 3: get mentioned elsewhere (months 2-6, owner-led, Claude drafts)
Mentions correlate with AI visibility far more than links.
- [ ] **Owner decision: Clutch.** SWOT and recommendation in
      docs/aeo-geo-kit.md §8 (narrow exception: one free profile, only if 3+
      clients agree to review). Listings were dropped on 2026-12-25, but
      Clutch is the directory AI answers cite most for agency and developer
      questions. One profile, plus asking 3-5 clients for Clutch reviews,
      may be worth an exception.
- [ ] YouTube: short screen recordings of the free tools ("rent receipt
      for HRA in 2 minutes") and of fixes (a site recovery walkthrough).
      YouTube mentions had the highest correlation in the Ahrefs study.
- [ ] LinkedIn: one post a week from Harshit's profile on real work
      (already in `sameAs`).
- [ ] Reddit and Quora: answer real questions in r/lucknow,
      r/developersIndia, r/IndianStartups as Harshit, disclosed, only when
      genuinely useful. No self-promo posts.
- [ ] "Website by Harshit Creates" credit in client site footers, with the
      client's consent.
- [ ] Outreach for the free tools (CA, HR, and small business blogs) and
      IIIT Lucknow alumni features or podcasts.

### Keep doing / don't do
- Keep: crawler access, static pages, JSON-LD graph, llms.txt as is.
- Add to `sameAs` each real profile as it appears (YouTube, Clutch).
- Don't: buy placements in "best of" lists, mass-produce thin city pages,
  invent reviews or numbers, or chase llms.txt variants.

## 5. How we'll know it works
- AI-assistant sessions (GA4 channel) and self-reported "found via AI"
  leads, monthly.
- Prompt panel: unbranded mention rate (baseline 2026-12-27: 0 of 3 in
  ChatGPT; branded 1 of 1, accurate).
- Google review count (baseline 6).
- Re-score this card in March 2027.

Drafts for every owner-led item (review messages EN/HI, GBP service
lines, LinkedIn posts, YouTube scripts, footer-credit ask): docs/aeo-geo-kit.md.

## Sources
- GEO surveys and citation studies: arxiv.org/pdf/2607.14035,
  arxiv.org/pdf/2604.25707, arxiv.org/pdf/2610.15382
- Local AI citations: BrightLocal via bccinteractive.com/blog/local-ai-search-statistics,
  cheers.tech/geo-academy/ai-local-recommendation-factors-2026,
  getpaigent.com/research/cited-isnt-recommended
- Agency recommendations: dirjournal.com (Ahrefs Brand Radar),
  locallyvisible.ca/blog/how-to-get-recommended-by-chatgpt-canada,
  inexxus.com/insights/ai-search-visibility-study-2026,
  doodleweb.ca/downloads/aeo-citation-index-2026.pdf
- Mentions vs links: ahrefs.com/blog/ai-overview-brand-correlation,
  ahrefs.com/blog/ai-brand-visibility-correlations
- Google AI features guidance (secondary coverage): wordstream.com/blog/google-ai-search-guidelines,
  slobodandekanic.com/google-ai-search-guidance
- Crawlers: support.claude.com/en/articles/8896518,
  seroundtable.com/anthropic-updates-its-crawler-docs-40978.html,
  citeloop.ai/guides/oai-searchbot
- llms.txt: ahrefs.com/blog/llmstxt-study,
  commoncrawl.org/blog/a-content-analysis-of-llms-txt-files-from-the-july-2026-crawl-archive
