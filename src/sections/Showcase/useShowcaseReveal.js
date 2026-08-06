import { gsap } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";

export function useShowcaseReveal(containerRef, reducedMotion) {
  useGsapContext(
    () => {
      if (reducedMotion) {
        gsap.set(
          [".showcase-eyebrow", ".showcase-word-inner", ".showcase-copy"],
          { opacity: 1, yPercent: 0, y: 0, clearProps: "transform" }
        );
        return;
      }

      gsap.set(".showcase-eyebrow", { opacity: 0, y: 14 });
      gsap.set(".showcase-word-inner", { yPercent: 110 });
      gsap.set(".showcase-copy", { opacity: 0, y: 16 });

      const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".showcase-eyebrow", { opacity: 1, y: 0, duration: 0.6, ease })
        .to(".showcase-word-inner", { yPercent: 0, duration: 0.9, ease, stagger: 0.04 }, "-=0.3")
        .to(".showcase-copy", { opacity: 1, y: 0, duration: 0.7, ease }, "-=0.5");
    },
    [reducedMotion],
    containerRef
  );
}
