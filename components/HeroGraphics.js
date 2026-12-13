// The four mock graphics on the right of the homepage hero slides, shared
// by the English hero (HeroCarousel) and the Hindi one (HindiHeroCarousel)
// so the two never drift apart visually. Each takes `lang` ("en" | "hi")
// and only swaps the words printed on the mock cards. All are decorative
// (aria-hidden); the brands in them are illustrations.

// Also used by the hero copy (CTA arrow, reassurance line).
export const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
export const ShieldCheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
const StarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3-6.2 3.3L7 14.2l-5-4.9 6.9-1z" />
  </svg>
);
const MapPinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const CalendarCheckIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18m-9 5 2 2 3-3" />
  </svg>
);
const CheckIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="m5 12 5 5L20 7" />
  </svg>
);
const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#44D4E2" strokeWidth="2">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
const BrokenLinkIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 17H7A5 5 0 0 1 7 7h2" />
    <path d="M15 7h2a5 5 0 0 1 4 8" />
    <path d="M8 12h3" />
    <path d="m2 2 20 20" />
  </svg>
);
const BellIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#44D4E2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);
const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="2" width="12" height="20" rx="2.5" />
    <path d="M11 18h2" />
  </svg>
);

const TEXT = {
  en: {
    website: {
      kicker: "Google · near me",
      open: "Open now · 0.8 km away",
      book: "Book appointment",
      tiles: ["Implants", "Whitening", "Braces"],
      pillLabel: "Draft ready",
      pillValue: "2h 47m",
    },
    recovery: {
      title: "This site can't be reached",
      text: "yourbusiness.in's server address could not be found.",
      kicker: "Recovery",
      steps: ["Domain back in your name", "Pages rebuilt from the archive", "Same page addresses for Google"],
      pillLabel: "Back online",
      pillValue: "in 5 days",
    },
    app: {
      today: "Today",
      nextSlot: "Next slot",
      time: "4:30 pm",
      rows: [
        ["10:00", "Haircut", "Done"],
        ["12:30", "Facial", "Done"],
        ["4:30", "Hair colour", "Next"],
      ],
      book: "Book a slot",
      kicker: "One app, both phones",
      pill: "New booking · 4:30 pm",
    },
    software: {
      leads: "Leads",
      cols: [
        ["New", ["Gupta Interiors", "City Dental"]],
        ["Quoted", ["Sharma Traders", "Verma Sweets"]],
        ["Won", ["Oak Furniture"]],
      ],
      kicker: "Follow-up due",
      task: "Call Gupta Interiors",
      when: "About the quote · today, 11:00",
      pillLabel: "Every lead",
      pillValue: "in one place",
    },
  },
  hi: {
    website: {
      kicker: "Google · आस-पास",
      open: "अभी खुला · 0.8 किमी दूर",
      book: "अपॉइंटमेंट बुक करें",
      tiles: ["इम्प्लांट", "सफ़ाई", "ब्रेसेज़"],
      pillLabel: "ड्राफ़्ट तैयार",
      pillValue: "2h 47m",
    },
    recovery: {
      title: "यह साइट नहीं खुल रही",
      text: "yourbusiness.in का सर्वर पता नहीं मिला।",
      kicker: "रिकवरी",
      steps: ["डोमेन फिर से आपके नाम", "पुराने पेज आर्काइव से वापस", "गूगल के लिए वही पेज पते"],
      pillLabel: "वापस ऑनलाइन",
      pillValue: "5 दिन में",
    },
    app: {
      today: "आज",
      nextSlot: "अगला स्लॉट",
      time: "शाम 4:30",
      rows: [
        ["10:00", "हेयरकट", "हो गया"],
        ["12:30", "फ़ेशियल", "हो गया"],
        ["4:30", "हेयर कलर", "अगला"],
      ],
      book: "स्लॉट बुक करें",
      kicker: "एक ऐप, दोनों फ़ोन",
      pill: "नई बुकिंग · शाम 4:30",
    },
    software: {
      leads: "लीड",
      cols: [
        ["नई", ["Gupta Interiors", "City Dental"]],
        ["कोटेशन भेजा", ["Sharma Traders", "Verma Sweets"]],
        ["पक्की", ["Oak Furniture"]],
      ],
      kicker: "आज का फ़ॉलो-अप",
      task: "गुप्ता इंटीरियर्स को कॉल",
      when: "कोटेशन के बारे में · आज, 11:00",
      pillLabel: "हर लीड",
      pillValue: "एक ही जगह",
    },
  },
};

export function WebsiteGraphic({ lang = "en" }) {
  const t = TEXT[lang].website;
  return (
    <div className="hero-graphic" aria-hidden="true">
      <div className="hero-blob" style={{ left: -32, top: 40, width: 224, height: 224 }} />
      <div className="hero-blob" style={{ right: -24, bottom: 32, width: 192, height: 192, opacity: 0.7 }} />

      <div className="hero-card hero-search-card">
        <p className="hero-kicker">{t.kicker}</p>
        <p className="hero-search-name">Bright Smile Dental</p>
        <div className="hero-search-rating">
          <span className="hero-search-score">4.9</span>
          <span className="hero-stars">
            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
          </span>
          <span className="hero-search-count">(182)</span>
        </div>
        <p className="hero-search-open">
          <MapPinIcon />
          {t.open}
        </p>
      </div>

      <div className="hero-card hero-site-card">
        <div className="hero-site-bar">
          <span className="hero-site-dot" /><span className="hero-site-dot" /><span className="hero-site-dot" />
          <span className="hero-site-url">brightsmiledental.in</span>
        </div>
        <div className="hero-site-body">
          <div className="hero-site-row">
            <span className="hero-site-brand">Bright Smile</span>
            <span className="hero-site-navlines">
              <span className="hero-line" style={{ width: 32, height: 6 }} />
              <span className="hero-line" style={{ width: 32, height: 6 }} />
            </span>
          </div>
          <div className="hero-site-headline">
            <div className="hero-headline-block" style={{ width: "80%" }} />
            <div className="hero-headline-block" style={{ width: "60%", opacity: 0.45 }} />
          </div>
          <div className="hero-site-lines">
            <div className="hero-line" />
            <div className="hero-line" style={{ width: "83%" }} />
          </div>
          <div className="hero-mini-btn">
            <CalendarCheckIcon />
            {t.book}
          </div>
          <div className="hero-tiles">
            {t.tiles.map((tile) => (
              <div className="hero-tile" key={tile}>{tile}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-card hero-pill hero-float">
        <p className="hero-pill-label">{t.pillLabel}</p>
        <p className="hero-pill-value">{t.pillValue}</p>
      </div>
    </div>
  );
}

export function RecoveryGraphic({ lang = "en" }) {
  const t = TEXT[lang].recovery;
  return (
    <div className="hero-graphic" aria-hidden="true">
      <div className="hero-blob" style={{ right: -32, top: 24, width: 224, height: 224 }} />
      <div className="hero-blob" style={{ left: -24, bottom: 16, width: 176, height: 176, opacity: 0.7 }} />

      <div className="hero-card hero-site-card">
        <div className="hero-site-bar">
          <span className="hero-site-dot" /><span className="hero-site-dot" /><span className="hero-site-dot" />
          <span className="hero-site-url">yourbusiness.in</span>
        </div>
        <div className="hero-site-body hero-error-body">
          <span className="hero-error-icon"><BrokenLinkIcon /></span>
          <p className="hero-error-title">{t.title}</p>
          <p className="hero-error-text">{t.text}</p>
          <span className="hero-error-code">DNS_PROBE_FINISHED_NXDOMAIN</span>
          <div className="hero-site-lines">
            <div className="hero-line" style={{ width: "70%" }} />
            <div className="hero-line" style={{ width: "48%" }} />
          </div>
        </div>
      </div>

      <div className="hero-card hero-search-card hero-steps-card">
        <p className="hero-kicker">{t.kicker}</p>
        <ul className="hero-steps">
          {t.steps.map((s) => (
            <li key={s}><CheckIcon />{s}</li>
          ))}
        </ul>
      </div>

      <div className="hero-card hero-pill hero-float">
        <p className="hero-pill-label">{t.pillLabel}</p>
        <p className="hero-pill-value">{t.pillValue}</p>
      </div>
    </div>
  );
}

export function AppGraphic({ lang = "en" }) {
  const t = TEXT[lang].app;
  return (
    <div className="hero-graphic" aria-hidden="true">
      <div className="hero-blob" style={{ left: -24, top: 24, width: 224, height: 224 }} />
      <div className="hero-blob" style={{ right: -24, bottom: 24, width: 192, height: 192, opacity: 0.7 }} />

      <div className="hero-card hero-phone">
        <span className="hero-phone-notch" />
        <div className="hero-phone-screen">
          <div className="hero-site-row">
            <span className="hero-site-brand">{t.today}</span>
            <span className="hero-phone-avatar" />
          </div>
          <div className="hero-phone-hero">
            <span className="hero-pill-label">{t.nextSlot}</span>
            <span className="hero-phone-time">{t.time}</span>
          </div>
          {t.rows.map(([time, name, status], i) => (
            <div className="hero-phone-row" key={time}>
              <span className="hero-phone-row-time">{time}</span>
              <span className="hero-phone-row-name">{name}</span>
              <span className="hero-phone-chip" data-next={i === t.rows.length - 1 || undefined}>{status}</span>
            </div>
          ))}
          <div className="hero-mini-btn hero-phone-btn">
            <CalendarCheckIcon />
            {t.book}
          </div>
          <div className="hero-phone-tabs">
            <span data-on="true" /><span /><span /><span />
          </div>
        </div>
      </div>

      <div className="hero-card hero-search-card hero-platform-card">
        <p className="hero-kicker">{t.kicker}</p>
        <ul className="hero-steps">
          <li><PhoneIcon />Android</li>
          <li><PhoneIcon />iPhone</li>
        </ul>
      </div>

      <div className="hero-card hero-pill hero-float">
        <p className="hero-pill-top-label">
          <BellIcon />
          {t.pill}
        </p>
      </div>
    </div>
  );
}

export function SoftwareGraphic({ lang = "en" }) {
  const t = TEXT[lang].software;
  return (
    <div className="hero-graphic" aria-hidden="true">
      <div className="hero-blob" style={{ right: -32, top: 32, width: 224, height: 224 }} />
      <div className="hero-blob" style={{ left: -24, bottom: 24, width: 176, height: 176, opacity: 0.7 }} />

      <div className="hero-card hero-site-card hero-crm-card">
        <div className="hero-site-bar">
          <span className="hero-site-dot" /><span className="hero-site-dot" /><span className="hero-site-dot" />
          <span className="hero-site-url">crm.yourbusiness.in</span>
        </div>
        <div className="hero-site-body">
          <div className="hero-site-row">
            <span className="hero-site-brand">{t.leads}</span>
            <span className="hero-site-navlines">
              <span className="hero-line" style={{ width: 32, height: 6 }} />
              <span className="hero-line" style={{ width: 32, height: 6 }} />
            </span>
          </div>
          <div className="hero-crm-cols">
            {t.cols.map(([col, leads], i) => (
              <div className="hero-crm-col" key={col}>
                <span className="hero-crm-head">{col}</span>
                {leads.map((l) => (
                  <span className="hero-crm-lead" key={l} data-won={i === t.cols.length - 1 || undefined}>
                    {l}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-card hero-search-card">
        <p className="hero-kicker">{t.kicker}</p>
        <p className="hero-search-name">{t.task}</p>
        <p className="hero-search-open">
          <ClockIcon />
          {t.when}
        </p>
      </div>

      <div className="hero-card hero-pill hero-float">
        <p className="hero-pill-label">{t.pillLabel}</p>
        <p className="hero-pill-value">{t.pillValue}</p>
      </div>
    </div>
  );
}
