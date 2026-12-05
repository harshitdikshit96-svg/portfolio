import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Vercel Hobby allows 5,000 image transformations a month; every distinct
  // (image, width, format) is one. One format and a month-long cache. Widths
  // stay at the defaults: Vercel rejects (400) a /_next/image width that is no
  // longer allowed, which would break image URLs Google has already indexed.
  images: {
    formats: ["image/webp"],
    qualities: [75],
    minimumCacheTTL: 2678400, // 31 days
  },
  turbopack: {
    root: __dirname,
  },
  // Search Console lists the share-card image, web manifest and font files
  // under "Crawled – currently not indexed": Google finds them through
  // <link>/<meta> tags and tries them as pages. They should never be search
  // results, so say so explicitly. Rendering is unaffected — noindex
  // doesn't stop Google fetching fonts/images to render the pages.
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];
    return [
      { source: "/opengraph-image", headers: noindex },
      { source: "/site.webmanifest", headers: noindex },
      { source: "/_next/static/media/:file(.*\\.woff2)", headers: noindex },
    ];
  },
  async redirects() {
    return [
      // A stray external link points at /mo (Search Console 404 report).
      { source: "/mo", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
