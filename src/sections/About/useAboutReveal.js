import { gsap } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";

/**
 * Reveals the opening statement only — eyebrow, headline, one line of
 * copy. The stat numbers that used to animate in in the same stagger now
 * live in their own FocusSequence scene with its own timing, so this
 * hook's job shrank on purpose: one held, unhurried entrance for one
 * screen's worth of content, not five elements racing in together.
 */
export function useAboutReveal(containerRef, reducedMotion) {
  useGsapContext(
    () => {
      if (reducedMotion) {
        gsap.set([".about-eyebrow", ".about-word-inner", ".about-copy"], {
          opacity: 1,
          yPercent: 0,
          y: 0,
          clearProps: "transform",
        });
        return;
      }

      gsap.set(".about-eyebrow", { opacity: 0, y: 14 });
      gsap.set(".about-word-inner", { yPercent: 110 });
      gsap.set(".about-copy", { opacity: 0, y: 16 });

      const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".about-eyebrow", { opacity: 1, y: 0, duration: 0.6, ease })
        .to(".about-word-inner", { yPercent: 0, duration: 0.9, ease, stagger: 0.04 }, "-=0.3")
        .to(".about-copy", { opacity: 1, y: 0, duration: 0.7, ease }, "-=0.5");
    },
    [reducedMotion],
    containerRef
  );
}
