import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  // Deliberately WebP-only (Next.js default), not AVIF: AVIF encoding of
  // photographic content is noticeably slower than WebP, and the hero photo
  // is this site's LCP element — not worth risking a slow first paint for a
  // marginal size win over WebP, which already has universal modern support.
  images: {
    remotePatterns: [
      // Auto-refreshed work-tile screenshots (see
      // app/api/refresh-screenshots + docs/live-screenshot-refresh.md) are
      // served straight from the project's Vercel Blob store instead of
      // /public, so next/image needs this host allow-listed.
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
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
      { source: "/_next/static/media/:path*", headers: noindex },
    ];
  },
  async redirects() {
    return [
      // A stray external link points at /mo (Search Console 404 report).
      { source: "/mo", destination: "/", permanent: true },
    ];
  },
  outputFileTracingIncludes: {
    "/api/refresh-screenshots": ["./node_modules/@sparticuz/chromium/bin/**/*"],
  },
};

export default nextConfig;
