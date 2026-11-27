# Live Google reviews on the site (Places API)

Pulls your Google Business Profile's real rating + review text directly onto
the site — `components/GbpSection.js` (shown on the homepage, `/contact`, and
the new Reviews section on `/work`) — instead of only linking out to it.
Nothing is fabricated: this fetches whatever Google actually returns for
your listing.

## What's already built

- `lib/gbpReviews.js` — `getGbpReviews()`, calling the Places API (New)
  Place Details endpoint server-side with `GOOGLE_PLACES_API_KEY` and
  `SOCIAL.gbpPlaceId` (`lib/data.js`). Reads the env var lazily and returns
  `null` on any failure — a missing key, missing Place ID, or a failed
  request all just fall back to `GbpSection`'s existing plain link-out card,
  nothing crashes.
- `components/GbpSection.js` — now an async Server Component. Renders the
  live star rating, review count, and each review's author/rating/text/date
  when `getGbpReviews()` returns data; otherwise unchanged from before.

**Nothing above is live until the two steps below are done** — until then
`GOOGLE_PLACES_API_KEY` and `gbpPlaceId` are both unset, so every page keeps
showing the plain "Find us on Google" card exactly as it did already.

## One-time setup needed (I don't have access to do this part)

### 1. Get a Places API key

1. [Google Cloud Console](https://console.cloud.google.com) → create or
   pick a project.
2. **APIs & Services → Library** → enable **Places API (New)**.
3. **Billing** must be enabled on the project for the Places API to work at
   all — Google gives a recurring free monthly credit, but the card-on-file
   step itself isn't optional. This is something you do yourself; I don't
   handle billing/payment setup.
4. **APIs & Services → Credentials → Create credentials → API key.** Then
   click into the key and restrict it:
   - **API restrictions** → restrict to **Places API (New)** only.
   - Leave it unrestricted on *application* (HTTP referrer / IP) — this key
     is only ever called server-side from this app, never sent to the
     browser, so referrer restrictions don't apply and would just break it.

### 2. Set the env var, and find your Place ID

Add to the project's env vars (same place as `DATABASE_URL` /
`ADMIN_PASSWORD` — see `docs/admin-panel-setup.md`; for local dev, your
`.env`):

- `GOOGLE_PLACES_API_KEY` — the key from step 1.

Once that's set, tell me and I'll look up your Place ID via the same API
(a Text Search for "Harshit Creates" + Lucknow) and drop it into
`SOCIAL.gbpPlaceId` in `lib/data.js` myself — it isn't secret, so it lives
in code, not an env var. If you'd rather find it yourself first: Google's
[Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id#find-id)
does the same lookup in a browser using your own key.

### 3. Deploy

Same as any other env var change — add it in all environments you want
this live in (Production, and Preview/Development if you want it in
`npm run dev` too), then redeploy.

## Business Profile API (all reviews, newest first)

The Places API only ever returns 5 reviews Google ranks "most relevant", so
a new review can be missing from the site entirely. The Google Business
Profile API returns every review, read as the profile owner, with no usage
charges. `lib/gbpReviews.js` uses it whenever all five `GBP_*` env vars
below are set, and falls back to Places otherwise (or if the call fails).

1. **Request API access.** Google approves this per Cloud project: submit
   the Business Profile API access request form (linked from
   developers.google.com/my-business → "Request access"), using the
   project number of the project holding the Places key. Until approved,
   the API quota is 0 and every call fails.
2. **Enable the APIs** in that project (APIs & Services → Library):
   *Google My Business API*, *My Business Account Management API*,
   *My Business Business Information API*.
3. **OAuth consent screen**: External, add yourself as a test user, then
   **Publish app** to "In production". In "Testing" status, refresh
   tokens expire after 7 days and the reviews would silently fall back
   to Places.
4. **Credentials → Create OAuth client ID → Desktop app.** Put its ID and
   secret in `.env` as `GBP_CLIENT_ID` / `GBP_CLIENT_SECRET`.
5. Run `node --env-file=.env scripts/gbp-auth.mjs`, sign in as the
   account that owns the Business Profile, and copy the printed
   `GBP_REFRESH_TOKEN`, `GBP_ACCOUNT_ID`, `GBP_LOCATION_ID` into `.env`.
6. Add all five `GBP_*` vars in Vercel and redeploy (or hit
   `/api/refresh-reviews` with the `CRON_SECRET` bearer token).

## Notes / things to watch

- The Places fallback returns **at most 5 reviews**, picked by Google
  ("most relevant"). The Business Profile path shows up to 12 written
  reviews, newest first. Either way the cards are shuffled per visitor
  (`components/ShuffledReviewTrack.js`).
- This is a snapshot, not a live query on every visit — the response is
  cached for 24 hours (tag `gbp-reviews`, in `lib/gbpReviews.js`)
  rather than refetched on every page load. A brand-new review can take up
  to a day to show up on the site — or force it with
  `curl -H "Authorization: Bearer $CRON_SECRET" https://<domain>/api/refresh-reviews`.
- If the key or Place ID is ever wrong, revoked, or the API call fails for
  any reason, `getGbpReviews()` just returns `null` and the page falls back
  to the plain link-out card silently — no broken UI, no error shown to
  visitors.
