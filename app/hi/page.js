import HindiHome from "@/components/sections/HindiHome";
import JsonLd from "@/components/JsonLd";
import { HI_HOME } from "@/lib/hindi";
import { languageAlternates } from "@/lib/hindiPairs";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/data";
import { BUSINESS_ID, WEBSITE_ID } from "@/lib/schema";

// The Hindi homepage. Paired with "/" through hreflang (lib/hindiPairs.js).
export const metadata = pageMetadata({
  title: HI_HOME.metaTitle,
  description: HI_HOME.metaDescription,
  path: "/hi",
  languages: languageAlternates("/hi"),
  locale: "hi_IN",
});

// A WebPage node in Hindi, tied to the site and business nodes from the
// root layout, so the graph says this is the same business in Hindi.
const pageGraph = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/hi#webpage`,
  url: `${SITE_URL}/hi`,
  name: HI_HOME.metaTitle,
  description: HI_HOME.metaDescription,
  inLanguage: "hi-IN",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": BUSINESS_ID },
};

export default function Page() {
  return (
    <>
      <JsonLd schema={pageGraph} />
      <HindiHome />
    </>
  );
}
