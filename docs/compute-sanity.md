# Compute sanity: harshitcreates.in

2026-11-27 · Next 16.2.11 (app router, cacheComponents off) · DB `@neondatabase/serverless`
(HTTP driver) → `ep-holy-sky-azmx4goj-pooler` (pooled), ap-southeast-1 · functions iad1
(Vercel default) → **sin1** · scans: `docs/compute-sanity/before.md`, `after.md`, `probe.md`

## 1. Summary
- **Neon compute:** can sleep between real writes and admin use → unchanged (already optimal)
- **Public pages:** 28 static / 3 ISR / 0 dynamic → 28 / 3 / 0
- **Recurring triggers hitting the server:** one daily cron (`/api/refresh-screenshots`,
  03:00 UTC, no DB) → none. On 2026-11-28 the cron and its headless-Chromium route were
  removed. It spent Fluid Active CPU every day, and its runs had been silently failing since
  16 Aug. Thumbnails are now captured locally with `npm run thumbnails`.
- **Rough effect:**
  - A page view runs no function and no DB query: every public page is a CDN read (probe:
    29/29 `HIT`).
  - Neon wakes only for a form submission or an admin visit. That is roughly 0.6–5 CU-h a
    month at 0.25 CU, against the Free plan's 100 CU-h (figures as of Nov 2026, see
    neon.com/pricing).
  - The only change: functions that query the DB now run in the same region as the DB
    (Singapore) instead of the US.
- **Still needs you:** 0 proposals, 4 dashboard checks (§7)

## 2. Who writes what (data map)
| Data | Public readers | Writers (file:line) | Invalidation | Freshness needed |
|---|---|---|---|---|
| Google reviews (Business Profile API, Places fallback) | `/`, `/contact`, `/work` | external; refreshed by the cache window | 1-day window, tag `gbp-reviews`; on demand via `/api/refresh-reviews` (`revalidateTag` + `revalidatePath("/","layout")`) | daily |
| Work-tile screenshots | `/`, `/work`, `/work/[slug]` | `npm run thumbnails` locally, then deploy | content-hashed static imports | on deploy |
| Contact enquiries | none (admin only) | `app/api/contact/route.js` | none needed | — |
| Package requests | none (admin only) | `app/api/package-requests/route.js` | none needed | — |
| Admin session | none (cookie; `/admin` is dynamic) | `app/admin/actions.js` (login/logout) | none needed | — |
| Landing, blog and case-study copy | all public pages | code (`lib/landings.js`, `lib/blog`, `lib/projects.js`) | redeploy | on deploy |

## 3. Routes
| Route | Before | After | Why it may stay dynamic |
|---|---|---|---|
| `/`, `/contact`, `/work` | ISR 1 d | ISR 1 d | — (reviews + screenshots, daily) |
| all other public pages, `/blog/*` (9), `/work/*` (7), sitemap, robots, `llms.txt`, OG image | static | static | — |
| `/admin` | dynamic | dynamic | per-user, reads leads from DB behind `verifySession()` |
| `/api/contact`, `/api/package-requests` | dynamic | dynamic | form POSTs (write) |
| `/api/refresh-reviews` | dynamic | dynamic | `CRON_SECRET`-protected trigger, no DB |

## 4. Findings
| # | Severity | What | Where | Class | Status |
|---|---|---|---|---|---|
| 1 | medium | Functions in iad1 (default) while Neon is in ap-southeast-1: every admin/form query crossed regions | `vercel.json` | A | fixed (`"regions": ["sin1"]`) |

Checked by hand and clean:
- no DB reads in layouts, header or footer;
- no server-side `searchParams`;
- no browser `/api` calls on page view (fetches only on form submit);
- no first-party page-view logging (GA4 via lazily-loaded GTM);
- proxy matcher limited to `/admin/:path*`, with signed-cookie verification and no I/O;
- admin queries select explicit columns with `LIMIT 500`;
- both cron routes fail closed without `CRON_SECRET`;
- login uses a constant-time compare.

The `navigator.sendBeacon` grep hit is example code inside a blog post, not site behaviour.

---

## 5. Changes made
- `vercel.json`: `"regions": ["sin1"]`, so functions run beside the Neon DB (ap-southeast-1)
  and closer to Indian visitors.
- Verification:
  - Fresh `rm -rf .next && next build` before and after: OK.
  - Scan compare: 1 finding fixed, 0 new; routes unchanged.
  - Probe (`next start`): 29/29 public routes cacheable, all `x-nextjs-cache: HIT`; `/admin`
    redirects to login.
  - Built public HTML grepped for `admin_session`, "Log out" and the owner's email: no hits.
  - Invalidation not re-tested: no class-B changes were made; the reviews refresh route was
    verified earlier on 2026-11-27.
  - `eslint app components lib`: clean. A repo-wide `eslint .` also reports 24 errors from
    build output inside `.claude/worktrees/`; not project code.

## 6. Proposals (behaviour changes, your call)
None.

## 7. Owner checklist (dashboards)
- [ ] Vercel → Project → Settings → Functions → Region: confirm it shows **Singapore (sin1)**
      after the next deploy (the dashboard can override `vercel.json`).
- [ ] Vercel → Settings → Environment Variables: Preview `DATABASE_URL` should point at a Neon
      branch or dev DB, not production. Production already uses the `-pooler` host.
- [ ] Neon → Project → Compute: scale-to-zero on (5 min), autoscaling 0.25 CU minimum.
- [ ] A few days after deploy: Neon → Monitoring shows long idle gaps, and Vercel →
      Observability → Functions shows only `/api/*` and `/admin` as invoked routes.

## 8. Not covered / later
- The Hobby plan is for non-commercial use. A business site with ads and leads belongs on
  Pro, which also adds spend management.
- The Vercel Blob store that held the old screenshots is no longer used. You can delete it in
  Vercel → Storage.
- Re-run this pass after adding anything that reads data on a public page.
