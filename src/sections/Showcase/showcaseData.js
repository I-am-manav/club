/**
 * Each plate is a layered CSS gradient "material study" rather than a
 * photograph — same reasoning as HeroTable's primitive stand-in and
 * Contact's LocationGlyph: no licensing risk, zero image payload, and it
 * keeps the whole gallery on the site's own warm/dark palette instead of
 * whatever a stock photo happens to be lit like. Swap `gradient` for a
 * real `backgroundImage: url(...)` once venue photography exists — the
 * plate/parallax/caption machinery in ShowcasePlate.jsx needs no changes.
 */
export const SHOWCASE_PLATES = [
  {
    id: "felt",
    label: "Material Study — 01",
    title: "The Felt",
    description: "Strachan baize under a raking light, straight off the roll.",
    gradient:
      "radial-gradient(120% 90% at 30% 20%, rgba(232,201,122,0.16), transparent 55%), linear-gradient(135deg, #123f2f 0%, #0f3d2e 45%, #0a2a20 100%)",
    aspect: "aspect-[16/11]",
    span: "lg:col-span-8",
  },
  {
    id: "rail",
    label: "Material Study — 02",
    title: "The Rail",
    description: "Brass cushion trim, polished by a decade of long shots.",
    gradient:
      "radial-gradient(80% 60% at 70% 30%, rgba(255,244,221,0.25), transparent 60%), linear-gradient(160deg, #7a5a28 0%, #c9a24b 35%, #e8c97a 50%, #a9812f 70%, #3a2a12 100%)",
    aspect: "aspect-[4/5]",
    span: "lg:col-span-4",
  },
  {
    id: "chalk",
    label: "Material Study — 03",
    title: "Chalk & Light",
    description: "Dust suspended in a single beam, mid-frame.",
    gradient:
      "radial-gradient(60% 50% at 50% 15%, rgba(255,244,221,0.28), transparent 60%), linear-gradient(180deg, #0b0c0e 0%, #16181b 100%)",
    aspect: "aspect-[4/5]",
    span: "lg:col-span-4",
  },
  {
    id: "room",
    label: "Material Study — 04",
    title: "The Room",
    description: "One light, one table, everything else in the dark.",
    gradient:
      "radial-gradient(35% 70% at 50% 55%, rgba(255,244,221,0.16), transparent 70%), radial-gradient(100% 100% at 50% 100%, rgba(15,61,46,0.22), transparent 60%), linear-gradient(180deg, #08090a 0%, #0b0c0e 100%)",
    aspect: "aspect-[21/9]",
    span: "lg:col-span-8",
  },
];
