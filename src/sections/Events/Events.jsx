import { useRef } from "react";
import Eyebrow from "../../components/ui/Eyebrow";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useSceneExit } from "../../hooks/useSceneExit";
import { useEventsReveal } from "./useEventsReveal";
import EventCard from "./EventCard";
import { EVENTS } from "./eventsData";

const HEADLINE_LINES = [
  { text: "On The Calendar,", accent: false },
  { text: "Worth Showing Up", accent: true },
];

export default function Events() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEventsReveal(sectionRef, reducedMotion);
  useSceneExit(sectionRef, reducedMotion);

  return (
    <section
      id="events"
      ref={sectionRef}
      className="relative overflow-hidden bg-ink px-6 py-36 sm:px-10 sm:py-52 lg:px-20"
    >
      <div className="relative mx-auto max-w-3xl">
        {/* Heading block — plain fade, no word-mask. This is a calendar,
            not a scene; it shouldn't perform the same entrance as the
            Hero or Showcase. */}
        <div>
          <Eyebrow className="events-eyebrow">Events &amp; Tournaments</Eyebrow>

          <h2 className="mt-6 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-chalk">
            {HEADLINE_LINES.map((line) => (
              <span
                key={line.text}
                className={`events-heading-line block ${line.accent ? "text-brass-bright italic" : ""}`}
              >
                {line.text}
              </span>
            ))}
          </h2>

          <p className="events-copy mt-6 max-w-md text-base text-chalk/70 sm:text-lg">
            Weekly fixtures, ranked tournaments, coaching clinics, and the two
            flagship weekends the calendar is built around. Members receive
            priority entry windows and reduced entry fees across all events.
          </p>
        </div>

        {/* The list itself — one hairline rule per event, nothing
            boxed. */}
        <div className="mt-20 border-b border-chalk/[0.08]">
          {EVENTS.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-12 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/35">
          Full events calendar available to members at the bar
        </p>
      </div>
    </section>
  );
}
