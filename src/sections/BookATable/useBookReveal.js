import { gsap } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";

/**
 * Scroll reveal for the Book a Table section.
 *
 * Used to stagger every individual form field in on its own delay —
 * eight small motions just to let someone fill in a booking. That's
 * animation spent on furniture, not on anything the visitor is meant to
 * feel. Now the statement reveals first (its own held beat), then the
 * whole form arrives as ONE block once it's on screen — a single
 * considered arrival instead of a field-by-field cascade.
 */
export function useBookReveal(containerRef, reducedMotion) {
  useGsapContext(
    () => {
      const headingLines = ".book-heading-line";

      if (reducedMotion) {
        gsap.set([".book-eyebrow", headingLines, ".book-copy", ".book-panel"], {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });
        return;
      }

      gsap.set(".book-eyebrow", { opacity: 0, y: 14 });
      gsap.set(headingLines, { opacity: 0, y: 28 });
      gsap.set(".book-copy", { opacity: 0, y: 16 });
      gsap.set(".book-panel", { opacity: 0, y: 20 });

      const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 68%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".book-eyebrow", { opacity: 1, y: 0, duration: 0.6, ease })
        .to(headingLines, { opacity: 1, y: 0, duration: 0.8, ease, stagger: 0.12 }, "-=0.35")
        .to(".book-copy", { opacity: 1, y: 0, duration: 0.65, ease }, "-=0.4")
        .to(".book-panel", { opacity: 1, y: 0, duration: 0.7, ease }, "-=0.3");
    },
    [reducedMotion],
    containerRef
  );
}
