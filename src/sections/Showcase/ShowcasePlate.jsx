import { useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useGsapContext } from "../../hooks/useGsapContext";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import GlassPanel from "../../components/ui/GlassPanel";
import GrainOverlay from "./GrainOverlay";

/**
 * One editorial plate in the Showcase gallery. Three transform layers,
 * deliberately kept on separate elements so none of them fight for the
 * same node's `transform` (see GlassPanel's doc comment on that trap):
 *   - .showcase-frame  (this component's root) — static, clips overflow,
 *     fades/rises in once on scroll
 *   - the parallax layer — GSAP scrub-tweened `y`, tied to this plate's
 *     own scroll position, oversized so the clip never shows a gap
 *   - .showcase-media  — CSS-only `scale` on `:hover`, the zoom
 */
export default function ShowcasePlate({
  label,
  title,
  description,
  gradient,
  aspect = "aspect-[4/3]",
  className = "",
}) {
  const frameRef = useRef(null);
  const parallaxRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    () => {
      const plate = frameRef.current;
      const parallaxLayer = parallaxRef.current;
      if (!plate || !parallaxLayer) return;

      if (reducedMotion) {
        gsap.set(plate, { opacity: 1, y: 0 });
        gsap.set(parallaxLayer, { yPercent: 0 });
        return;
      }

      gsap.set(plate, { opacity: 0, y: 40 });
      gsap.to(plate, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        scrollTrigger: {
          trigger: plate,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.fromTo(
        parallaxLayer,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: plate,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    },
    [reducedMotion],
    frameRef
  );

  return (
    <figure
      ref={frameRef}
      className={`showcase-frame group relative overflow-hidden rounded-[2rem] border border-chalk/10 ${aspect} ${className}`}
    >
      <div ref={parallaxRef} className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">
        <div
          className="showcase-media absolute inset-0 scale-110 transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.18]"
          style={{ backgroundImage: gradient }}
        />
        <GrainOverlay />
      </div>

      <figcaption className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
        <GlassPanel className="pointer-events-auto inline-flex max-w-sm flex-col gap-1 p-5 sm:p-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass">{label}</span>
          <span className="font-display text-lg font-medium text-chalk sm:text-xl">{title}</span>
          <span className="text-xs text-chalk/60 sm:text-sm">{description}</span>
        </GlassPanel>
      </figcaption>
    </figure>
  );
}
