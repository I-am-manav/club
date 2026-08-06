import { gsap } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";

/**
 * Scroll-triggered reveal for the Events section.
 * Eyebrow → heading lines → intro copy → event cards stagger.
 * Cards stagger in two columns on desktop, single column on mobile —
 * the stagger reads as a cascade either way.
 *
 * Same vocabulary as useAboutReveal / usePricingReveal:
 *  - gsap.context() scoped to sectionRef so class selectors never
 *    bleed into sibling sections
 *  - revert() on unmount / dep change
 *  - toggleActions: "play none none reverse" for scroll-up reset
 */
export function useEventsReveal(containerRef, reducedMotion) {
  useGsapContext(
    () => {
      const headingLines = ".events-heading-line";

      if (reducedMotion) {
        gsap.set(
          [".events-eyebrow", headingLines, ".events-copy", ".events-card"],
          { opacity: 1, y: 0, scale: 1, clearProps: "transform" }
        );
        return;
      }

      gsap.set(".events-eyebrow", { opacity: 0, y: 14 });
      gsap.set(headingLines, { opacity: 0, y: 28 });
      gsap.set(".events-copy", { opacity: 0, y: 16 });
      gsap.set(".events-card", { opacity: 0, y: 18 });

      const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".events-eyebrow", { opacity: 1, y: 0, duration: 0.6, ease })
        .to(headingLines, { opacity: 1, y: 0, duration: 0.8, ease, stagger: 0.12 }, "-=0.35")
        .to(".events-copy", { opacity: 1, y: 0, duration: 0.65, ease }, "-=0.4")
        .to(
          ".events-card",
          { opacity: 1, y: 0, duration: 0.6, ease, stagger: 0.07 },
          "-=0.3"
        );
    },
    [reducedMotion],
    containerRef
  );
}
