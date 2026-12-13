import { Noto_Sans_Devanagari } from "next/font/google";

// Instrument Sans and Figtree have no Devanagari letters, so the Hindi pages
// load Noto Sans Devanagari as well. The `.hi-page` rules in globals.css put
// it after the site fonts in each stack: Latin text (brand names, "Google",
// "WhatsApp") keeps the site's own faces and Hindi falls through to Noto.
// Loaded here, not in the root layout, so English pages never download it.
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-hindi",
  display: "swap",
});

// <html lang="en"> comes from the root layout, which can't know the path
// without making every page dynamic. This script switches it to "hi" before
// first paint on a direct visit to a Hindi page; SiteChrome keeps it right
// on client-side navigation. The wrapper's own lang="hi" covers the content
// either way.
const setLang = `document.documentElement.lang="hi"`;

export default function HindiLayout({ children }) {
  return (
    <div lang="hi" className={`${devanagari.variable} hi-page`}>
      <script dangerouslySetInnerHTML={{ __html: setLang }} />
      {children}
    </div>
  );
}
