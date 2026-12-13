"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { queueEvent, trackEvent } from "@/lib/analytics";

const ChevronLeftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6" />
  </svg>
);
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const AUTOPLAY_MS = 8000;
const STORAGE_KEY = "hc_hero_order";

// Picks the slide order for this visit: a random shuffle, kept in
// sessionStorage so going back to the homepage in the same visit shows the
// same order (one visit = one variant, which is what the GA4 numbers need).
// It runs twice: serialised into the inline script below (hard loads,
// before first paint), and called directly for client-side navigations,
// where the inline script doesn't run. Plain ES5 on purpose, so its source
// works as a standalone script.
function pickOrder(n, key, el) {
  var o;
  try {
    o = sessionStorage.getItem(key);
  } catch (e) {}
  if (!o || o.length !== n) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    o = a.join("");
    try {
      sessionStorage.setItem(key, o);
    } catch (e) {}
  }
  if (el) {
    el.setAttribute("data-order", o);
    el.setAttribute("data-first", o.charAt(0));
  }
  return o;
}

const orderScript = (count, key) =>
  `(${pickOrder.toString()})(${count},"${key}",document.currentScript&&document.currentScript.parentElement)`;

function readOrder(el, count, key) {
  const set = el?.getAttribute("data-order");
  const o = set && set.length === count ? set : pickOrder(count, key, el);
  return o.split("").map(Number);
}

// React warns about rendering <script> on the client; the documented fix
// (Next.js "Preventing flash before hydration") renders it as text/plain
// in the browser, where it is never executed.
function InlineScript({ html }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * The only client-side part of the hero: which slide is showing, the
 * random order, autoplay, the dot/arrow controls and the GA4 events. The
 * slides arrive pre-rendered from HeroCarousel (a server component) as
 * `slides` ({ id, content }), so none of their markup is client JavaScript.
 *
 * Every slide is in the HTML, stacked in one grid cell; only the active one
 * is visible. Stacking makes the hero as tall as its tallest slide, so
 * autoplay never pushes the page below it up or down (that would count as
 * layout shift). Before hydration, the inline script picks the order and
 * CSS shows its first slide (`data-first`), so the visitor never sees
 * slide 0 flash first. Without JavaScript, slide 0 shows.
 *
 * Analytics (see docs/analytics-setup.md): `hero_impression` with the
 * first slide's id once per page view, `hero_variant` left in the
 * dataLayer so GTM can attach it to later lead events, `hero_slide_view`
 * when the visitor changes slide, and `hero_cta_click` on any link or
 * button inside a slide. The impression is queued without loading GTM
 * (lib/gtmLoader.js keeps GTM off the first paint); it is sent when GTM
 * loads.
 */
// Screen-reader labels for the controls; the Hindi hero passes its own.
// Plain strings with {n} / {total} placeholders, because a server component
// can't pass functions to this client component.
const EN_LABELS = {
  slide: "{n} of {total}",
  slides: "Hero slides",
  show: "Show slide {n}",
  prev: "Previous slide",
  next: "Next slide",
};

const fill = (tpl, vals) => tpl.replace(/\{(\w+)\}/g, (_, k) => vals[k]);

// `storageKey` keeps the Hindi hero's order separate from the English one.
export default function HeroSlider({ slides, labels = EN_LABELS, storageKey = STORAGE_KEY }) {
  const count = slides.length;
  const rootRef = useRef(null);
  const [order, setOrder] = useState(() => slides.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  // False until the first slide change, so the entrance animation never
  // plays on page load (see the [data-animate] rule in globals.css).
  const [changed, setChanged] = useState(false);

  // Layout effect: on a client-side navigation it applies the order
  // before the browser paints, so there is no flash there either.
  useLayoutEffect(() => {
    const o = readOrder(rootRef.current, count, storageKey);
    setOrder(o);
    setReady(true);
    const first = slides[o[0]].id;
    queueEvent({ hero_variant: first });
    queueEvent({ event: "hero_impression", hero_slide: first, hero_order: o.map((i) => slides[i].id).join(",") });
    // Run once per mount; slides come from the server and never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (paused || !ready) return undefined;
    const timer = setTimeout(() => {
      setChanged(true);
      setPos((p) => (p + 1) % count);
    }, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [pos, paused, ready, count]);

  const goTo = (p, method) => {
    const next = ((p % count) + count) % count;
    setChanged(true);
    setPos(next);
    trackEvent("hero_slide_view", { hero_slide: slides[order[next]].id, hero_position: next + 1, method });
  };

  const active = order[pos];

  const onClick = (e) => {
    const link = e.target.closest("a, button");
    if (!link || !e.currentTarget.contains(link) || link.closest(".hero-controls")) return;
    trackEvent("hero_cta_click", {
      hero_slide: slides[active].id,
      cta: link.getAttribute("data-hero-cta") || "primary",
    });
  };

  return (
    <div
      ref={rootRef}
      className="hero-carousel"
      data-ready={ready || undefined}
      suppressHydrationWarning
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onClick={onClick}
    >
      <InlineScript html={orderScript(count, storageKey)} />
      <div className="hero-bg-dots" aria-hidden="true" />
      <div className="hero-bg-wash" aria-hidden="true" />

      <div className="hero-stage">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className="hero-slide-grid"
            data-slide={i}
            data-active={(ready && i === active) || undefined}
            data-animate={(ready && changed && i === active) || undefined}
            aria-hidden={ready && i !== active ? true : undefined}
            inert={ready && i !== active ? true : undefined}
            role="group"
            aria-roledescription="slide"
            aria-label={ready ? fill(labels.slide, { n: order.indexOf(i) + 1, total: count }) : undefined}
          >
            {s.content}
          </div>
        ))}
      </div>

      <div className="hero-controls">
        <div className="hero-dotsnav" role="tablist" aria-label={labels.slides}>
          {order.map((slideIndex, p) => (
            <button
              key={slides[slideIndex].id}
              type="button"
              role="tab"
              aria-selected={pos === p}
              aria-label={fill(labels.show, { n: p + 1 })}
              className="hero-dotbtn"
              data-active={pos === p}
              onClick={() => goTo(p, "dot")}
            />
          ))}
        </div>
        <div className="hero-arrows">
          <button type="button" className="hero-arrow" aria-label={labels.prev} onClick={() => goTo(pos - 1, "arrow")}>
            <ChevronLeftIcon />
          </button>
          <button type="button" className="hero-arrow" aria-label={labels.next} onClick={() => goTo(pos + 1, "arrow")}>
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
