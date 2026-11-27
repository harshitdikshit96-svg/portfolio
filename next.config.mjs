import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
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
