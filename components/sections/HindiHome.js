import Link from "next/link";
import { colors } from "@/lib/colors";
import { LIVE_PROJECTS, TEMPLATE_PROJECTS } from "@/lib/data";
import { HI_HOME } from "@/lib/hindi";
import { CALENDLY_URL, WHATSAPP_URL_HI } from "@/lib/site";
import HindiHeroCarousel from "@/components/HindiHeroCarousel";
import ClientStrip from "@/components/ClientStrip";
import OrbitCarousel from "@/components/OrbitCarousel";
import GbpSection from "@/components/GbpSection";
import MobileLeadBar from "@/components/MobileLeadBar";
import { HindiCta, HindiFaq, HindiPageLinks, HI_BAR_LABELS, hiBody, hiH2, hiKicker } from "@/components/HindiParts";

// Same featured work as the English homepage (Home.js). The cards and case
// studies themselves are in English; the section says so.
const FEATURED_TEMPLATES = ["oms", "handyrecorder"];
const FEATURED_WORK = [...LIVE_PROJECTS, ...TEMPLATE_PROJECTS.filter((p) => FEATURED_TEMPLATES.includes(p.slug))].map((p, i) => ({
  slug: p.slug,
  name: p.name,
  role: p.role,
  status: p.status,
  tint: p.tint,
  image: p.imageLg,
  outcome: p.outcome ?? p.tagline,
  index: String(i + 1).padStart(2, "0"),
}));

// The same commitments as USPS in lib/site.js, in Hindi.
const PROMISES = [
  ["24 घंटे में वेबसाइट", "सामान्य वेबसाइट, आपका कंटेंट मिलने के बाद"],
  ["करीब 3 घंटे में पहला ड्राफ़्ट", "पैसे देने से पहले खुद देखिए"],
  ["मुफ़्त कॉल", "सिर्फ़ बात करने का कोई पैसा नहीं"],
  ["असली ड्राफ़्ट वेबसाइट", "चलता हुआ लिंक, सिर्फ़ स्क्रीनशॉट नहीं"],
];

/**
 * The Hindi homepage (/hi). Owner's brief: the hero must be in Hindi, the
 * rest can be mixed. So the hero, headings, promises, FAQ and contact block
 * are Hindi; the work carousel and Google reviews are the same English
 * components as the English homepage (real case studies and real reviews,
 * which we don't translate). The package builder is left out: it is long,
 * English-only and its job is done here by the call.
 */
export default function HindiHome() {
  return (
    <section data-screen-label="Hindi home" style={{ animation: "fadeUp 0.25s ease both" }}>
      <HindiHeroCarousel />

      <ClientStrip />

      <div style={{ margin: "0 0 80px" }}>
        <span style={hiKicker}>हमें क्यों चुनें</span>
        <h2 style={hiH2}>ऐसे वादे, जो ज़्यादातर वेब डेवलपर नहीं करते</h2>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "24px 0 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 14,
          }}
        >
          {PROMISES.map(([title, detail]) => (
            <li
              key={title}
              style={{ padding: "20px 22px", borderRadius: 10, background: colors.bgCard, border: `1px solid ${colors.border}` }}
            >
              <span style={{ display: "block", fontSize: 17, fontWeight: 700, lineHeight: 1.45 }}>{title}</span>
              <span style={{ display: "block", fontSize: 14.5, lineHeight: 1.7, color: colors.textDimmer, marginTop: 6 }}>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <HindiPageLinks heading="हिंदी में पूरी जानकारी" />

      <div style={{ margin: "0 0 80px" }}>
        <span style={hiKicker}>हमारा काम</span>
        <h2 style={hiH2}>असली काम, सिर्फ़ नमूने नहीं</h2>
        <p style={{ ...hiBody, marginBottom: 36 }}>
          असली बिज़नेस के लिए बनी लाइव वेबसाइट और ऐप, जिन्हें आप खुद खोलकर देख सकते हैं। (हर काम की पूरी कहानी अंग्रेज़ी
          में है।)
        </p>
        <OrbitCarousel items={FEATURED_WORK} label="featured work" />
        <div style={{ marginTop: 24 }}>
          <Link href="/work" className="btn-secondary" style={{ display: "inline-block" }}>
            सारा काम देखें →
          </Link>
        </div>
      </div>

      <div style={{ margin: "0 0 80px" }}>
        <span style={hiKicker}>रिव्यू</span>
        <h2 style={hiH2}>गूगल पर असली ग्राहकों के रिव्यू</h2>
        <p style={{ ...hiBody, marginBottom: 28 }}>चुने हुए कोट नहीं, सीधे गूगल से। (रिव्यू ग्राहकों ने अंग्रेज़ी में लिखे हैं।)</p>
        <GbpSection />
      </div>

      <HindiCta source="hi_home" />

      <HindiFaq items={HI_HOME.faqs} />

      <MobileLeadBar labels={HI_BAR_LABELS} whatsappUrl={WHATSAPP_URL_HI} formHref={CALENDLY_URL} formExternal />
    </section>
  );
}
