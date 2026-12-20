import { SITE_URL, ROLE_TAGLINE } from "@/lib/data";

// Shared brand suffix — matches the `title.template` in app/layout.js
// ("%s — harshitcreates"). That template only affects the <title> tag, not
// og:title, so pages that want the two to read the same need to apply it
// themselves when building their `openGraph.title`.
const BRAND_SUFFIX = " — harshitcreates";

// Google truncates a title tag at roughly 580px on desktop and a description at
// roughly 155-160 characters; the project's own rule (set in the 2026-11-30
// pass) is titles <= 60 and descriptions 110-160. Both limits are enforced here
// rather than page by page, because the pages that broke them were simply the
// ones added after that pass — a per-page fix would drift again the next time a
// landing page is written.
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

/**
 * Keeps a description inside the length Google actually displays. Descriptions
 * that already fit are returned untouched, so this never rewrites good copy.
 *
 * When one has to be cut, it prefers the last completed sentence so it reads as
 * a finished thought — but only if that sentence end sits right up against the
 * limit. Otherwise it cuts at a word boundary with an ellipsis: cutting at an
 * early sentence end throws away far more of the copy than the limit requires,
 * and these descriptions are written to earn a click (the proof line, the
 * offer), so losing a whole trailing sentence costs more than a trailing "…".
 */
function fitDescription(text, max = DESCRIPTION_MAX) {
  const s = String(text || "").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const sentence = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("। "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  if (sentence > max * 0.8) return cut.slice(0, sentence + 1).trim();
  const word = cut.lastIndexOf(" ");
  return `${(word > 0 ? cut.slice(0, word) : cut).replace(/[,:;–—-]+$/, "")}…`;
}

// Next.js metadata merging is shallow *per top-level key*: a route segment
// that sets its own `openGraph` or `twitter` object replaces the parent's
// whole object, not just the fields it specifies (confirmed against
// node_modules/next/dist/docs/.../generate-metadata.md's "Overwriting
// fields" example, and verified live — curling /about and /work/airimation
// showed zero og:image/twitter:image tags before this fix, vs. the
// homepage which inherits app/layout.js's openGraph untouched and renders
// the image fine). Every page below calls pageMetadata(), which sets its
// own `openGraph`, so every one of them was silently dropping the shared
// image that app/opengraph-image.js generates. Pulling the image out into
// its own object and re-spreading it into every call is the fix the Next
// docs themselves recommend for this exact gotcha.
const sharedOgImage = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: `Harshit Dixit — ${ROLE_TAGLINE}`,
};

/**
 * Builds the full per-page metadata object (title, description, canonical,
 * Open Graph, Twitter Card) so every leaf route gets a self-referencing
 * og:url and its own share-card image/title instead of silently inheriting
 * (or blanking out) the homepage's. `path` is the route's path (e.g.
 * "/services"), `title`/`description` are the raw (un-templated) strings.
 */
// `languages` is the hreflang map (lib/hindiPairs.js languageAlternates) for
// a page with a Hindi/English twin; `locale` is the Open Graph locale.
export function pageMetadata({ title, description, path, type = "website", image, languages, locale }) {
  const url = `${SITE_URL}${path}`;
  const withSuffix = `${title}${BRAND_SUFFIX}`;
  // A title that only exceeds the limit because of the brand suffix drops the
  // suffix instead of being truncated mid-phrase: the keywords are the part
  // that has to survive, and the brand still shows on every shorter title.
  // `absolute` is how a page opts out of the layout's "%s — harshitcreates"
  // template.
  const useSuffix = withSuffix.length <= TITLE_MAX;
  const fullTitle = useSuffix ? withSuffix : title;
  const desc = fitDescription(description);
  return {
    title: useSuffix ? title : { absolute: title },
    description: desc,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: {
      title: fullTitle,
      ...(locale ? { locale } : {}),
      description: desc,
      type,
      url,
      // A page-specific image (a case study's own screenshot) when there is
      // one; the shared generated card otherwise.
      images: [image ? { url: image.startsWith("http") ? image : `${SITE_URL}${image}`, alt: title } : sharedOgImage],
    },
    // `card` has to be repeated here (not just title/description) because
    // setting `twitter` at all replaces app/layout.js's whole twitter
    // object — omitting it would silently drop back to Twitter's default
    // card type instead of the large-image card the rest of the site uses.
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
    },
  };
}

/**
 * BreadcrumbList JSON-LD for any route below the top level. `items` is an
 * ordered array of `{ name, path }`, starting with Home. Render the result
 * via a `<script type="application/ld+json">` tag, same pattern as
 * FaqSection.js's FAQPage block.
 */
export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
