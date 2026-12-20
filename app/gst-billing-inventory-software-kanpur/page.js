import { LandingRoute, landingMetadata } from "@/components/ServiceLanding";

// All copy, offers and FAQs for this page live in its entry in
// lib/cityLandings/*.js; components/ServiceLanding.js renders every landing page.
const SLUG = "gst-billing-inventory-software-kanpur";

export const metadata = landingMetadata(SLUG);

export default function Page() {
  return <LandingRoute slug={SLUG} />;
}
