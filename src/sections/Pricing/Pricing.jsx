import { useRef } from "react";
import Eyebrow from "../../components/ui/Eyebrow";
import PricingCard from "./PricingCard";
import { PLANS } from "./pricingData";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useSceneExit } from "../../hooks/useSceneExit";
import { usePricingReveal } from "./usePricingReveal";

const HEADLINE_LINES = [
  { text: "Membership,", accent: false },
  { text: "Not A Day Pass", accent: true },
];

// id="membership" — the Hero's "Become a Member" CTA already links to
// #membership; this section is what that anchor has been pointing at.
export default function Pricing() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  usePricingReveal(sectionRef, reducedMotion);
  useSceneExit(sectionRef, reducedMotion);

  const featuredPlan = PLANS.find((p) => p.featured);
  const quietPlans = PLANS.filter((p) => !p.featured);

  return (
    <section
      id="membership"
      ref={sectionRef}
      className="relative overflow-hidden bg-ink px-6 py-36 sm:px-10 sm:py-52 lg:px-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 hidden h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-brass/[0.09] blur-[160px] lg:block"
      />

      <div className="relative mx-auto max-w-2xl">
        <div className="pricing-heading text-center">
          <Eyebrow className="pricing-eyebrow justify-center">Membership</Eyebrow>

          <h2 className="mt-6 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-chalk">
            {HEADLINE_LINES.map((line) => (
              <span
                key={line.text}
                className={`block ${line.accent ? "text-brass-bright italic" : ""}`}
              >
                {line.text}
              </span>
            ))}
          </h2>

          <p className="pricing-copy mt-6 text-base text-chalk/70 sm:text-lg">
            Founding rates are held for members who join before the main
            floor refit.
          </p>
        </div>

        {/* The one dominant shot — everything else in the section is
            quieter than this on purpose. */}
        <div className="mt-20">
          <PricingCard {...featuredPlan} />
        </div>

        {/* The other two tiers exist to be read, not to compete —
            plain rows, no card chrome, well below the featured plan's
            weight. */}
        <div className="mt-16 flex flex-col gap-6">
          {quietPlans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
