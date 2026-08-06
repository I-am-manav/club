import { useRef, useState } from "react";
import Eyebrow from "../../components/ui/Eyebrow";
import MagneticButton from "../../components/ui/MagneticButton";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useSceneExit } from "../../hooks/useSceneExit";
import { useContactReveal } from "./useContactReveal";

const HEADLINE_LINES = [
  { text: "Find Us,", accent: false },
  { text: "Come In", accent: true },
];

const INFO = [
  {
    label: "Address",
    lines: ["The Cue Club Coventry", "12 Spon Street, Coventry CV1 3BA"],
    href: "https://maps.google.com/?q=Spon+Street+Coventry",
    linkText: "Open in Maps →",
  },
  {
    label: "Opening Hours",
    lines: [
      "Mon – Thu  2 pm – 12 am",
      "Fri – Sat  12 pm – 2 am",
      "Sunday  12 pm – 11 pm",
    ],
  },
  {
    label: "Phone",
    lines: ["024 7600 0000"],
    href: "tel:02476000000",
    linkText: "Call now →",
  },
  {
    label: "Email",
    lines: ["hello@cueclubcoventry.co.uk"],
    href: "mailto:hello@cueclubcoventry.co.uk",
    linkText: "Send an email →",
  },
];

const SUBJECTS = [
  "Membership Enquiry",
  "Table Booking",
  "Private Hire",
  "Tournament Registration",
  "Coaching",
  "Other",
];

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

/**
 * Deliberately the quietest section in the film. Booking is the
 * decision; this is just how you reach someone if it doesn't fit a
 * form. Smaller heading, no ambient glow, no card — it should feel like
 * the lights are coming up gently at the end of the scene, not another
 * pitch.
 */
export default function Contact() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [sent, setSent] = useState(false);

  useContactReveal(sectionRef, reducedMotion);
  useSceneExit(sectionRef, reducedMotion);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-ink px-6 py-32 sm:px-10 sm:py-44 lg:px-20"
    >
      <div className="relative mx-auto grid max-w-5xl gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

        {/* Left: heading + venue info — plain text, no card, no glow. */}
        <div>
          <Eyebrow className="contact-eyebrow">Contact</Eyebrow>

          <h2 className="mt-6 font-display text-[clamp(1.85rem,3.6vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em] text-chalk">
            {HEADLINE_LINES.map((line) => (
              <span
                key={line.text}
                className={`contact-heading-line block ${line.accent ? "text-brass-bright italic" : ""}`}
              >
                {line.text}
              </span>
            ))}
          </h2>

          <p className="contact-copy mt-6 max-w-md text-base text-chalk/70 sm:text-lg">
            We're in the heart of Spon Street. Walk-ins are welcome during
            all opening hours; table bookings and membership enquiries can
            be handled by message or phone.
          </p>

          <div className="mt-10 flex flex-col gap-7">
            {INFO.map((item) => (
              <div key={item.label} className="contact-info-item">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk/40">
                  {item.label}
                </p>
                {item.lines.map((line) => (
                  <p key={line} className="text-sm text-chalk/75 leading-relaxed">
                    {line}
                  </p>
                ))}
                {item.href && (
                  <a
                    href={item.href}
                    className="mt-1.5 inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-brass transition-colors duration-200 hover:text-brass-bright"
                  >
                    {item.linkText}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: the message form — unboxed, revealed as one block. */}
        <div className="contact-panel">
          {sent ? (
            <div className="flex flex-col items-start gap-5 py-4 text-left">
              <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-brass-bright" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              <h3 className="font-display text-2xl font-medium text-chalk">
                Message Sent
              </h3>
              <p className="max-w-xs text-sm text-chalk/60">
                We'll be in touch within one working day. If it's urgent,
                give us a call — we're usually at the bar.
              </p>
              <MagneticButton
                onClick={() => setSent(false)}
                className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-chalk/50 underline decoration-chalk/20 underline-offset-4 transition-colors duration-300 hover:text-brass-bright hover:decoration-brass-bright/50"
              >
                Send Another Message
              </MagneticButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <FieldLabel>Name</FieldLabel>
                  <input required type="text" autoComplete="name" placeholder="James Ward" className={inputCls} />
                </div>
                <div>
                  <FieldLabel>Email</FieldLabel>
                  <input required type="email" autoComplete="email" placeholder="james@example.com" className={inputCls} />
                </div>
              </div>

              <div>
                <FieldLabel>Phone (optional)</FieldLabel>
                <input type="tel" autoComplete="tel" placeholder="+44 7700 900 000" className={inputCls} />
              </div>

              <div className="relative">
                <FieldLabel>Subject</FieldLabel>
                <div className="relative">
                  <select required defaultValue="" className={selectCls}>
                    <option value="" disabled>Select a subject…</option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s.toLowerCase().replace(/\s+/g, "-")} className="bg-smoke text-chalk">
                        {s}
                      </option>
                    ))}
                  </select>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-chalk/40">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6l4 4 4-4" />
                  </svg>
                </div>
              </div>

              <div>
                <FieldLabel>Message</FieldLabel>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us what you need…"
                  className={inputCls + " resize-none"}
                />
              </div>

              <MagneticButton
                type="submit"
                className="mt-1 w-full rounded-full border border-chalk/25 px-8 py-4 font-body text-sm font-semibold tracking-wide text-chalk transition-colors duration-300 hover:border-brass-bright hover:text-brass-bright sm:w-auto"
              >
                Send Message
              </MagneticButton>

              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-chalk/30">
                Typically replied within one working day
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
