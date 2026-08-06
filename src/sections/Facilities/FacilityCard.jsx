import GlassPanel from "../../components/ui/GlassPanel";

/**
 * Hover treatment here is colour-only (border + metric colour), never a
 * transform. useFacilitiesReveal already owns the `transform` channel on
 * `.facility-card` for the scroll-in animation, and GSAP's inline
 * transform on that element would silently beat any `hover:-translate-y-*`
 * / `hover:scale-*` utility class in the cascade — inline styles win over
 * classes regardless of pseudo-state. Keep hover to colours to sidestep
 * that trap entirely.
 */
export default function FacilityCard({ metric, metricLabel, title, description, specs }) {
  return (
    <GlassPanel className="facility-card group p-8 transition-colors duration-500 hover:border-brass-bright/30 sm:p-10">
      <p className="flex items-baseline gap-2">
        <span className="font-display text-3xl font-medium text-brass-bright transition-colors duration-500 sm:text-4xl">
          {metric}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-chalk/50">
          {metricLabel}
        </span>
      </p>

      <h3 className="mt-5 font-display text-2xl font-medium text-chalk sm:text-3xl">
        {title}
      </h3>
      <p className="mt-3 max-w-sm text-sm text-chalk/65 sm:text-base">{description}</p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {specs.map((spec) => (
          <li
            key={spec}
            className="rounded-full border border-chalk/10 bg-chalk/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-chalk/55"
          >
            {spec}
          </li>
        ))}
      </ul>
    </GlassPanel>
  );
}
