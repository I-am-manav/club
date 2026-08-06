import { useRef } from "react";
import Eyebrow from "../../components/ui/Eyebrow";
import FocusSequence from "../../components/scene/FocusSequence";
import { splitWords } from "../Hero/splitWords";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useSceneExit } from "../../hooks/useSceneExit";
import { useAboutReveal } from "./useAboutReveal";

const HEADLINE_LINES = [
  { text: "A Room Built", accent: false },
  { text: "Around The Game", accent: true },
];

// Real, specific numbers rather than generic marketing stats — each one
// gets a full screen alone, so it has to earn that screen on its own.
const STATS = [
  { value: "10", label: "Championship Pool Tables" },
  { value: "2", label: "Match-Grade Snooker Tables" },
  { value: "Est. 2016", label: "Serving Coventry Players" },
  { value: "900+", label: "Private Members" },
];

/**
 * Two scenes, not one section. The statement (headline + one line) gets
 * the screen to itself first — nothing competing with it, no stat grid
 * pulling the eye sideways. Only once that's landed does the sequence of
 * numbers begin, one at a time, each held long enough to actually read
 * as a fact about the room rather than a badge in a grid.
 */
export default function About() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useAboutReveal(sectionRef, reducedMotion);
  useSceneExit(sectionRef, reducedMotion);

  return (
    <section id="about" ref={sectionRef} className="relative overflow-hidden bg-ink">
      {/* Ambient felt-green glow — the DOM section's quiet nod to the
          Hero's single-light-source mood, without spending a WebGL
          context on it. Desktop-only: cheap decoration is still
          decoration, and small screens don't need it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 hidden h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-baize/25 blur-[140px] lg:block"
      />

      {/* Scene 1 — the statement, alone. */}
      <div className="relative flex h-[100svh] w-full items-center justify-center px-6 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow className="about-eyebrow justify-center">About The Club</Eyebrow>

          <h2
            aria-label="A room built around the game"
            className="mt-8 font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-chalk"
          >
            {HEADLINE_LINES.map((line) => (
              <span key={line.text} aria-hidden="true" className="block">
                {splitWords(line.text).map(({ key, word }) => (
                  <span key={key} className="word-mask mr-[0.2em]">
                    <span
                      className={`about-word-inner inline-block will-change-transform ${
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

          <p className="about-copy mx-auto mt-8 max-w-xl text-base text-chalk/60 sm:text-lg">
            It isn&rsquo;t a bar with tables in the corner. It&rsquo;s built the
            other way around.
          </p>
        </div>
      </div>

      {/* Scene 2 — the numbers, one at a time. */}
      <FocusSequence
        items={STATS}
        className="bg-ink"
        renderItem={(stat) => (
          <div className="text-center">
            <p className="font-display text-[clamp(4rem,14vw,10rem)] font-medium leading-none text-brass-bright">
              {stat.value}
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.3em] text-chalk/50 sm:text-sm">
              {stat.label}
            </p>
          </div>
        )}
      />
    </section>
  );
}
