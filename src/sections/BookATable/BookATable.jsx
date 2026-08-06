import { useRef, useState } from "react";
import Eyebrow from "../../components/ui/Eyebrow";
import MagneticButton from "../../components/ui/MagneticButton";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useSceneExit } from "../../hooks/useSceneExit";
import { useBookReveal } from "./useBookReveal";

const HEADLINE_LINES = [
  { text: "Your Table,", accent: false },
  { text: "Reserved", accent: true },
];

const TABLE_OPTIONS = [
  { value: "pool-any", label: "Pool — Any Table" },
  { value: "pool-1", label: "Pool — Table 1 (Tournament)" },
  { value: "pool-2", label: "Pool — Table 2 (Tournament)" },
  { value: "snooker-a", label: "Snooker — Table A" },
  { value: "snooker-b", label: "Snooker — Table B" },
];

const DURATION_OPTIONS = [
  { value: "1h", label: "1 Hour" },
  { value: "2h", label: "2 Hours" },
  { value: "3h", label: "3 Hours" },
  { value: "open", label: "Open Ended" },
];

/**
 * Underline fields, no boxes, no glass, no backdrop-blur — the booking
 * form is meant to read like a reservation ledger, not a UI kit demo.
 * One rule per field, transparent background, brass on focus. This is
 * the single clearest way to stop the form from looking like every
 * other contact form on the internet.
 */
const inputCls =
  "w-full border-b border-chalk/15 bg-transparent px-0 py-3.5 font-body text-base text-chalk placeholder-chalk/30 transition-colors duration-300 focus:border-brass focus:outline-none";

const selectCls =
  "w-full appearance-none border-b border-chalk/15 bg-transparent px-0 py-3.5 font-body text-base text-chalk transition-colors duration-300 focus:border-brass focus:outline-none";

function FieldLabel({ children }) {
  return (
    <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-chalk/40">
      {children}
    </p>
  );
}

export default function BookATable() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);
  const [duration, setDuration] = useState("2h");

  useBookReveal(sectionRef, reducedMotion);
  useSceneExit(sectionRef, reducedMotion);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="book"
      ref={sectionRef}
      className="relative overflow-hidden bg-ink px-6 py-36 sm:px-10 sm:py-52 lg:px-20"
    >
      <div className="relative mx-auto max-w-5xl">
        {/* The statement — held alone, full width, the one thing the
            visitor reads before anything functional appears. */}
        <div className="mx-auto max-w-xl text-center">
          <Eyebrow className="book-eyebrow justify-center">Book a Table</Eyebrow>

          <h2 className="mt-6 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-chalk">
            {HEADLINE_LINES.map((line) => (
              <span
                key={line.text}
                className={`book-heading-line block ${line.accent ? "text-brass-bright italic" : ""}`}
              >
                {line.text}
              </span>
            ))}
          </h2>

          <p className="book-copy mt-6 text-base text-chalk/70 sm:text-lg">
            Members may reserve any table up to seven days ahead. Non-members
            can book pool tables during off-peak hours with a valid guest pass.
          </p>
        </div>

        {/* A quiet rule separates the statement from the ledger below —
            the scene changes register here, from words to a form. */}
        <div className="book-copy mx-auto mt-16 h-px w-full max-w-3xl bg-chalk/[0.08]" />

        <div className="mx-auto mt-16 grid max-w-3xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left: the practical facts, plain text, no icons, no card. */}
          <ul className="book-copy space-y-6">
            {[
              ["Pool Tables", "Bookable in 1–3 h blocks, open-ended subject to availability"],
              ["Snooker Tables", "Minimum 1.5 h, maximum 3 h per session"],
              ["Cancellation", "Free up to 2 h before the session start"],
            ].map(([label, detail]) => (
              <li key={label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-chalk/35">
                  {label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-chalk/60">{detail}</p>
              </li>
            ))}
            <li className="pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-chalk/35">
              Bookings confirmed by phone within 30 minutes
            </li>
          </ul>

          {/* Right: the form itself — unboxed, on the same plane as the
              page, revealed as one block rather than field-by-field. */}
          <div className="book-panel">
            {submitted ? (
              <div className="flex flex-col items-start gap-5 py-4 text-left">
                <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-brass-bright" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <h3 className="font-display text-2xl font-medium text-chalk">
                  Request Received
                </h3>
                <p className="max-w-xs text-sm text-chalk/60">
                  We'll call to confirm your booking within 30 minutes during
                  opening hours. See you at the table.
                </p>
                <MagneticButton
                  onClick={() => setSubmitted(false)}
                  className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-chalk/50 underline decoration-chalk/20 underline-offset-4 transition-colors duration-300 hover:text-brass-bright hover:decoration-brass-bright/50"
                >
                  Make Another Booking
                </MagneticButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                <div>
                  <FieldLabel>Full Name</FieldLabel>
                  <input required type="text" autoComplete="name" placeholder="James Ward" className={inputCls} />
                </div>

                <div>
                  <FieldLabel>Phone Number</FieldLabel>
                  <input required type="tel" autoComplete="tel" placeholder="+44 7700 900 000" className={inputCls} />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <FieldLabel>Date</FieldLabel>
                    <input required type="date" className={inputCls + " [color-scheme:dark]"} />
                  </div>
                  <div>
                    <FieldLabel>Time</FieldLabel>
                    <input required type="time" className={inputCls + " [color-scheme:dark]"} />
                  </div>
                </div>

                <div className="relative">
                  <FieldLabel>Table Preference</FieldLabel>
                  <div className="relative">
                    <select required defaultValue="" className={selectCls}>
                      <option value="" disabled>Select a table…</option>
                      {TABLE_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value} className="bg-smoke text-chalk">
                          {o.label}
                        </option>
                      ))}
                    </select>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-chalk/40"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6l4 4 4-4" />
                    </svg>
                  </div>
                </div>

                {/* Duration — a plain typographic toggle, no boxes. */}
                <div>
                  <FieldLabel>Session Length</FieldLabel>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-chalk/15 pb-3.5">
                    {DURATION_OPTIONS.map((o) => (
                      <button
                        key={o.value}
                        type="button"
                        onClick={() => setDuration(o.value)}
                        className={`font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-200 ${
                          duration === o.value ? "text-brass-bright" : "text-chalk/40 hover:text-chalk/70"
                        }`}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <FieldLabel>Notes (optional)</FieldLabel>
                  <textarea
                    rows={2}
                    placeholder="Cue hire, guest passes, coaching request…"
                    className={inputCls + " resize-none"}
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="mt-2 w-full rounded-full bg-brass px-8 py-4 font-body text-sm font-semibold tracking-wide text-ink transition-colors duration-300 hover:bg-brass-bright"
                >
                  Request Booking
                </MagneticButton>

                <p className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-chalk/30">
                  Members only · Guest bookings via the bar
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
