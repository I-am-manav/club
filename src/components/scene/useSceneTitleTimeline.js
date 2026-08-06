import { gsap, ScrollTrigger } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";

/**
 * Drives one interstitial: pin it, hold the line on screen for a beat,
 * then push through it into whatever comes next. Three things move
 * together, all scrubbed off the same ScrollTrigger so they never drift
 * out of sync with the scrollbar:
 *
 *  - the line itself: rises and sharpens in, holds, then scales up and
 *    blurs away — a push through the text rather than a wipe off it.
 *  - the background plate behind it: a slow Ken-Burns scale, so even a
 *    flat gradient reads as depth rather than a color swatch.
 *  - --letterbox-flare on the root element: rises with the text and
 *    falls as it clears, widening the frame while we're inside the
 *    beat and easing back to the constant letterbox once we're out.
 *    CinematicChrome's bars just read this var — nothing here touches
 *    the DOM CinematicChrome owns.
 *
 * Under reduced motion, none of this runs: the section renders in
 * normal flow (see SceneTitle.jsx's non-pinned fallback layout) and
 * this hook is a no-op.
 */
export function useSceneTitleTimeline(wrapperRef, pinRef, textRef, plateRef, reducedMotion) {
  useGsapContext(
    () => {
      if (reducedMotion) return;
      const wrapper = wrapperRef.current;
      const pinEl = pinRef.current;
      const text = textRef.current;
      if (!wrapper || !pinEl || !text) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "+=160%",
          scrub: 0.6,
          pin: pinEl,
          pinSpacing: true,
        },
      });

      tl.fromTo(
        text,
        { autoAlpha: 0, y: 70, scale: 0.94, filter: "blur(10px)" },
        { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.32, ease: "none" }
      )
        .to(text, { autoAlpha: 1, scale: 1, duration: 0.34, ease: "none" }) // the hold — the pause the brief asks for
        .to(text, {
          autoAlpha: 0,
          y: -50,
          scale: 1.1,
          filter: "blur(14px)",
          duration: 0.34,
          ease: "none",
        });

      if (plateRef?.current) {
        gsap.fromTo(
          plateRef.current,
          { scale: 1 },
          {
            scale: 1.18,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top top",
              end: "+=160%",
              scrub: 0.6,
            },
          }
        );
      }

      // Letterbox flare: a bell curve keyed off this same scroll range,
      // independent of the text timeline's easing so it can peak while
      // the line is held and fall on its own schedule.
      ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "+=160%",
        scrub: 0.6,
        onUpdate: (self) => {
          const flare = Math.sin(self.progress * Math.PI) * 26; // px
          document.documentElement.style.setProperty("--letterbox-flare", `${flare}px`);
        },
        onLeave: () => document.documentElement.style.setProperty("--letterbox-flare", "0px"),
        onLeaveBack: () => document.documentElement.style.setProperty("--letterbox-flare", "0px"),
      });
    },
    [reducedMotion],
    wrapperRef
  );
}
