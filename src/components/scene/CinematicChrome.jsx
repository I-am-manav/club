import { useEffect, useRef, useState } from "react";
import FilmGrain from "./FilmGrain";
import { SCENES } from "../../lib/scenes";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * Everything in this file is chrome, not content — the frame the film
 * runs inside, mounted once at the root and never unmounted. Three
 * pieces:
 *
 * 1. Letterbox bars, top and bottom. A thin constant width always, so
 *    the page never reads as a browser tab — plus a wider "flare" driven
 *    by --letterbox-flare, a CSS var that SceneTitle's scrub timeline
 *    pushes up during interstitials and lets fall back to 0 on exit.
 *    Reading it from a CSS var (rather than each SceneTitle rendering
 *    its own bars) keeps exactly one letterbox in the DOM regardless of
 *    how many interstitials exist.
 * 2. A scene counter, bottom-left — "04 — Under The Lights" — sourced
 *    from lib/scenes.js and updated by an IntersectionObserver over the
 *    ids it lists. This is the one piece of UI chrome allowed to name a
 *    scene out loud; it's staged like a shot counter on a work print,
 *    not a nav label.
 * 3. A reel progress line, right edge — overall scroll position as a
 *    moving mark on a vertical track, the film-reel read on "how much is
 *    left" instead of a horizontal progress bar.
 */
export default function CinematicChrome() {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(SCENES[0]);
  const [progress, setProgress] = useState(0);
  const tickingRef = useRef(false);

  useEffect(() => {
    const targets = SCENES.map((s) => ({
      scene: s,
      el: document.getElementById(s.id),
    })).filter((t) => t.el);

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick whichever observed section currently owns the most of the
        // viewport's center band — steadier than "first intersecting
        // entry" when two short scenes are both partly on screen.
        const visible = entries.filter((e) => e.isIntersecting);
        if (!visible.length) return;
        const top = visible.reduce((a, b) =>
          b.intersectionRatio > a.intersectionRatio ? b : a
        );
        const match = targets.find((t) => t.el === top.target);
        if (match) setActive(match.scene);
      },
      { threshold: [0.2, 0.4, 0.6, 0.8], rootMargin: "-10% 0px -10% 0px" }
    );

    targets.forEach((t) => observer.observe(t.el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0);
        tickingRef.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <FilmGrain />

      {/* Letterbox bars. Base height is a constant frame; SceneTitle adds
          to it via --letterbox-flare during interstitials. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-ink"
        style={{
          height: "calc(1.4vh + var(--letterbox-flare, 0px))",
          borderBottom: "1px solid color-mix(in srgb, var(--color-brass) 18%, transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 bg-ink"
        style={{
          height: "calc(1.4vh + var(--letterbox-flare, 0px))",
          borderTop: "1px solid color-mix(in srgb, var(--color-brass) 18%, transparent)",
        }}
      />

      {/* Scene counter. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-6 left-6 z-50 hidden items-baseline gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-chalk/45 sm:flex sm:left-8"
      >
        <span className="text-brass-bright">{active.number}</span>
        <span className="text-chalk/25">/</span>
        <span>{SCENES.length.toString().padStart(2, "0")}</span>
        <span className="ml-2 text-chalk/50">{active.label}</span>
      </div>

      {/* Reel progress — vertical track, right edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-6 top-1/2 z-50 hidden h-40 w-px -translate-y-1/2 bg-chalk/10 sm:block"
      >
        <span
          className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-brass-bright shadow-[0_0_8px_var(--color-brass-bright)]"
          style={{
            top: `${progress * 100}%`,
            transform: `translate(-50%, -50%)`,
            transition: reducedMotion ? "none" : "top 0.05s linear",
          }}
        />
      </div>
    </>
  );
}
