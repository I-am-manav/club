import { useId } from "react";

/**
 * A subtle noise texture layered at low opacity over each Showcase
 * plate's gradient — the difference between a gradient reading as a flat
 * CSS blob and reading as an actual material surface. Static filter, so
 * the browser rasterizes it once rather than recomputing per frame.
 */
export default function GrainOverlay() {
  const filterId = useId().replace(/:/g, "");

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05] mix-blend-overlay"
    >
      <filter id={filterId}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} />
    </svg>
  );
}
