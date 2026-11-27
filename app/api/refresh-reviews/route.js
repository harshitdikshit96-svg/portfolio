import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { GBP_REVIEWS_TAG } from "@/lib/gbpReviews";

// On-demand refresh of the Google reviews snapshot. lib/gbpReviews.js caches
// the Places response for 24h; hitting this (with the same CRON_SECRET
// bearer token as /api/refresh-screenshots) expires that cache so the next
// page render calls Places again. Use it when a new review should show up
// now rather than within the day.
export const dynamic = "force-dynamic";

export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  // Fail closed, same as refresh-screenshots: no secret configured, no refresh.
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // expire: 0 → the next request refetches (blocking) instead of serving the
  // stale snapshot once more; revalidatePath regenerates the static pages
  // that embed the reviews.
  revalidateTag(GBP_REVIEWS_TAG, { expire: 0 });
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
