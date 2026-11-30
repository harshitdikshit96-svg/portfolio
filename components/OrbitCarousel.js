"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/**
 * Homepage "Featured work": project cards arranged on a 3D ring that turns
 * to bring one card to the front.
 *
 * - `step` is an unbounded counter, not an index, so going from the last card
 *   to the first keeps turning the same way instead of spinning back round.
 * - Every card is a real <Link> to its case study, always in the DOM, so
 *   crawlers and keyboard users reach all of them. Focusing a card (Tab)
 *   turns the ring to it; clicking a card that isn't at the front turns the
 *   ring instead of navigating.
 * - Auto-turns only while on screen, the tab is visible and the user isn't
 *   hovering/focused inside it, and never under prefers-reduced-motion.
 *
 * `items` is plain serialisable data from the server component (lib/projects).
 */
const AUTOPLAY_MS = 3600;
const SWIPE_PX = 40;
// Horizontal scroll distance (trackpad / shift+wheel) that turns the ring by
// one card. The ring follows the gesture continuously, then settles on the
// nearest card once the scrolling stops for WHEEL_SETTLE_MS.
const WHEEL_PX_PER_CARD = 220;
const WHEEL_SETTLE_MS = 160;

export default function OrbitCarousel({ items, label = "projects" }) {
  const n = items.length;
  const seg = 360 / n;
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef(null);
  const swipe = useRef({ x: null, moved: false });
  const stageRef = useRef(null);
  // Fractional turn from an in-progress horizontal scroll, in cards.
  const [wheelOffset, setWheelOffset] = useState(0);
  const wheelRef = useRef({ offset: 0, timer: null });

  const position = step + wheelOffset;
  const active = ((Math.round(position) % n) + n) % n;

  const goTo = useCallback(
    (i) => {
      setStep((s) => {
        const cur = ((s % n) + n) % n;
        let d = i - cur;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        return s + d;
      });
    },
    [n]
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.35 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused || !onScreen) return;
    const id = setInterval(() => {
      if (!document.hidden) setStep((s) => s + 1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [reduced, paused, onScreen]);

  // Horizontal scrolling turns the ring. Registered by hand because React's
  // onWheel is passive, and we must preventDefault a sideways scroll so the
  // browser doesn't treat it as a back/forward swipe. Vertical scrolling is
  // left alone so the page still scrolls past the carousel normally.
  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const w = wheelRef.current;
    const onWheel = (e) => {
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (Math.abs(dx) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return;
      e.preventDefault();
      w.offset += dx / WHEEL_PX_PER_CARD;
      setWheelOffset(w.offset);
      clearTimeout(w.timer);
      w.timer = setTimeout(() => {
        const turn = Math.round(w.offset);
        w.offset = 0;
        setWheelOffset(0);
        setStep((s) => s + turn);
      }, WHEEL_SETTLE_MS);
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      node.removeEventListener("wheel", onWheel);
      clearTimeout(w.timer);
    };
  }, []);

  const onPointerDown = (e) => {
    swipe.current = { x: e.clientX, moved: false };
  };
  const onPointerUp = (e) => {
    const start = swipe.current.x;
    swipe.current.x = null;
    if (start == null) return;
    const dx = e.clientX - start;
    if (Math.abs(dx) > SWIPE_PX) {
      swipe.current.moved = true;
      setStep((s) => s + (dx < 0 ? 1 : -1));
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setStep((s) => s + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setStep((s) => s - 1);
    }
  };

  return (
    <div
      ref={rootRef}
      className="orbit"
      style={{ "--orbit-n": n }}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
      onKeyDown={onKeyDown}
    >
      <div className="orbit-glow" aria-hidden="true" />
      <div
        ref={stageRef}
        className="orbit-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipe.current.x = null)}
      >
        <div
          className={`orbit-ring${wheelOffset ? " is-scrolling" : ""}`}
          style={{ transform: `translateZ(calc(var(--orbit-r) * -1)) rotateX(var(--orbit-tilt)) rotateY(${-position * seg}deg)` }}
        >
          {items.map((p, i) => {
            const rel = (((i - active) % n) + n) % n;
            const dist = Math.min(rel, n - rel);
            const isActive = dist === 0;
            return (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className={`orbit-card${isActive ? " is-active" : ""}`}
                style={{
                  transform: `rotateY(${i * seg}deg) translateZ(var(--orbit-r))`,
                  opacity: Math.max(0.16, 1 - dist * 0.3),
                }}
                aria-label={`${p.name}: ${p.outcome}`}
                onFocus={() => goTo(i)}
                onClick={(e) => {
                  if (swipe.current.moved) {
                    swipe.current.moved = false;
                    e.preventDefault();
                    return;
                  }
                  if (!isActive) {
                    e.preventDefault();
                    goTo(i);
                  }
                }}
                draggable={false}
              >
                <span className="orbit-card-img">
                  <Image src={p.image} alt="" fill sizes="(max-width: 640px) 230px, 300px" draggable={false} />
                  <span className="orbit-card-index" style={{ color: p.tint }}>
                    {p.index}
                  </span>
                  <span className="orbit-card-status">{p.status}</span>
                </span>
                <span className="orbit-card-body">
                  <span className="orbit-card-role">{p.role}</span>
                  <span className="orbit-card-name">{p.name}</span>
                  <span className="orbit-card-outcome">{p.outcome}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="orbit-controls">
        <div className="orbit-dots">
          {items.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              className={`orbit-dot${i === active ? " is-active" : ""}`}
              aria-label={`Show ${p.name}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <div className="orbit-arrows">
          <button type="button" className="orbit-arrow" aria-label={`Previous ${label}`} onClick={() => setStep((s) => s - 1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" className="orbit-arrow" aria-label={`Next ${label}`} onClick={() => setStep((s) => s + 1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
      <p className="orbit-live" aria-live="polite">
        <Link href={`/work/${items[active].slug}`}>Read the {items[active].name} story →</Link>
      </p>
    </div>
  );
}
