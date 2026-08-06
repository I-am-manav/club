import MagneticButton from "../../components/ui/MagneticButton";
import GlassPanel from "../../components/ui/GlassPanel";

/**
 * Two entirely different renders, not one component with a colour swap.
 * A pricing page with three equal boxes is a spec sheet; a pricing page
 * with one lit table and two names on a chalkboard behind it is a shot.
 * The featured tier is the only thing here that gets weight, depth, and
 * a CTA that looks like a decision. The other two are read, not chosen
 * from — quiet enough that they never compete with the one plan most of
 * the room is actually on.
 */
export default function PricingCard({
  name,
  price,
  period,
  description,
  features,
  featured,
  cta,
}) {
  if (!featured) {
    return (
      <div className="pricing-card flex flex-col gap-3 border-t border-chalk/[0.08] pt-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:pt-10">
        <div className="max-w-sm">
          <h3 className="font-display text-xl font-medium text-chalk/80">{name}</h3>
          <p className="mt-1.5 text-sm text-chalk/45">{description}</p>
        </div>
        <div className="flex shrink-0 items-baseline gap-6 sm:flex-col sm:items-end sm:gap-2">
          <p className="font-display text-2xl font-medium text-chalk/70">
            {price}
            <span className="ml-1 font-mono text-[11px] text-chalk/35">{period}</span>
          </p>
          <a
            href="#contact"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-chalk/45 underline decoration-chalk/20 underline-offset-4 transition-colors duration-200 hover:text-brass-bright hover:decoration-brass-bright/50"
          >
            {cta} →
          </a>
        </div>
      </div>
    );
  }

  return (
    <GlassPanel featured className="pricing-card relative flex h-full flex-col p-9 sm:p-12">
      <span className="absolute -top-3 left-9 rounded-full bg-brass px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
        Most Popular
      </span>

      <h3 className="font-display text-3xl font-medium text-chalk sm:text-4xl">{name}</h3>
      <p className="mt-2 text-sm text-chalk/60">{description}</p>

      <p className="mt-9 flex items-baseline gap-1">
        <span className="font-display text-5xl font-medium text-brass-bright sm:text-6xl">
          {price}
        </span>
        <span className="font-mono text-xs text-chalk/50">{period}</span>
      </p>

      <ul className="mt-9 flex-1 space-y-3.5">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-chalk/75">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass-bright" />
            {feature}
          </li>
        ))}
      </ul>

      <MagneticButton className="mt-10 w-full rounded-full bg-brass px-6 py-4 text-center font-body text-sm font-semibold tracking-wide text-ink transition-colors duration-300 hover:bg-brass-bright">
        {cta}
      </MagneticButton>
    </GlassPanel>
  );
}
