// Lead attribution: where a visitor came from, kept with their enquiry.
//
// Why: the owner reports most leads now come from ChatGPT, Claude and other
// AI assistants, but GA4 can't confirm it. Claude's apps send no referrer,
// so those visits count as "direct", and most leads arrive by WhatsApp or
// phone, where GA4 can't see them at all (docs/aeo-geo-roadmap.md, Step 0).
// So each contact-form lead now carries two things:
//   1. what the visitor says ("How did you find us?", optional), and
//   2. what the browser says: the external referrer and the first page of
//      the visit, with utm_source (ChatGPT adds utm_source=chatgpt.com to
//      the links it shows).
// Client-safe module: imported by SiteChrome and ContactForm, and by the
// API route to validate the answer.

// Values are stored as-is in contact_requests.found_via. Add new options at
// the end; renaming one splits its history in /admin.
export const FOUND_VIA_OPTIONS = [
  "ChatGPT",
  "Claude",
  "Gemini",
  "Perplexity",
  "Another AI assistant",
  "Google search",
  "Google Maps",
  "Instagram or Facebook",
  "LinkedIn",
  "Someone recommended you",
  "Other",
];

const KEY = "hc_first_touch";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000; // first touch counts for 30 days
const KEEP_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "googsrc"];

// Only the parameters that say where a visit came from. Everything else in
// the URL is dropped, so nothing personal ends up on a lead.
function landingFrom(loc) {
  const params = new URLSearchParams(loc.search);
  const kept = new URLSearchParams();
  for (const k of KEEP_PARAMS) if (params.get(k)) kept.set(k, params.get(k).slice(0, 60));
  if (params.has("gclid") || params.has("gbraid") || params.has("wbraid")) kept.set("ad_click", "1");
  const q = kept.toString();
  return `${loc.pathname}${q ? `?${q}` : ""}`.slice(0, 200);
}

// The referrer's origin and path only (no query string), and only when it
// is another site: moving between our own pages isn't a source.
function externalReferrer(doc, loc) {
  if (!doc.referrer) return null;
  try {
    const ref = new URL(doc.referrer);
    if (ref.hostname === loc.hostname) return null;
    return `${ref.origin}${ref.pathname === "/" ? "" : ref.pathname}`.slice(0, 200);
  } catch {
    return null;
  }
}

// Called once per page load from SiteChrome. Keeps the FIRST external
// touch (an AI answer that sent someone here a week ago still gets the
// credit when they come back by typing the address).
export function captureFirstTouch() {
  if (typeof window === "undefined") return;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && Date.now() - saved.at < MAX_AGE_MS) return;
    localStorage.setItem(
      KEY,
      JSON.stringify({ at: Date.now(), referrer: externalReferrer(document, location), landing: landingFrom(location) })
    );
  } catch {
    // Private mode or storage blocked: the lead still goes through, just
    // without the browser's half of the attribution.
  }
}

export function readFirstTouch() {
  if (typeof window === "undefined") return {};
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!saved) return {};
    return { referrer: saved.referrer || null, landing: saved.landing || null };
  } catch {
    return {};
  }
}

// Server side: accept only a short plain string, never trust the client.
export function cleanAttribution(value) {
  if (typeof value !== "string") return null;
  const v = value.replace(/[\u0000-\u001f]/g, "").trim();
  return v ? v.slice(0, 200) : null;
}

export function cleanFoundVia(value) {
  return FOUND_VIA_OPTIONS.includes(value) ? value : null;
}
