import { gsap } from "../lib/gsap";
import { useGsapContext } from "./useGsapContext";

/**
 * The missing half of every section's entrance reveal: how it LEAVES.
 * Without this, one scene ends abruptly the instant the next begins —
 * a hard cut, section stacked on section. This scrubs a slight
 * scale-down + dim as a scene's top edge crosses the top of the
 * viewport, so it recedes into the shot behind it instead of just
 * disappearing. Combined with the next scene's own entrance (which
 * starts slightly before this finishes, since both are scroll-position
 * driven, not sequenced), the two overlap — a dissolve, not a cut.
 *
 * Deliberately subtle (scale to 0.96, opacity to 0.4, never fully gone)
 * — a cinematic recede, not a section wipe.
 */
export function useSceneExit(containerRef, reducedMotion) {
  useGsapContext(
    () => {
      const el = containerRef.current;
      if (!el || reducedMotion) return;

      gsap.to(el, {
        scale: 0.96,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "bottom 85%",
          end: "bottom 10%",
          scrub: true,
        },
      });
    },
    [reducedMotion],
    containerRef
  );
}
