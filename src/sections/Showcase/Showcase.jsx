import { useRef } from "react";
import Eyebrow from "../../components/ui/Eyebrow";
import FocusSequence from "../../components/scene/FocusSequence";
import GrainOverlay from "./GrainOverlay";
import { SHOWCASE_PLATES } from "./showcaseData";
import { splitWords } from "../Hero/splitWords";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useSceneExit } from "../../hooks/useSceneExit";
import { useShowcaseReveal } from "./useShowcaseReveal";

const HEADLINE_LINES = [
  { text: "Light, Felt,", accent: false },
  { text: "And Brass", accent: true },
];

/**
 * What used to be a four-plate grid — every material study visible and
 * competing for attention at once — is now one full-bleed plate per
 * screen. This is closer to what the section title actually describes:
 * not a gallery you scan, but a close-up you're held on, then the next
 * one. Felt, then rail, then chalk, then the room — in that order, one
 * frame at a time.
 */
export default function Showcase() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useShowcaseReveal(sectionRef, reducedMotion);
  useSceneExit(sectionRef, reducedMotion);

  return (
    <section id="showcase" ref={sectionRef} className="relative overflow-hidden bg-smoke">
      <div className="relative flex h-[100svh] w-full items-center justify-center px-6 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="showcase-eyebrow justify-center">The Room</Eyebrow>

          <h2
            aria-label="Light, felt, and brass"
            className="mt-8 font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-chalk"
          >
            {HEADLINE_LINES.map((line) => (
              <span key={line.text} aria-hidden="true" className="block">
                {splitWords(line.text).map(({ key, word }) => (
                  <span key={key} className="word-mask mr-[0.2em]">
                    <span
                      className={`showcase-word-inner inline-block will-change-transform ${
                        line.accent ? "text-brass-bright italic" : ""
                      }`}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h2>

          <p className="showcase-copy mx-auto mt-6 max-w-md text-base text-chalk/60 sm:text-lg">
            The details that don&rsquo;t make it into a spec sheet.
          </p>
        </div>
      </div>

      <FocusSequence
        items={SHOWCASE_PLATES}
        className="bg-ink"
        renderItem={(plate) => (
          <div className="relative h-full w-full">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: plate.gradient }}
            />
            <GrainOverlay />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/10" />
            <div className="absolute inset-x-0 bottom-0 px-6 pb-14 sm:px-10 sm:pb-20 lg:px-20">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brass-bright sm:text-xs">
                {plate.label}
              </p>
              <p className="mt-3 font-display text-3xl italic text-chalk sm:text-5xl">
                {plate.title}
              </p>
              <p className="mt-2 max-w-md text-sm text-chalk/60 sm:text-base">
                {plate.description}
              </p>
            </div>
          </div>
        )}
      />
    </section>
  );
}
