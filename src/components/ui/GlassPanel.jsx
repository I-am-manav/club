/**
 * Shared glass-card surface for everything below the Hero: About's stat
 * tiles, Facility cards, Pricing cards. One recipe (translucent fill +
 * hairline border + backdrop blur) kept in one place so the "premium dark
 * glass" language reads as consistent instead of each section rolling its
 * own opacity/blur values.
 *
 * `featured` swaps the neutral chalk-tinted glass for a faint brass tint —
 * used by Pricing's highlighted tier.
 *
 * Deliberately style-only: this component never receives GSAP-animated
 * transform props itself, so sections are free to tween opacity/y/scale on
 * it directly (see useFacilitiesReveal / usePricingReveal) without a second
 * component fighting for the same `transform` channel.
 */
export default function GlassPanel({
  as: Tag = "div",
  featured = false,
  className = "",
  children,
  ...props
}) {
  return (
    <Tag
      className={`relative rounded-3xl border backdrop-blur-xl ${
        featured
          ? "border-brass-bright/40 bg-brass/[0.07]"
          : "border-chalk/10 bg-chalk/[0.04]"
      } shadow-[inset_0_1px_0_0_rgba(237,237,234,0.06)] ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
