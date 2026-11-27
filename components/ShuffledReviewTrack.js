"use client";

import { Children, Fragment, useEffect, useState } from "react";

/**
 * Shuffles the review cards per visitor so the belt doesn't always open on
 * the same review. The page is statically cached, so a shuffle on the
 * server would freeze one order for everyone until the next regeneration —
 * this runs in the browser instead. First render keeps the server order
 * (no hydration mismatch), then a Fisher–Yates shuffle reorders on mount.
 *
 * Duplicates the set for the seamless marquee loop when `loop` is set.
 */
export default function ShuffledReviewTrack({ className, loop, children }) {
  const cards = Children.toArray(children);
  const [order, setOrder] = useState(() => cards.map((_, i) => i));

  useEffect(() => {
    const next = cards.map((_, i) => i);
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    // Applied on the next frame, after hydration has committed.
    const id = requestAnimationFrame(() => setOrder(next));
    return () => cancelAnimationFrame(id);
    // Shuffle once per mount; the card set only changes on a new page load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards.length]);

  const ordered = order.map((i) => cards[i]).filter(Boolean);
  const passes = loop ? ["a", "b"] : ["a"];

  return (
    <div className={className}>
      {passes.map((pass) => (
        <Fragment key={pass}>
          {ordered.map((card) => (
            <Fragment key={`${pass}-${card.key}`}>{card}</Fragment>
          ))}
        </Fragment>
      ))}
    </div>
  );
}
