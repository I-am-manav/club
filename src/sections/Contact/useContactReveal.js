import { gsap } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";

/**
 * Scroll reveal for the Contact section — the quietest in the film.
 * Info items still stagger gently (they're a short, readable list), but
 * the form itself now arrives as one block rather than field-by-field;
 * this is the last thing the visitor does before the footer, and it
 * should feel settled, not busy.
 */
export function useContactReveal(containerRef, reducedMotion) {
  useGsapContext(
    () => {
      const headingLines = ".contact-heading-line";

      if (reducedMotion) {
        gsap.set(
          [".contact-eyebrow", headingLines, ".contact-copy", ".contact-info-item", ".contact-panel"],
          { opacity: 1, y: 0, clearProps: "transform" }
        );
        return;
      }

      gsap.set(".contact-eyebrow", { opacity: 0, y: 14 });
      gsap.set(headingLines, { opacity: 0, y: 22 });
      gsap.set(".contact-copy", { opacity: 0, y: 16 });
      gsap.set(".contact-info-item", { opacity: 0, y: 16 });
      gsap.set(".contact-panel", { opacity: 0, y: 20 });

      const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".contact-eyebrow", { opacity: 1, y: 0, duration: 0.55, ease })
        .to(headingLines, { opacity: 1, y: 0, duration: 0.65, ease, stagger: 0.08 }, "-=0.3")
        .to(".contact-copy", { opacity: 1, y: 0, duration: 0.6, ease }, "-=0.4")
        .to(
          ".contact-info-item",
          { opacity: 1, y: 0, duration: 0.5, ease, stagger: 0.08 },
          "-=0.35"
        )
        .to(".contact-panel", { opacity: 1, y: 0, duration: 0.65, ease }, "-=0.45");
    },
    [reducedMotion],
    containerRef
  );
}
