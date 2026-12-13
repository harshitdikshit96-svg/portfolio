import Link from "next/link";
import { PACKAGE_TIERS } from "@/lib/packages";
import { WHATSAPP_URL_HI } from "@/lib/site";
import HeroSlider from "@/components/HeroSlider";
import LeadActions from "@/components/LeadActions";
import { ShieldCheckIcon, WebsiteGraphic, RecoveryGraphic, AppGraphic, SoftwareGraphic } from "@/components/HeroGraphics";

const price = (tier) => `₹${PACKAGE_TIERS[tier].basePriceFrom.toLocaleString("en-IN")}`;

const LABELS = {
  slide: "{total} में से {n}",
  slides: "मुख्य स्लाइड",
  show: "स्लाइड {n} दिखाएं",
  prev: "पिछली स्लाइड",
  next: "अगली स्लाइड",
};

// Call and WhatsApp lead the row here (the English hero leads with the
// booking link): the visitors these pages are for would rather phone than
// pick a calendar slot. Both buttons fire generate_lead (LeadActions) and,
// through HeroSlider, hero_cta_click with cta "call" / "whatsapp".
function Ctas() {
  return (
    <div className="hero-cta-row">
      <LeadActions source="hi_home_hero" labels={{ call: "अभी कॉल करें", whatsapp: "WhatsApp पर बात करें" }} whatsappUrl={WHATSAPP_URL_HI} />
    </div>
  );
}

// "Read more" under each slide. App and software have no Hindi page yet, so
// those point at the English case studies and say so.
function MoreLink({ href, children }) {
  return (
    <Link className="hi-hero-more" href={href} data-hero-cta="secondary">
      {children} →
    </Link>
  );
}

/**
 * The Hindi homepage hero (/hi). Same four topics, graphics and slider as
 * the English hero (HeroCarousel), with the copy in Hindi. Slide ids carry
 * an `hi_` prefix so GA4 can tell the two heroes apart in the same Hero
 * Slide / Hero Variant reports (docs/analytics-setup.md). The order is
 * stored under its own key, so the Hindi page gets its own random draw.
 *
 * The page's one <h1> is the eyebrow on the website slide, as in English.
 * Facts are the same as the English hero: nothing here that isn't there.
 */
export default function HindiHeroCarousel() {
  const slides = [
    {
      id: "hi_website",
      content: (
        <>
          <div className="hero-anim">
            <h1 className="hero-eyebrow">छोटे बिज़नेस के लिए वेबसाइट और सॉफ़्टवेयर डेवलपर</h1>
            <p className="hero-heading">ग्राहक आपको गूगल पर ढूंढ रहे हैं। आपकी वेबसाइट वहां दिख नहीं रही।</p>
            <p className="hero-lede">
              हम तेज़ चलने वाली वेबसाइट बनाते हैं, जिससे ग्राहक सीधे कॉल या बुकिंग कर सकें, और साथ में लोकल SEO
              करते हैं ताकि आप गूगल पर दिखें। 30 मिनट की एक कॉल, करीब 3 घंटे में मुफ़्त ड्राफ़्ट, और आपका कंटेंट
              मिलने के 24 घंटे में वेबसाइट लाइव। ड्राफ़्ट देखने से पहले एक रुपया नहीं।
            </p>
            <Ctas />
            <div className="hero-chips">
              <span className="tag tag-outline">करीब 3 घंटे में मुफ़्त ड्राफ़्ट</span>
              <span className="tag tag-outline">24 घंटे में लाइव</span>
              <span className="tag tag-outline">लोकल SEO शामिल</span>
              <span className="tag tag-outline">स्टैटिक साइट {price(0)} से*</span>
            </div>
            <p className="hero-price-note">
              * अंदाज़न कीमत। असली कीमत आपके काम पर निर्भर है, और काम शुरू होने से पहले मुफ़्त कॉल पर साथ बैठकर तय
              होती है।
            </p>
            <MoreLink href="/hi/website-banwana-lucknow">वेबसाइट बनवाने की पूरी जानकारी</MoreLink>
          </div>
          <WebsiteGraphic lang="hi" />
        </>
      ),
    },
    {
      id: "hi_recovery",
      content: (
        <>
          <div className="hero-anim">
            <p className="hero-eyebrow">बंद या खोई हुई वेबसाइट और डोमेन वापस पाएं</p>
            <p className="hero-heading">वेबसाइट बंद हो गई या डोमेन चला गया? हम वापस लाएंगे।</p>
            <p className="hero-lede">
              डोमेन रिन्यू नहीं हुआ, होस्टिंग खत्म हो गई, साइट हैक हो गई, या पुराना डेवलपर सारे लॉगिन लेकर गायब हो
              गया। ज़्यादातर मामलों में कंटेंट फिर भी वापस मिल जाता है, और वेबसाइट आपके अपने नाम के डोमेन पर दोबारा
              खड़ी हो जाती है। मशरूम सोसाइटी ऑफ़ इंडिया का डोमेन एक्सपायर होने पर हमने उनकी वेबसाइट 5 दिन में वापस
              ऑनलाइन कर दी।
            </p>
            <Ctas />
            <div className="hero-chips">
              <span className="tag tag-outline">एक्सपायर डोमेन</span>
              <span className="tag tag-outline">हैक हुई वेबसाइट</span>
              <span className="tag tag-outline">डेवलपर लॉगिन लेकर गायब</span>
              <span className="tag tag-outline">कोई बैकअप नहीं</span>
            </div>
            <p className="hero-reassure">
              <ShieldCheckIcon />
              मुफ़्त कॉल पर साफ़ बता देंगे कि आपकी साइट वापस आ सकती है या नहीं।
            </p>
            <MoreLink href="/hi/website-band-ya-hack">रिकवरी कैसे होती है</MoreLink>
          </div>
          <RecoveryGraphic lang="hi" />
        </>
      ),
    },
    {
      id: "hi_app",
      content: (
        <>
          <div className="hero-anim">
            <p className="hero-eyebrow">मोबाइल ऐप डेवलपमेंट</p>
            <p className="hero-heading">आपके ग्राहक दिन भर फ़ोन पर रहते हैं। आपका बिज़नेस भी वहीं होना चाहिए।</p>
            <p className="hero-lede">
              हम बिज़नेस के लिए Android और iPhone ऐप बनाते हैं: बुकिंग, ऑर्डर, लॉयल्टी, और फ़ील्ड में काम करने वाली
              आपकी टीम के लिए ऐप। काम पूरा होने से पहले ही आप अपने फ़ोन पर चलता हुआ ऐप आज़माते हैं और बदलाव करवा
              सकते हैं। हमारे अपने ऐप भी लाइव हैं: Play Store पर Qareeb और iPhone पर HandyRecorder।
            </p>
            <Ctas />
            <div className="hero-chips">
              <span className="tag tag-outline">Android और iPhone</span>
              <span className="tag tag-outline">अपने फ़ोन पर टेस्ट करें</span>
              <span className="tag tag-outline">बुकिंग और ऑर्डर</span>
              <span className="tag tag-outline">पहले से तय कीमत</span>
            </div>
            <p className="hero-reassure">
              <ShieldCheckIcon />
              काम शुरू होने से पहले मुफ़्त कॉल पर एक तय कोटेशन।
            </p>
            <MoreLink href="/work/qareeb">Qareeb ऐप देखें (अंग्रेज़ी में)</MoreLink>
          </div>
          <AppGraphic lang="hi" />
        </>
      ),
    },
    {
      id: "hi_software",
      content: (
        <>
          <div className="hero-anim">
            <p className="hero-eyebrow">कस्टम सॉफ़्टवेयर, CRM और ERP</p>
            <p className="hero-heading">लीड WhatsApp में, ऑर्डर Excel में? सब एक जगह लाइए।</p>
            <p className="hero-lede">
              हम सॉफ़्टवेयर आपके बिज़नेस के काम करने के तरीके के हिसाब से बनाते हैं: CRM ताकि हर लीड का फ़ॉलो-अप हो,
              ERP ताकि ऑर्डर, स्टॉक और स्टाफ़ का हिसाब रहे, साथ में बिलिंग और रोज़ देखी जाने वाली रिपोर्ट। शिवांजी
              ग्रुप आज अपने वर्क ऑर्डर, कर्मचारी और मज़दूरी का पूरा हिसाब एक डैशबोर्ड से चलाता है, जो हमने उनके लिए
              बनाया।
            </p>
            <Ctas />
            <div className="hero-chips">
              <span className="tag tag-outline">कस्टम CRM</span>
              <span className="tag tag-outline">ERP और इन्वेंटरी</span>
              <span className="tag tag-outline">बिलिंग और इनवॉइस</span>
              <span className="tag tag-outline">फ़ोन और लैपटॉप दोनों पर</span>
            </div>
            <p className="hero-reassure">
              <ShieldCheckIcon />
              आपके काम के तरीके पर बना, किसी तैयार टेम्पलेट पर नहीं।
            </p>
            <MoreLink href="/work/shivanji-group">शिवांजी ग्रुप की कहानी (अंग्रेज़ी में)</MoreLink>
          </div>
          <SoftwareGraphic lang="hi" />
        </>
      ),
    },
  ];
  return <HeroSlider slides={slides} labels={LABELS} storageKey="hc_hero_order_hi" />;
}

