import { gsap } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";

/**
 * Scroll reveal for the Footer.
 * Simpler than the section reveals: the large wordmark fades/slides up,
 * then the nav columns and legal strip stagger in beneath it.
 * Start at "top 88%" so it fires just as the footer appears at the bottom
 * edge of the viewport — very late, right before it enters view.
 */
export function useFooterReveal(containerRef, reducedMotion) {
  useGsapContext(
    () => {
      if (reducedMotion) {
        gsap.set(
          [".footer-wordmark", ".footer-col", ".footer-legal"],
          { opacity: 1, y: 0, clearProps: "transform" }
        );
        return;
      }

      gsap.set(".footer-wordmark", { opacity: 0, y: 24 });
      gsap.set(".footer-col", { opacity: 0, y: 20 });
      gsap.set(".footer-legal", { opacity: 0, y: 10 });

      const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 88%",
          toggleActions: "play none none none", // footer — don't reverse; it stays in view
        },
      });

      tl.to(".footer-wordmark", { opacity: 1, y: 0, duration: 0.9, ease })
        .to(
          ".footer-col",
          { opacity: 1, y: 0, duration: 0.65, ease, stagger: 0.08 },
          "-=0.5"
        )
        .to(".footer-legal", { opacity: 1, y: 0, duration: 0.5, ease }, "-=0.2");
    },
    [reducedMotion],
    containerRef
  );
}
