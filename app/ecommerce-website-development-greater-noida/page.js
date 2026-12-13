import { LandingRoute, landingMetadata } from "@/components/ServiceLanding";

// All copy, offers and FAQs for this page live in its entry in
// lib/cityLandings/greater-noida.js; components/ServiceLanding.js renders every landing page.
const SLUG = "ecommerce-website-development-greater-noida";

export const metadata = landingMetadata(SLUG);

export default function Page() {
  return <LandingRoute slug={SLUG} />;
}
