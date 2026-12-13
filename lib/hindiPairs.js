// English page <-> its Hindi version. Kept apart from lib/hindi.js (the
// Hindi copy) because the Nav's language link imports it on the client, and
// the copy doesn't need to ship to the browser.
//
// Used for the hreflang tags on both sides (Google wants each version to
// point at the other), the sitemap alternates, and the Nav's
// "हिंदी" / "English" link. A Hindi page with no English twin (the guide)
// is simply not in here. See docs/seo-city-expansion-plan.md, "Hindi pilot".
export const HI_PAIRS = {
  "/": "/hi",
  "/website-design-lucknow": "/hi/website-banwana-lucknow",
  "/website-recovery-services": "/hi/website-band-ya-hack",
  "/get-business-online-lucknow": "/hi/google-par-business",
};

const EN_BY_HI = Object.fromEntries(Object.entries(HI_PAIRS).map(([en, hi]) => [hi, en]));

export const isHindiPath = (path) => path === "/hi" || path?.startsWith("/hi/");

// The page to send someone to when they switch language from `path`.
export function otherLanguagePath(path) {
  if (isHindiPath(path)) return EN_BY_HI[path] ?? "/";
  return HI_PAIRS[path] ?? "/hi";
}

// `alternates.languages` for a page's metadata, or undefined when the page
// has no twin. x-default is the English page: the version for anyone whose
// language isn't listed.
export function languageAlternates(path) {
  const en = isHindiPath(path) ? EN_BY_HI[path] : HI_PAIRS[path] ? path : null;
  if (!en) return undefined;
  return { "en-IN": en, "hi-IN": HI_PAIRS[en], "x-default": en };
}
