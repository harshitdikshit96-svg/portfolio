import Link from "next/link";
import { PACKAGE_TIERS } from "@/lib/packages";
import CalendlyLink from "@/components/CalendlyLink";
import HeroSlider from "@/components/HeroSlider";

// Icons — inline strokes/fills, no icon library, matching the pattern
// already used across UspBanner/HeroCarousel's process-step icons.
const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
const ShieldCheckIcon = () => (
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

const price = (tier) => `₹${PACKAGE_TIERS[tier].basePriceFrom.toLocaleString("en-IN")}`;

/**
 * The homepage hero. A SERVER component: all four slides are rendered here
 * and handed to HeroSlider (the small client component that picks a random
 * order per visit and switches between them). That keeps all of this
 * markup — copy, icons, the mock cards — out of the client JavaScript.
 *
 * One slide per topic, so GA4 can show which topic brings leads: each
 * visit sees a random first slide, reported as `hero_impression` /
 * `hero_variant` with the slide's `id` (see HeroSlider). The topics follow
 * the Keyword Planner research (India, Dec 2025 - Nov 2026, see
 * docs/seo-city-expansion-plan.md): website developer / website
 * development company / seo company, website hacked / website down plus
 * our own recovery work, app development company, custom software / CRM /
 * ERP. Keep the ids stable: they are the values in GA4.
 *
 * The page's one <h1> is the eyebrow on the website slide. Every slide is
 * in the HTML whichever shows first, so the <h1> is always present. All
 * other eyebrows are <p>. Facts in the copy come from the real case
 * studies (lib/projects.js); the brands in the mock graphics are
 * illustrations, like the existing "Bright Smile Dental".
 */
export default function HeroCarousel() {
  const slides = [
    {
      id: "website",
      content: (
        <>
          <div className="hero-anim">
            {/* The <h1> is the small eyebrow line, not the big headline.
                The headline is a hook with no search term in it; the
                eyebrow names what the page is actually about, which is
                what the one <h1> should tell a search engine. */}
            <h1 className="hero-eyebrow">Website &amp; software developer for small businesses</h1>
            <p className="hero-heading">Your customers are searching. Your website <span className="accent">isn&apos;t showing up.</span></p>
            <p className="hero-lede">
              We build fast websites that people can book from, with the local SEO that gets you found on
              Google. One 30-minute call, a free working draft in about 3 hours, and your site live within 24
              hours of your content arriving. You pay nothing until you&apos;ve seen the draft.
            </p>
            <div className="hero-cta-row">
              <CalendlyLink className="btn-primary hero-btn">
                Book a free 30-min call
                <span className="hero-btn-arrow"><ArrowRightIcon /></span>
              </CalendlyLink>
              <a className="btn-secondary" href="#packages" data-hero-cta="secondary">
                See packages
              </a>
            </div>
            <div className="hero-chips">
              <span className="tag tag-outline">Free first draft in ~3 hrs</span>
              <span className="tag tag-outline">Live in 24 hrs</span>
              <span className="tag tag-outline">Local SEO included</span>
              <span className="tag tag-outline">Static site from {price(0)}*</span>
            </div>
            <p className="hero-price-note">
              * Reference price. The final number depends on the scope of your project and is agreed
              together on a free call before anything starts.
            </p>
          </div>

          <div className="hero-graphic" aria-hidden="true">
            <div className="hero-blob" style={{ left: -32, top: 40, width: 224, height: 224 }} />
            <div className="hero-blob" style={{ right: -24, bottom: 32, width: 192, height: 192, opacity: 0.7 }} />

            <div className="hero-card hero-search-card">
              <p className="hero-kicker">Google · near me</p>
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
                Open now · 0.8 km away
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
                  Book appointment
                </div>
                <div className="hero-tiles">
                  <div className="hero-tile">Implants</div>
                  <div className="hero-tile">Whitening</div>
                  <div className="hero-tile">Braces</div>
                </div>
              </div>
            </div>

            <div className="hero-card hero-pill hero-float">
              <p className="hero-pill-label">Draft ready</p>
              <p className="hero-pill-value">2h 47m</p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "recovery",
      content: (
        <>
          <div className="hero-anim">
            <p className="hero-eyebrow">Lost website &amp; domain recovery</p>
            <p className="hero-heading">Is your website or domain lost? <span className="accent">We&apos;ll get it back.</span></p>
            <p className="hero-lede">
              A domain that wasn&apos;t renewed, hosting that lapsed, a hack, or a developer who stopped
              answering with all the logins. In most cases the content can still be recovered and the site
              rebuilt on a domain you control. When the Mushroom Society of India&apos;s domain expired, we
              had their website back online in 5 days.
            </p>
            <div className="hero-cta-row">
              <CalendlyLink className="btn-primary hero-btn">
                Book a free 30-min call
                <span className="hero-btn-arrow"><ArrowRightIcon /></span>
              </CalendlyLink>
              <Link className="btn-secondary" href="/website-recovery-services" data-hero-cta="secondary">
                How recovery works
              </Link>
            </div>
            <div className="hero-chips">
              <span className="tag tag-outline">Expired domains</span>
              <span className="tag tag-outline">Hacked websites</span>
              <span className="tag tag-outline">Developer gone with the logins</span>
              <span className="tag tag-outline">No backup</span>
            </div>
            <p className="hero-reassure">
              <ShieldCheckIcon />
              The free call tells you honestly whether your site can be recovered.
            </p>
          </div>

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
                <p className="hero-error-title">This site can&apos;t be reached</p>
                <p className="hero-error-text">yourbusiness.in&apos;s server address could not be found.</p>
                <span className="hero-error-code">DNS_PROBE_FINISHED_NXDOMAIN</span>
                <div className="hero-site-lines">
                  <div className="hero-line" style={{ width: "70%" }} />
                  <div className="hero-line" style={{ width: "48%" }} />
                </div>
              </div>
            </div>

            <div className="hero-card hero-search-card hero-steps-card">
              <p className="hero-kicker">Recovery</p>
              <ul className="hero-steps">
                <li><CheckIcon />Domain back in your name</li>
                <li><CheckIcon />Pages rebuilt from the archive</li>
                <li><CheckIcon />Same page addresses for Google</li>
              </ul>
            </div>

            <div className="hero-card hero-pill hero-float">
              <p className="hero-pill-label">Back online</p>
              <p className="hero-pill-value">in 5 days</p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "app",
      content: (
        <>
          <div className="hero-anim">
            <p className="hero-eyebrow">Mobile app development</p>
            <p className="hero-heading">Your customers live on their phones. <span className="accent">Your business should too.</span></p>
            <p className="hero-lede">
              We build Android and iPhone apps for businesses: booking, ordering, loyalty and apps for your
              own team in the field. You try a working build on your own phone early, and change it before
              it&apos;s finished. Our own apps are live too: Qareeb on the Play Store, and HandyRecorder on
              iPhone.
            </p>
            <div className="hero-cta-row">
              <CalendlyLink className="btn-primary hero-btn">
                Book a free 30-min call
                <span className="hero-btn-arrow"><ArrowRightIcon /></span>
              </CalendlyLink>
              <Link className="btn-secondary" href="/work/qareeb" data-hero-cta="secondary">
                See the Qareeb app
              </Link>
            </div>
            <div className="hero-chips">
              <span className="tag tag-outline">Android and iPhone</span>
              <span className="tag tag-outline">Test builds on your phone</span>
              <span className="tag tag-outline">Booking and ordering</span>
              <span className="tag tag-outline">Fixed quote upfront</span>
            </div>
            <p className="hero-reassure">
              <ShieldCheckIcon />
              One fixed quote, agreed on a free call before any work starts.
            </p>
          </div>

          <div className="hero-graphic" aria-hidden="true">
            <div className="hero-blob" style={{ left: -24, top: 24, width: 224, height: 224 }} />
            <div className="hero-blob" style={{ right: -24, bottom: 24, width: 192, height: 192, opacity: 0.7 }} />

            <div className="hero-card hero-phone">
              <span className="hero-phone-notch" />
              <div className="hero-phone-screen">
                <div className="hero-site-row">
                  <span className="hero-site-brand">Today</span>
                  <span className="hero-phone-avatar" />
                </div>
                <div className="hero-phone-hero">
                  <span className="hero-pill-label">Next slot</span>
                  <span className="hero-phone-time">4:30 pm</span>
                </div>
                {[
                  ["10:00", "Haircut", "Done"],
                  ["12:30", "Facial", "Done"],
                  ["4:30", "Hair colour", "Next"],
                ].map(([t, name, status]) => (
                  <div className="hero-phone-row" key={t}>
                    <span className="hero-phone-row-time">{t}</span>
                    <span className="hero-phone-row-name">{name}</span>
                    <span className="hero-phone-chip" data-next={status === "Next" || undefined}>{status}</span>
                  </div>
                ))}
                <div className="hero-mini-btn hero-phone-btn">
                  <CalendarCheckIcon />
                  Book a slot
                </div>
                <div className="hero-phone-tabs">
                  <span data-on="true" /><span /><span /><span />
                </div>
              </div>
            </div>

            <div className="hero-card hero-search-card hero-platform-card">
              <p className="hero-kicker">One app, both phones</p>
              <ul className="hero-steps">
                <li><PhoneIcon />Android</li>
                <li><PhoneIcon />iPhone</li>
              </ul>
            </div>

            <div className="hero-card hero-pill hero-float">
              <p className="hero-pill-top-label">
                <BellIcon />
                New booking · 4:30 pm
              </p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "software",
      content: (
        <>
          <div className="hero-anim">
            <p className="hero-eyebrow">Custom software, CRM &amp; ERP</p>
            <p className="hero-heading">Leads in WhatsApp, orders in Excel? <span className="accent">Put it all in one place.</span></p>
            <p className="hero-lede">
              We build software around the way your business already works: a CRM so every lead gets a
              follow-up, an ERP for orders, stock and staff, billing and the reports you check every day.
              Shivanji Group now runs its work orders, workmen and wages from one dashboard we built for them.
            </p>
            <div className="hero-cta-row">
              <CalendlyLink className="btn-primary hero-btn">
                Book a free 30-min call
                <span className="hero-btn-arrow"><ArrowRightIcon /></span>
              </CalendlyLink>
              <Link className="btn-secondary" href="/work/shivanji-group" data-hero-cta="secondary">
                See the Shivanji Group story
              </Link>
            </div>
            <div className="hero-chips">
              <span className="tag tag-outline">Custom CRM</span>
              <span className="tag tag-outline">ERP and inventory</span>
              <span className="tag tag-outline">Billing and invoices</span>
              <span className="tag tag-outline">Works on phone and laptop</span>
            </div>
            <p className="hero-reassure">
              <ShieldCheckIcon />
              Built around your process, not a template you have to bend to.
            </p>
          </div>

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
                  <span className="hero-site-brand">Leads</span>
                  <span className="hero-site-navlines">
                    <span className="hero-line" style={{ width: 32, height: 6 }} />
                    <span className="hero-line" style={{ width: 32, height: 6 }} />
                  </span>
                </div>
                <div className="hero-crm-cols">
                  {[
                    ["New", ["Gupta Interiors", "City Dental"]],
                    ["Quoted", ["Sharma Traders", "Verma Sweets"]],
                    ["Won", ["Oak Furniture"]],
                  ].map(([col, leads]) => (
                    <div className="hero-crm-col" key={col}>
                      <span className="hero-crm-head">{col}</span>
                      {leads.map((l) => (
                        <span className="hero-crm-lead" key={l} data-won={col === "Won" || undefined}>
                          {l}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="hero-card hero-search-card">
              <p className="hero-kicker">Follow-up due</p>
              <p className="hero-search-name">Call Gupta Interiors</p>
              <p className="hero-search-open">
                <ClockIcon />
                About the quote · today, 11:00
              </p>
            </div>

            <div className="hero-card hero-pill hero-float">
              <p className="hero-pill-label">Every lead</p>
              <p className="hero-pill-value">in one place</p>
            </div>
          </div>
        </>
      ),
    },
  ];
  return <HeroSlider slides={slides} />;
}
