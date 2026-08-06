import { useRef, useState, useEffect } from "react";
import HeroCanvas from "../../scenes/hero/HeroCanvas";
import MagneticButton from "../../components/ui/MagneticButton";
import { useHeroTimeline } from "./useHeroTimeline";
import { splitWords } from "./splitWords";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { gsap } from "../../lib/gsap";

const HEADLINE_LINES = [
  { text: "Under One Light,", accent: false },
  { text: "Every Game Begins", accent: true },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroVisible(entry.isIntersecting);
      },
      {
        threshold: 0.15,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);
  const tiltRef = useRef(null);
  const quickRotX = useRef(null);
  const quickRotY = useRef(null);

  const reducedMotion = useReducedMotion();
  const isCoarsePointer = useMediaQuery("(pointer: coarse)");
  const lowPower = useMediaQuery("(max-width: 768px)");

  const active = useHeroTimeline(sectionRef, reducedMotion);

  // A very small perspective tilt on the text block, tied to the cursor —
  // the DOM-side half of the "mouse interaction" requirement, the 3D-side
  // half lives in CueBall/SpotlightRig/CameraRig. Skipped on touch, where
  // there's no hover to react to, and under reduced-motion.
  const handlePointerMove = (e) => {
    if (reducedMotion || isCoarsePointer || !tiltRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    quickRotY.current ??= gsap.quickTo(tiltRef.current, "rotateY", {
      duration: 0.6,
      ease: "power3.out",
    });
    quickRotX.current ??= gsap.quickTo(tiltRef.current, "rotateX", {
      duration: 0.6,
      ease: "power3.out",
    });

    quickRotY.current(relX * 5);
    quickRotX.current(relY * -5);
  };

  const handlePointerLeave = () => {
    quickRotX.current?.(0);
    quickRotY.current?.(0);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-[100svh] w-full overflow-hidden bg-ink"
    >
      {/* 3D background layer. pointer-events stay enabled here so R3F's
          own pointer tracking (used by CueBall/SpotlightRig/CameraRig)
          keeps working underneath the DOM content above it. */}
      <div className="absolute inset-0">
        {heroVisible && (
          <HeroCanvas active={active} reducedMotion={reducedMotion} lowPower={lowPower} />
        )}
      </div>

      {/* Legibility gradient so headline/body text holds up regardless of
          what's happening in the scene behind it. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/50" />

      {/* DOM content layer. pointer-events-none so mouse movement passes
          through to the canvas for the 3D parallax; interactive children
          opt back in individually. */}
      <div className="relative z-10 flex h-full flex-col justify-center px-6 pointer-events-none sm:px-10 lg:px-20 [perspective:1400px]">
        <div
          ref={tiltRef}
          className="max-w-3xl [transform-style:preserve-3d] pointer-events-auto"
        >
          <p className="hero-eyebrow flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-brass sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass-bright opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brass-bright" />
            </span>
            Private Members&rsquo; Club — Coventry · Open Now
          </p>

          <h1
            aria-label="Under one light, every game begins"
            className="mt-6 font-display text-[clamp(2.75rem,6vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.02em] text-chalk"
          >
            {HEADLINE_LINES.map((line) => (
              <span key={line.text} aria-hidden="true" className="block">
                {splitWords(line.text).map(({ key, word }) => (
                  <span key={key} className="word-mask mr-[0.22em]">
                    <span
                      className={`hero-word-inner inline-block will-change-transform ${line.accent ? "text-brass-bright italic" : ""
                        }`}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="hero-sub mt-6 max-w-xl text-base text-chalk/70 sm:text-lg">
            Ten championship pool tables. Two match-grade snooker tables.
            Darts, poker, and a room built for the game.
          </p>

          <div className="hero-cta mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              className="rounded-full bg-brass px-8 py-4 font-body text-sm font-semibold tracking-wide text-ink transition-colors duration-300 hover:bg-brass-bright"
            >
              Book a Table
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#membership"
              className="rounded-full border border-chalk/25 px-8 py-4 font-body text-sm font-semibold tracking-wide text-chalk transition-colors duration-300 hover:border-brass-bright hover:text-brass-bright"
            >
              Become a Member
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint pointer-events-none absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3 text-chalk/50">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-10 w-px overflow-hidden bg-chalk/20">
          <span className="block h-full w-full origin-top animate-scroll-line bg-brass-bright" />
        </span>
      </div>
    </section>
  );
}
