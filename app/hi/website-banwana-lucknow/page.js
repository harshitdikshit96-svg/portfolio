import { HindiPageRoute, hindiPageMetadata } from "@/components/HindiPage";

// Copy lives in lib/hindi.js; components/HindiPage.js renders every Hindi page.
const SLUG = "website-banwana-lucknow";

export const metadata = hindiPageMetadata(SLUG);

export default function Page() {
  return <HindiPageRoute slug={SLUG} />;
}
