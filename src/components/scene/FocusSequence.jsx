import { useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * The answer to "stop animating everything at once." Where a section used
 * to reveal a whole grid of cards with a stagger, this holds ONE item on
 * screen — full weight, full quiet — then dissolves into the next as the
 * visitor keeps scrolling. Nothing moves that isn't the one thing meant to
 * be looked at right now.
 *
 * Pacing is deliberately slow: each item gets a full scroll-length hold
 * with no tween running during it (a real pause, not eased-toward-zero
 * motion), and the crossfade into the next item overlaps rather than
 * cutting. `end` gives each item roughly one full viewport of scroll to
 * itself so the sequence can't be scrolled past in a flick.
 *
 * `renderItem(item, index)` renders ONE item's content — keep it to a
 * single dominant element plus at most one supporting line. This
 * component only owns timing; composition is the caller's job.
 */
export default function FocusSequence({ items, renderItem, className = "" }) {
  const wrapperRef = useRef(null);
  const pinRef = useRef(null);
  const itemRefs = useRef([]);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    () => {
      if (reducedMotion) return;
      const wrapper = wrapperRef.current;
      const pinEl = pinRef.current;
      const nodes = itemRefs.current.filter(Boolean);
      if (!wrapper || !pinEl || nodes.length < 2) return;

      const n = nodes.length;
      gsap.set(nodes, { autoAlpha: 0, y: 28, scale: 0.97 });
      gsap.set(nodes[0], { autoAlpha: 1, y: 0, scale: 1 });

      // More scroll length per item than before (130% vs 100%) — the
      // hold needs to feel like a beat you sit inside, not a slide you
      // pass through. A crossfade that arrives too quickly reads as a
      // carousel; this gives each item room to actually be read.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: `+=${(n - 1) * 130}%`,
          scrub: 0.7,
          pin: pinEl,
          pinSpacing: true,
        },
      });

      // Each crossfade starts a little before the "clean" division point
      // and the outgoing/incoming tweens overlap on the same span — a
      // dissolve, not a hard swap. The wider gap between i+0.28 and the
      // next i-0.28 is the deliberate hold — longer than before, so the
      // item actually lands before it starts leaving.
      for (let i = 1; i < n; i++) {
        const at = i - 0.28;
        tl.to(nodes[i - 1], { autoAlpha: 0, y: -22, scale: 0.97, duration: 0.56, ease: "none" }, at);
        tl.to(nodes[i], { autoAlpha: 1, y: 0, scale: 1, duration: 0.56, ease: "none" }, at);
      }
    },
    [reducedMotion, items.length],
    wrapperRef
  );

  if (reducedMotion) {
    // No pin, no crossfade — just a plain stacked list, generously
    // spaced, so the "one thing at a time" intent survives as simple
    // reading order instead of motion.
    return (
      <div ref={wrapperRef} className={`flex flex-col gap-24 py-16 ${className}`}>
        {items.map((item, i) => (
          <div key={item.id ?? i}>{renderItem(item, i)}</div>
        ))}
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className="relative" style={{ height: `${items.length * 100}svh` }}>
      <div
        ref={pinRef}
        className={`relative flex h-[100svh] w-full items-center justify-center overflow-hidden ${className}`}
      >
        {items.map((item, i) => (
          <div
            key={item.id ?? i}
            ref={(el) => (itemRefs.current[i] = el)}
            className="absolute inset-0 flex items-center justify-center px-6 will-change-transform sm:px-10 lg:px-20"
          >
            {renderItem(item, i)}
          </div>
        ))}
      </div>
    </div>
  );
}
