import Link from "next/link";
import { colors } from "@/lib/colors";
import { POSTS, formatPostDate } from "@/lib/blog";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import ConsultationCta from "@/components/ConsultationCta";

// Every post here is written for someone whose website or app is in trouble
// right now (it's down, slow, invisible on Google, crashing, losing leads),
// not for developers learning a technique. The index says so up front.
export const metadata = pageMetadata({
  title: "Website & App Problems, Solved: Help for Business Owners",
  description:
    "Website down, domain expired, site slow, not showing on Google, app crashing? Plain-language help for business owners, and a developer who fixes it for you.",
  path: "/blog",
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
]);

// ItemList of the posts, so answer engines can read the index as a set of
// distinct problems with a page each.
const postList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: POSTS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${SITE_URL}/blog/${p.slug}`,
    name: p.title,
  })),
};

export default function Page() {
  const [featured, ...rest] = POSTS;

  return (
    <section data-screen-label="Blog" style={{ padding: "80px 0 40px", animation: "fadeUp 0.25s ease both" }}>
      <JsonLd schema={[breadcrumbs, postList]} />
      <div style={{ fontSize: 13, color: colors.accent, marginBottom: 12 }}>{"// when something breaks"}</div>
      <h1 style={{ fontSize: "clamp(32px, 4.4vw, 48px)", margin: "0 0 18px", fontWeight: 700, letterSpacing: "-0.02em", maxWidth: 780, lineHeight: 1.1 }}>
        Website or app in trouble? <span className="accent">Start here.</span>
      </h1>
      <p style={{ fontSize: 17, lineHeight: 1.75, color: colors.textDim, maxWidth: 660, margin: "0 0 44px" }}>
        Your site has vanished, your domain expired, Google can&apos;t find you, or your app keeps falling over.
        Each post explains what&apos;s going on in plain words, what it&apos;s costing you, and how we get you back
        on track. You don&apos;t need to fix anything yourself.
      </p>

      <div className="blog-grid" style={{ marginBottom: 64 }}>
        {[featured, ...rest].map((post, i) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className={`blog-tile${i === 0 ? " blog-tile-featured" : ""}`}>
            {post.tag && <span className="blog-tile-tag">{post.tag}</span>}
            <h2 className="blog-tile-title">{post.title}</h2>
            <p className="blog-tile-desc">{post.description}</p>
            <span className="blog-tile-meta">
              <span>
                <time dateTime={post.dateModified || post.datePublished}>
                  {formatPostDate(post.dateModified || post.datePublished)}
                </time>{" "}
                · {post.readingMinutes} min read
              </span>
              <span className="blog-tile-read" aria-hidden="true">
                Read →
              </span>
            </span>
          </Link>
        ))}
      </div>

      <ConsultationCta />
    </section>
  );
}
