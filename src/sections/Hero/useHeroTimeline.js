import { useState } from "react";
import { gsap } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";

/**
 * Orchestrates the Hero's entrance:
 *  - DOM: eyebrow → headline word-mask stagger → subheading → CTAs → scroll hint
 *  - 3D: fires `active=true` early in the sequence so the spotlight ramp and
 *    camera dolly (see SpotlightRig/CameraRig) land in roughly the same
 *    beat as the text, instead of a separate, disconnected animation
 *
 * Selector text used inside tweens below is auto-scoped by gsap.context()
 * to `containerRef`, so it can never accidentally touch elements from a
 * later section that reuses the same class names.
 */
export function useHeroTimeline(containerRef, reducedMotion) {
  const [active, setActive] = useState(false);

  useGsapContext(
    () => {
      if (reducedMotion) {
        gsap.set(
          [".hero-eyebrow", ".hero-word-inner", ".hero-sub", ".hero-cta > *", ".hero-scroll-hint"],
          { opacity: 1, yPercent: 0, y: 0, scale: 1, clearProps: "transform" }
        );
        setActive(true);
        return;
      }

      gsap.set(".hero-eyebrow", { opacity: 0, y: 14 });
      gsap.set(".hero-word-inner", { yPercent: 110 });
      gsap.set(".hero-sub", { opacity: 0, y: 16 });
      gsap.set(".hero-cta > *", { opacity: 0, y: 12, scale: 0.96 });
      gsap.set(".hero-scroll-hint", { opacity: 0 });

      const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
      const tl = gsap.timeline({ delay: 0.15 });

      tl.call(() => setActive(true), null, 0.1)
        .to(".hero-eyebrow", { opacity: 1, y: 0, duration: 0.6, ease })
        .to(
          ".hero-word-inner",
          { yPercent: 0, duration: 0.95, ease, stagger: 0.045 },
          "-=0.3"
        )
        .to(".hero-sub", { opacity: 1, y: 0, duration: 0.7, ease }, "-=0.55")
        .to(
          ".hero-cta > *",
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease, stagger: 0.08 },
          "-=0.4"
        )
        .to(".hero-scroll-hint", { opacity: 1, duration: 0.6, ease }, "-=0.2");
    },
    [reducedMotion],
    containerRef
  );

  return active;
}
