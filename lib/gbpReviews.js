import { unstable_cache } from "next/cache";
import { SOCIAL } from "@/lib/data";

// Cache tag shared by both sources below, so app/api/refresh-reviews can
// force a fresh fetch on demand instead of waiting out the 24h window.
export const GBP_REVIEWS_TAG = "gbp-reviews";

const DAY = 60 * 60 * 24;
// How many written reviews to put on the belt (newest first).
const MAX_REVIEWS = 12;

/**
 * Live rating + reviews for this business, as
 * { rating, userRatingCount, reviews: [{ text, rating, authorName, authorPhoto, relativeTime }] }
 * or null when there's nothing to show — GbpSection then falls back to its
 * plain link-out card. Refreshed at most once every 24h.
 *
 * Two sources, in order:
 * 1. Google Business Profile API — every review, newest first, read as the
 *    profile owner. Used whenever the GBP_* env vars are set (see
 *    docs/gbp-reviews-setup.md). Free, but needs Google's API access
 *    approval plus a one-time OAuth sign-in (scripts/gbp-auth.mjs).
 * 2. Places API (New) — fallback. Only ever returns 5 reviews Google ranks
 *    "most relevant", so a new review can be left out entirely.
 */
export async function getGbpReviews() {
  if (hasBusinessProfileCreds()) {
    try {
      return await getBusinessProfileReviews();
    } catch (err) {
      console.error("[gbpReviews] Business Profile API failed, falling back to Places:", err.message);
    }
  }
  return getPlacesReviews();
}

// ---------------------------------------------------------------------------
// 1. Google Business Profile API
// ---------------------------------------------------------------------------

function hasBusinessProfileCreds() {
  const e = process.env;
  return Boolean(e.GBP_CLIENT_ID && e.GBP_CLIENT_SECRET && e.GBP_REFRESH_TOKEN && e.GBP_ACCOUNT_ID && e.GBP_LOCATION_ID);
}

const STARS = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

// Wrapped in unstable_cache rather than relying on fetch's own cache: the
// reviews request carries a short-lived OAuth access token, which would
// make every fetch-cache key unique. Caching the whole function means the
// token exchange + reviews call happen together, at most once a day. A
// thrown error isn't cached, so a failed call is retried on the next render.
const getBusinessProfileReviews = unstable_cache(
  async () => {
    const accessToken = await getAccessToken();
    const { GBP_ACCOUNT_ID: account, GBP_LOCATION_ID: location } = process.env;
    const url =
      `https://mybusiness.googleapis.com/v4/accounts/${account}/locations/${location}/reviews` +
      `?pageSize=50&orderBy=${encodeURIComponent("updateTime desc")}`;

    const res = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } });
    if (!res.ok) throw new Error(`reviews.list ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const data = await res.json();

    const reviews = (data.reviews ?? [])
      .map((r) => ({
        text: cleanComment(r.comment),
        rating: STARS[r.starRating] ?? null,
        authorName: r.reviewer?.isAnonymous ? "A Google user" : r.reviewer?.displayName || "A Google user",
        authorPhoto: r.reviewer?.profilePhotoUrl ?? null,
        relativeTime: relativeTime(r.createTime),
      }))
      // Same rule as the Places path: a bare star rating with no text still
      // counts toward the average, but isn't shown as a card.
      .filter((r) => r.text)
      .slice(0, MAX_REVIEWS);

    if (data.averageRating == null && !reviews.length) return null;
    return {
      rating: data.averageRating ?? null,
      userRatingCount: data.totalReviewCount ?? null,
      reviews,
    };
  },
  ["gbp-business-profile-reviews"],
  { revalidate: DAY, tags: [GBP_REVIEWS_TAG] },
);

async function getAccessToken() {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GBP_CLIENT_ID,
      client_secret: process.env.GBP_CLIENT_SECRET,
      refresh_token: process.env.GBP_REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  if (!res.ok) throw new Error(`token refresh ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return (await res.json()).access_token;
}

// GBP returns machine-translated reviews as "<original>\n\n(Translated by
// Google) <translation>" or "(Translated by Google) <translation>\n\n(Original)\n<original>".
// Show only what the reviewer actually wrote.
function cleanComment(comment = "") {
  const original = comment.split("(Original)\n")[1];
  if (original) return original.trim();
  return comment.split("\n\n(Translated by Google)")[0].trim();
}

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
function relativeTime(iso) {
  if (!iso) return "";
  const days = Math.round((Date.parse(iso) - Date.now()) / 86_400_000);
  if (days > -1) return "today";
  if (days > -7) return rtf.format(days, "day");
  if (days > -30) return rtf.format(Math.round(days / 7), "week");
  if (days > -365) return rtf.format(Math.round(days / 30), "month");
  return rtf.format(Math.round(days / 365), "year");
}

// ---------------------------------------------------------------------------
// 2. Places API (New) — fallback
// ---------------------------------------------------------------------------

const FIELD_MASK = "rating,userRatingCount,reviews.text,reviews.rating,reviews.authorAttribution,reviews.relativePublishTimeDescription";

async function getPlacesReviews() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = SOCIAL.gbpPlaceId;
  if (!apiKey || !placeId) return null;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}?languageCode=en`, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": FIELD_MASK,
      },
      // A snapshot reused for up to 24h, not a live query per page load.
      // Google's Places ToS caps caching at 30 days.
      next: { revalidate: DAY, tags: [GBP_REVIEWS_TAG] },
    });

    if (!res.ok) return null;

    const data = await res.json();
    // Google's `reviews` array only includes reviews that have written
    // text; a bare star rating counts toward `rating`/`userRatingCount`
    // but never appears here.
    const reviews = Array.isArray(data.reviews) ? data.reviews : [];
    if (data.rating == null && data.userRatingCount == null) return null;

    return {
      rating: data.rating ?? null,
      userRatingCount: data.userRatingCount ?? null,
      reviews: reviews.map((r) => ({
        text: r.text?.text ?? "",
        rating: r.rating ?? null,
        authorName: r.authorAttribution?.displayName ?? "A Google user",
        authorPhoto: r.authorAttribution?.photoUri ?? null,
        relativeTime: r.relativePublishTimeDescription ?? "",
      })),
    };
  } catch {
    return null;
  }
}
