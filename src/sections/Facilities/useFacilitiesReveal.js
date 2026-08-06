import { gsap } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";

/**
 * Reveals the opening statement only — eyebrow + heading + intro copy.
 * The four games that follow now live in their own FocusSequence scene
 * with its own held, one-at-a-time timing, so this hook no longer
 * staggers a card grid in alongside them.
 */
export function useFacilitiesReveal(containerRef, reducedMotion) {
  useGsapContext(
    () => {
      const headingLines = "h2 span";

      if (reducedMotion) {
        gsap.set([".facilities-eyebrow", headingLines, ".facilities-copy"], {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });
        return;
      }

      gsap.set(".facilities-eyebrow", { opacity: 0, y: 14 });
      gsap.set(headingLines, { opacity: 0, y: 28 });
      gsap.set(".facilities-copy", { opacity: 0, y: 16 });

      const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".facilities-eyebrow", { opacity: 1, y: 0, duration: 0.6, ease })
        .to(headingLines, { opacity: 1, y: 0, duration: 0.8, ease, stagger: 0.12 }, "-=0.35")
        .to(".facilities-copy", { opacity: 1, y: 0, duration: 0.6, ease }, "-=0.4");
    },
    [reducedMotion],
    containerRef
  );
}
