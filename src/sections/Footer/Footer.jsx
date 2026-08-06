import { useRef } from "react";
import MagneticButton from "../../components/ui/MagneticButton";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useFooterReveal } from "./useFooterReveal";

const NAV_COLS = [
  {
    heading: "The Club",
    links: [
      { label: "About", href: "#about" },
      { label: "Tables & Facilities", href: "#facilities" },
      { label: "Membership", href: "#membership" },
      { label: "Events", href: "#events" },
    ],
  },
  {
    heading: "Membership",
    links: [
      { label: "Social Plan", href: "#membership" },
      { label: "Player Plan", href: "#membership" },
      { label: "Master Plan", href: "#membership" },
      { label: "Corporate Hire", href: "#contact" },
    ],
  },
  {
    heading: "Visit",
    links: [
      { label: "Book a Table", href: "#book" },
      { label: "Get in Touch", href: "#contact" },
      { label: "Find Us on Maps", href: "https://maps.google.com/?q=Spon+Street+Coventry", external: true },
      { label: "Call: 024 7600 0000", href: "tel:02476000000" },
    ],
  },
];

const SOCIAL = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const footerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const year = new Date().getFullYear();

  useFooterReveal(footerRef, reducedMotion);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-smoke px-6 pt-20 pb-10 sm:px-10 lg:px-20"
    >
      {/* Top rule */}
      <div className="absolute inset-x-0 top-0 h-px bg-chalk/[0.07]" />

      {/* Ambient deep glow — just ink-coloured enough to blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink/80 to-transparent"
      />

      <div className="relative mx-auto max-w-6xl">

        {/* Large wordmark — the typographic anchor */}
        <p
          className="footer-wordmark select-none font-display text-[clamp(3.5rem,10vw,8rem)] font-medium leading-none tracking-[-0.03em] text-chalk/[0.06] sm:text-[clamp(4rem,12vw,10rem)]"
          aria-hidden="true"
        >
          The Cue Club
        </p>

        {/* Divider */}
        <div className="mt-12 h-px w-full bg-chalk/[0.07]" />

        {/* Nav columns + CTA block */}
        <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
          {NAV_COLS.map((col) => (
            <div key={col.heading} className="footer-col">
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-chalk/35">
                {col.heading}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-sm text-chalk/55 transition-colors duration-200 hover:text-brass-bright"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CTA column */}
          <div className="footer-col flex flex-col gap-5 lg:items-start">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-chalk/35">
              Join the Club
            </p>
            <MagneticButton
              as="a"
              href="#membership"
              className="inline-block rounded-full bg-brass px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-ink transition-colors duration-300 hover:bg-brass-bright"
            >
              Become a Member
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#book"
              className="inline-block rounded-full border border-chalk/20 px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-chalk transition-colors duration-300 hover:border-brass-bright hover:text-brass-bright"
            >
              Book a Table
            </MagneticButton>

            {/* Social icons */}
            <div className="mt-2 flex items-center gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-chalk/10 text-chalk/40 transition-all duration-200 hover:border-brass/40 hover:text-brass-bright"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-14 h-px w-full bg-chalk/[0.07]" />

        {/* Legal strip */}
        <div className="footer-legal mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk/25">
            © {year} The Cue Club Coventry. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms & Conditions", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-chalk/25 transition-colors duration-200 hover:text-chalk/50"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
