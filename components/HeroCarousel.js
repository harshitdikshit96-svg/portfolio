import Link from "next/link";
import { PACKAGE_TIERS } from "@/lib/packages";
import CalendlyLink from "@/components/CalendlyLink";
import HeroSlider from "@/components/HeroSlider";
import { ArrowRightIcon, ShieldCheckIcon, WebsiteGraphic, RecoveryGraphic, AppGraphic, SoftwareGraphic } from "@/components/HeroGraphics";

// The mock graphics and icons live in HeroGraphics.js, shared with the
// Hindi hero (HindiHeroCarousel.js).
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
            <p className="hero-heading">Your customers are searching. Your website isn&apos;t showing up.</p>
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

          <WebsiteGraphic />
        </>
      ),
    },
    {
      id: "recovery",
      content: (
        <>
          <div className="hero-anim">
            <p className="hero-eyebrow">Lost website &amp; domain recovery</p>
            <p className="hero-heading">Is your website or domain lost? We&apos;ll get it back.</p>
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

          <RecoveryGraphic />
        </>
      ),
    },
    {
      id: "app",
      content: (
        <>
          <div className="hero-anim">
            <p className="hero-eyebrow">Mobile app development</p>
            <p className="hero-heading">Your customers live on their phones. Your business should too.</p>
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

          <AppGraphic />
        </>
      ),
    },
    {
      id: "software",
      content: (
        <>
          <div className="hero-anim">
            <p className="hero-eyebrow">Custom software, CRM &amp; ERP</p>
            <p className="hero-heading">Leads in WhatsApp, orders in Excel? Put it all in one place.</p>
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

          <SoftwareGraphic />
        </>
      ),
    },
  ];
  return <HeroSlider slides={slides} />;
}
