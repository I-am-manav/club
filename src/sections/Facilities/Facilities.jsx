import { useRef } from "react";
import Eyebrow from "../../components/ui/Eyebrow";
import FocusSequence from "../../components/scene/FocusSequence";
import { FACILITIES } from "./facilitiesData";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useSceneExit } from "../../hooks/useSceneExit";
import { useFacilitiesReveal } from "./useFacilitiesReveal";

const HEADLINE_LINES = [
  { text: "Four Games,", accent: false },
  { text: "One Standard", accent: true },
];

/**
 * The two-column card grid used to put all four games in front of the
 * visitor at once, competing for the same screen. Now it's a single
 * standing shot per game — the metric first (a spec, not a badge), the
 * name of the game second, everything else quiet underneath. Four
 * screens, four games, nothing shared between them but the room.
 */
export default function Facilities() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useFacilitiesReveal(sectionRef, reducedMotion);
  useSceneExit(sectionRef, reducedMotion);

  return (
    <section id="facilities" ref={sectionRef} className="relative bg-smoke">
      <div className="relative flex h-[100svh] w-full items-center justify-center px-6 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="facilities-eyebrow justify-center">Tables &amp; Facilities</Eyebrow>

          <h2 className="mt-8 font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-chalk">
            {HEADLINE_LINES.map((line) => (
              <span
                key={line.text}
                className={`block ${line.accent ? "text-brass-bright italic" : ""}`}
              >
                {line.text}
              </span>
            ))}
          </h2>

          <p className="facilities-copy mx-auto mt-6 max-w-md text-base text-chalk/60 sm:text-lg">
            Every surface fitted to a tournament standard, not a pub with
            tables in it.
          </p>
        </div>
      </div>

      <FocusSequence
        items={FACILITIES}
        className="bg-smoke"
        renderItem={(facility) => (
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass sm:text-sm">
              {facility.metricLabel}
            </p>
            <p className="mt-4 font-display text-[clamp(3.5rem,11vw,7.5rem)] font-medium leading-none text-brass-bright">
              {facility.metric}
            </p>
            <p className="mt-6 font-display text-2xl italic text-chalk sm:text-4xl">
              {facility.title}
            </p>
            <p className="mx-auto mt-4 max-w-sm text-sm text-chalk/60 sm:text-base">
              {facility.description}
            </p>
          </div>
        )}
      />
    </section>
  );
}
