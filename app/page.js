import Home from "@/components/sections/Home";
import { languageAlternates } from "@/lib/hindiPairs";

// Title, description and Open Graph come from app/layout.js. Only the
// alternates are set here: the hreflang link to the Hindi homepage (/hi)
// belongs to this page, not to every page that inherits the layout.
export const metadata = {
  alternates: { canonical: "/", languages: languageAlternates("/") },
};

export default function Page() {
  return <Home />;
}
