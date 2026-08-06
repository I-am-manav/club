import { gsap } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";

/**
 * Same reveal vocabulary as useAboutReveal / useFacilitiesReveal: heading
 * lines and copy fade up first, then the three pricing cards stagger in.
 * Starts a touch later ("top 70%") than the other sections since this is
 * a three-column grid that benefits from a bit more of itself being on
 * screen before the reveal fires.
 */
export function usePricingReveal(containerRef, reducedMotion) {
  useGsapContext(
    () => {
      const headingLines = ".pricing-heading h2 span";

      if (reducedMotion) {
        gsap.set(
          [".pricing-eyebrow", headingLines, ".pricing-copy", ".pricing-card"],
          { opacity: 1, y: 0, clearProps: "transform" }
        );
        return;
      }

      gsap.set(".pricing-eyebrow", { opacity: 0, y: 14 });
      gsap.set(headingLines, { opacity: 0, y: 28 });
      gsap.set(".pricing-copy", { opacity: 0, y: 16 });
      gsap.set(".pricing-card", { opacity: 0, y: 40 });

      const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".pricing-eyebrow", { opacity: 1, y: 0, duration: 0.6, ease })
        .to(headingLines, { opacity: 1, y: 0, duration: 0.8, ease, stagger: 0.12 }, "-=0.35")
        .to(".pricing-copy", { opacity: 1, y: 0, duration: 0.6, ease }, "-=0.4")
        .to(
          ".pricing-card",
          { opacity: 1, y: 0, duration: 0.7, ease, stagger: 0.12 },
          "-=0.3"
        );
    },
    [reducedMotion],
    containerRef
  );
}
