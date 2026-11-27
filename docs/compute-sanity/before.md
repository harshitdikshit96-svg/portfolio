# final-sanity scan: harshit-portfolio
Next 16.2.11 (app router) · DB: @neondatabase/serverless · regions: default
- DB host (.env DATABASE_URL): ep-holy-sky-azmx4goj-pooler.c-3.ap-southeast-1.aws.neon.tech (pooled) · ap-southeast-1

**Neon compute:** can sleep between real writes and admin use

## Routes (build 2026-11-27T18:20:56.856Z)
Public pages: 28 static, 3 ISR, 0 dynamic. Middleware matchers: /admin/:path*
| Route | Class | Revalidate | DB | Scope |
|---|---|---|---|---|
| / | isr | 86400s | no | public |
| /about | static | – | no | public |
| /admin | dynamic | – | yes | private |
| /admin/login | static | – | no | private |
| /api/contact | dynamic | – | yes | api |
| /api/package-requests | dynamic | – | yes | api |
| /api/refresh-reviews | dynamic | – | no | api |
| /api/refresh-screenshots | dynamic | – | no | api |
| /blog | static | – | no | public |
| /blog/[slug] | static-params (9) | – | no | public |
| /contact | isr | 86400s | no | public |
| /crm-software-development-lucknow | static | – | no | public |
| /digital-marketing-lucknow | static | – | no | public |
| /ecommerce-website-development-lucknow | static | – | no | public |
| /erp-software-development-lucknow | static | – | no | public |
| /fractional-cto-india | static | – | no | public |
| /free-website-audit-lucknow | static | – | no | public |
| /get-business-online-lucknow | static | – | no | public |
| /hire-full-stack-developer-india | static | – | no | public |
| /icon.svg | static | – | ? | public |
| /llms.txt | static | – | no | public |
| /mvp-development-startups-india | static | – | no | public |
| /nextjs-development-company-india | static | – | no | public |
| /opengraph-image | static | – | no | public |
| /packages | static | – | no | public |
| /privacy | static | – | no | public |
| /robots.txt | static | – | no | public |
| /seo-services-lucknow | static | – | no | public |
| /services | static | – | no | public |
| /sitemap.xml | static | – | no | public |
| /software-development-lucknow | static | – | no | public |
| /technical-seo-consultant-india | static | – | no | public |
| /website-design-lucknow | static | – | no | public |
| /website-recovery-services | static | – | no | public |
| /website-redesign-lucknow | static | – | no | public |
| /work | isr | 86400s | no | public |
| /work/[slug] | static-params (7) | – | no | public |

## Recurring triggers
| Trigger | Every | Where | Touches DB |
|---|---|---|---|
| vercel schedule `0 3 * * *` | 1440 min | vercel.json → /api/refresh-screenshots | false |

## Findings (1)
- **medium** `region-mismatch` vercel.json: DB is in ap-southeast-1; functions run in iad1 (Vercel default, unless set in the dashboard). Every query crosses regions, so functions stay alive longer (billed memory time) and pages are slower. Set the function region to sin1 (vercel.json "regions" or Project → Settings → Functions).

## Write paths with no cache invalidation (3)
Fine if what they write is never shown on a cached page (leads, logs). If a cached public page shows it, add revalidateTag/revalidatePath here when you make that page static.
- app/admin/actions.js (writes via lib/session.js)
- app/api/contact/route.js (writes via lib/db.js)
- app/api/package-requests/route.js (writes via lib/db.js)
