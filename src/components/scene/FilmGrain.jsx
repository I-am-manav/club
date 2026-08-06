import { useId } from "react";

/**
 * The one texture that never turns off. Section-level grain (see
 * Showcase/GrainOverlay) sits on individual plates; this sits over the
 * entire viewport, permanently, at a lower opacity than any single
 * plate's — it's what makes the whole page read as one continuous shot
 * on film stock rather than a stack of separately-rendered screens.
 *
 * Static filter, fixed position, one instance mounted once in
 * CinematicChrome — never re-rendered per scene.
 */
export default function FilmGrain() {
  const filterId = useId().replace(/:/g, "");

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full opacity-[0.035] mix-blend-overlay"
    >
      <filter id={filterId}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} />
    </svg>
  );
}
