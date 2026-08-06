import { useRef } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useSceneTitleTimeline } from "./useSceneTitleTimeline";

const TONES = {
  ink: "from-ink via-ink to-smoke",
  baize: "from-ink via-baize/25 to-ink",
  brass: "from-ink via-leather/20 to-ink",
};

/**
 * A beat, not a section. No headline/body/CTA scaffolding — one short
 * line, set huge, held on screen, then pushed through. This is what
 * turns "the visitor scrolls from About to Facilities" into "the
 * visitor walks toward the tables and the lights come up" — the
 * narrative the sections themselves don't (and shouldn't) carry.
 *
 * `kicker` is the single word or short phrase read like a shot number
 * ("SCENE 02"), `lines` is 1–2 short phrases rendered at display scale,
 * `sub` is one quiet line underneath, optional.
 */
export default function SceneTitle({ kicker, lines, sub, tone = "ink" }) {
  const wrapperRef = useRef(null);
  const pinRef = useRef(null);
  const textRef = useRef(null);
  const plateRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useSceneTitleTimeline(wrapperRef, pinRef, textRef, plateRef, reducedMotion);

  return (
    <div ref={wrapperRef} className={reducedMotion ? "relative" : "relative h-[100svh]"}>
      <div
        ref={pinRef}
        className={`relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-ink ${
          reducedMotion ? "py-28" : ""
        }`}
      >
        <div
          ref={plateRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${TONES[tone]}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-ink)_78%)]"
        />

        <div
          ref={textRef}
          className="relative z-10 mx-auto max-w-4xl px-6 text-center will-change-transform"
        >
          {kicker && (
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.4em] text-brass sm:text-sm">
              {kicker}
            </p>
          )}
          <p className="font-display text-[clamp(2rem,6.5vw,5.5rem)] font-medium italic leading-[1.05] tracking-[-0.01em] text-chalk">
            {lines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </p>
          {sub && (
            <p className="mt-6 font-body text-sm text-chalk/50 sm:text-base">{sub}</p>
          )}
        </div>
      </div>
    </div>
  );
}
