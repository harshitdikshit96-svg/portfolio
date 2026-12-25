# Free tools for traffic: research (2026-12-25, round 3 with Ahrefs)

Owner's idea: put free tools that people search for in large numbers on
harshitcreates.in to pull traffic, and turn some of it into leads. This doc is the
research. **Nothing is built yet; waiting for the owner to pick.**

## Sources and limits

- **Google Keyword Planner** (Ads account, authuser=2), India, Dec 2025 - Nov 2026:
  - round 1: about 225 hand-picked tool keywords;
  - round 2: **2,290 real phrasings from Google autocomplete** (18 seeds x 13
    suffixes, Google India) run for volume;
  - round 3: Discover on broad seeds (online calculator/generator/maker/converter/
    checker): 4,605 ideas, top 300 by volume read;
  - round 4: 44 keywords for the new clusters round 3 surfaced.
  Volumes are Google's buckets (1K-10K etc.). "CPC" = top-of-page bid, high range,
  a proxy for money in the query. Draft plans from Dec 25 sit in the Ads account
  (harmless).
- **Semrush (owner's free account):** the free plan allows 10 requests a day, and
  Bulk Analysis shows only the first row without a paid trial. One full data point
  was captured before the limit: **"amount in words" 14.8K/month, KD 38; "amount in
  words in indian rupees" 12.1K, KD 16; "amount in words in excel" 3.6K, KD 28;
  "excel formula for amount in words" 3.6K, KD 29; "how to write cheque amount in
  words" 480, KD 31.** The 7-day trial ($0 today, then $139.95/month unless
  cancelled) would give KD for the whole shortlist in one bulk run: the owner's call.
- **Who ranks**: Google India top results (gl=in) checked for 31 shortlisted queries.
- Baseline (GSC, 28 days to Dec 23): 36 clicks, 5.33K impressions, CTR 0.7%,
  avg position 24.4, 265 queries.


## Round 3: Ahrefs (free tools, India database)

Ahrefs isn't logged in, so this used the free Keyword Generator (difficulty band
Easy/Medium/Hard + volume for the top variants of each seed) and the free Website
Authority Checker (DR). The free backlink checker refused our domain.

### Difficulty by cluster

| Cluster | Ahrefs says | Verdict |
|---|---|---|
| **Document formats** | invoice format Medium (>10K); quotation format, salary slip format, letterhead format, bill format **Easy (>10K each)**; gst bill / gst invoice / tax invoice / purchase order / delivery challan / cash memo formats Easy (>1K each); every "in excel", "in word", "pdf" variant Easy | **Best cluster.** Offer Excel/Word/PDF downloads, not just a web form |
| Industry bills and receipts | hotel bill, taxi bill, transport bill format; rent, money, cash, payment, donation, fee receipt format: all **Easy, >1K each** | More pages on the same engine |
| **Amount in words** | amount in words Easy (>10K); in indian rupees Easy (>1K); Excel formula variants Easy; how to write cheque amount in words Easy | Confirmed |
| **UPI QR** | upi qr code generator **Easy (>10K)**; free / with amount / create variants Easy | Confirmed |
| Google review QR | google review qr code Easy (>1K); "how to get / create / make / download google review qr code" all Easy | Confirmed; answer the how-to questions on the page |
| **Resize to KB** | resize image **Hard** (>1M) and "online" variants Hard; but **resize image to 20kb / 50kb / 100kb Easy (>10K each)**, to 200kb Easy (>1K), image resize in kb Medium (>10K); signature resize Easy (>10K); SSC / RRB / PAN-card signature resize Easy (>1K each) | Go after the KB-specific and exam-specific pages, never the generic term |
| Passport photo | passport size photo maker Medium (>100K); "passport size photo size in cm / inch / ratio" **Easy (>10K each)** | Informational size guide + tool |
| GST calculator | gst calculator Medium (>100K); online Easy (>10K); india / free / reverse Easy (>1K) | Target the Easy variants |
| Website cost | all Easy, but small (>100 each) | Keep: it's for leads, not traffic |
| Website checker | **Hard** across the board (fake/scam/safe website checker too) | Demote to phase 3 |
| Domain expiry | Medium (>1K) | Phase 3, as the recovery bridge only |
| WhatsApp link | generator/create Medium (>1K) | Phase 3 |
| Margin calculator | dominated by **stock-trading** intent (zerodha/f&o margin calculator) | Drop |
| heic to jpg | Hard | Drop |

### Who ranks, by Domain Rating (DR)

**harshitcreates.in: DR 36**, but only **11 linking websites** (528 backlinks).
Strong enough to compete, thin in link diversity: tools that earn links fix exactly that.

| Competitor | DR | Ranks for |
|---|---|---|
| invoicemint.in | 2 | gst bill format |
| num2word.com | 11 | amount in words |
| sarkaridiary.in | 25 | resize image to 20kb |
| paysliper.com | 28 | salary slip |
| runkarobar.com | 31 | delivery challan |
| upi.pe | 37 | UPI QR |
| convert.town | 48 | resize, amount in words, passport photo |
| pi7.org | 54 | resize, signature, passport photo |
| simpleimageresizer.com | 60 | resize |

For documents, amount in words and UPI QR, the ranking sites have DR at or below ours.
For resize, the leaders are DR 48-60, but DR-25 sarkaridiary still ranks on the
KB-specific terms.

## The filter

1. **Can we win page 1?** Skip queries Google answers itself (age, BMI, percentage,
   unit/currency, timer, speed test, "what is my ip") and queries owned by giants
   (EMI/SIP: Groww, banks, SEBI; PDF converters: iLovePDF/Smallpdf/Adobe; website
   builders: Wix/Canva/Google Sites). Prefer queries where **small sites already rank**.
2. **Is the searcher our customer?** (shop owner, accountant, small employer)
3. **Is there a natural bridge to a service page?**
4. **Does it run in the browser?** Site rule (docs/compute-sanity.md): no server
   function per page view. Client-side tools keep pages static and free to serve.

Side benefit that matters more than the visits: useful tools earn links, and the
Dec 20 audit found the bottleneck is **authority**, not on-site tech.

## Finding 1: the biggest fit is a "business document maker" cluster

Round 2 and 4 show business owners in India searching for **formats** (templates)
far more than for "generators", and in many separate phrasings:

| Query | Volume | CPC |
|---|---|---|
| invoice format | 10K-100K | ₹29 |
| gst bill format | 10K-100K | ₹36 |
| bill format | 10K-100K | ₹43 |
| invoice generator online / invoice generator for free / bill generator online | 10K-100K each | ₹37-43 |
| quotation format | 10K-100K | ₹22 |
| purchase order format | 10K-100K | ₹136 |
| letterhead format | 10K-100K | ₹28 |
| salary slip format / salary slip download / salary slip sample | 10K-100K each | ₹19-20 |
| tax invoice format, cash memo format, delivery challan format, payment receipt format, quotation format in word (+900%), salary slip format in excel, salary slip generator | 1K-10K each | ₹30-71 |

Who ranks: Zoho, Refrens, Tally, Canva **plus small Indian sites** (invoicemint.in,
stockregister.in, runkarobar.com, hajaribook.com, invoicefree.in, paysliper.com,
calcguru.in). Winnable.

**Proposal:** one engine (fill in a form, get a print-ready PDF, plus
downloadable Word/Excel versions, all in the browser, nothing stored), published as
**many landing pages**, one per document: invoice, GST bill, quotation, purchase
order, delivery challan, cash memo, payment receipt, salary slip, rent receipt,
letterhead. Each page targets its own "format" query family. The engine reuses
amount-in-words and the GST calculator. Bridge: "Making these by hand every day?
We build billing and inventory software" -> the billing/ERP/CRM pages. This is the
strongest traffic-plus-leads idea in the research.

## Finding 2: a "reduce to X KB" traffic engine (huge, winnable, not our buyers)

Round 3 showed India's biggest tool demand is file resizing for government and job
forms (SSC, bank, university uploads with KB limits):

| Query | Volume |
|---|---|
| image size reducer | **1M-10M** |
| pdf size reducer | **1M-10M** (but iLovePDF/Adobe rank) |
| resize image to 20kb | 100K-1M |
| image resize in kb | 100K-1M |
| photo size reducer | 100K-1M |
| passport size photo maker | 100K-1M |
| compress pdf to 100kb | 100K-1M |
| heic to jpg, webp to jpg | 100K-1M each |
| photo resize 50kb, compress image to 20kb, signature resize, pdf mb to kb converter, passport photo maker | 10K-100K each |

Who ranks for the image ones: **small Indian sites** (image.pi7.org, convert.town,
simpleimageresizer.com, imresizer.com, tools.sarkaridiary.in). Winnable. Image
resizing to a target KB is easy in the browser; PDF compression in the browser is
harder (do images first).

Trade-off for the owner: these visitors are students and job applicants, not
clients. The value is raw traffic and links that lift the whole domain. They would
live under `/tools`, away from the service pages. If the owner wants the agency
brand kept clean, the alternative is a separate domain, but then the authority
doesn't flow to harshitcreates.in, which defeats the purpose.

## Finding 3: round-1 shortlist, confirmed

| Tool | Key searches | Who ranks | Bridge |
|---|---|---|---|
| **Amount in words (Indian rupees)** + Excel formula page | amount in words 14.8K (KD 38); in indian rupees 12.1K (**KD 16**); amount in words rupees / converter 10K-100K; amount in words in excel + excel formula 3.6K each | Small sites (num2word, convert.town, vedantu, numbertowords.in) | Billing software; also feeds the document maker |
| **UPI QR code generator** (merchant standee, with amount) | upi qr code generator 10K-100K (₹119); upi qr code 1K-10K; upi qr generator 1K-10K (+900%); upi merchant qr code 1K-10K; upi qr code generator free 1K-10K | Small sites (a GitHub page, labnol, upi.pe) + Razorpay/Cashfree | Get business online, e-commerce |
| **Google review QR poster** | google review qr code 10K-100K; generator 1K-10K; google review link generator 1K-10K | Generic QR sites | Local SEO / GBP |
| **Website / app cost calculator (India)**, our real prices -> quote | website development cost in india 1K-10K; website making cost in india 1K-10K; website creation cost 1K-10K; website hosting cost/price 1K-10K (₹182); cost calculator queries 100-1K | Weak/foreign pages | Direct lead |
| **Website health check** (down / SSL / domain expiry / DNS / "is this site genuine") | site checker online 10K-100K; website checker 10K-100K; ssl checker 10K-100K (₹802); website checker safe/genuine/authenticity 1K-10K each; domain expiry check/lookup 1K-10K (₹135) | Monitoring SaaS: medium | Website recovery |
| **GST calculator** (inclusive/reverse, CGST+SGST split, Hindi) | gst calculator 100K-1M; gst calculator online 10K-100K; with cgst and sgst / formula 1K-10K | Zoho, Tally, Groww on head; long tail open | GST billing software |
| WhatsApp link + QR | whatsapp link generator / create / creator 1K-10K each; whatsapp link for website 1K-10K | WhatsApp SaaS: medium | CRM |
| Profit margin calculator | margin calculator 10K-100K; profit calculator 1K-10K (₹143) | calculatorsoup, Razorpay: medium | Business software |

## Rejected

- EMI / SIP / FD / income tax calculators: Groww, banks, SEBI.
- PDF format converters (pdf to word, jpg to pdf: 1M+): iLovePDF, Smallpdf, Adobe.
- Website builders (make a website free 10K-100K, ai website builder 10K-100K ₹268):
  Wix, Canva, Google Sites, Lovable.
- "google my business" 100K-1M: navigational; people want Google's own page.
- Land/area tools (gaj, bigha): portals own the gaj terms; audience buys plots.
- Online ruler (falling), business name generator (Namelix/Looka + AI cost).
- Most "quotation" volume means quotes/sayings, not price quotes.

## Recommended order (updated after Ahrefs)

**Phase 1 (5 builds):**
1. **Business document maker v1**: invoice, GST bill, bill, quotation pages, each with
   a web form + PDF, plus free Excel/Word template downloads
2. **Amount in words** (+ Hindi words + "amount in words formula in Excel" page)
3. **Image resize to KB**: one tool; pages for 20kb, 50kb, 100kb, 200kb, signature
4. **UPI QR generator** (merchant standee, optional amount)
5. **Website cost calculator** (leads)

**Phase 2:** more document pages (salary slip, purchase order, delivery challan, cash
memo, letterhead, payment/rent/money/fee receipts, hotel/taxi/transport bills),
GST calculator (Easy variants), Google review QR poster with the how-to answers,
exam-specific resize pages (SSC, RRB, PAN), passport photo size guide + maker.

**Phase 3:** domain expiry checker (recovery bridge), WhatsApp link.

## How tool pages would be built

- `/tools` hub + one static page per tool or document type.
- Tool above the fold, then a short explainer + FAQ (written to be quoted by AI
  answers), `WebApplication` + `FAQPage` schema, same title/description length rules.
- Runs in the browser; nothing typed or uploaded leaves the device (the page says so).
- One quiet, relevant bridge per business tool; none on the KB-resize tools beyond
  the footer.
- GA4: `tool_use`, `tool_download`, `tool_cta_click`.

## Expectations

Tool pages typically take 2-6 months to rank. Realistic first-year aim: page 1 for
long-tail/Hindi variants and the small-site SERPs (amount in words, KB resize,
document formats, UPI QR). Success = visits, links earned, the lift to service pages,
and leads from the business tools.
