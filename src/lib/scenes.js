/**
 * The film's shot list. Every top-level scene the visitor passes through,
 * in order, with the id of the DOM node CinematicChrome should watch to
 * know when we're "in" it. This is the one place that defines the
 * narrative sequence — CinematicChrome's counter/reel and any future
 * chapter nav should all read from here rather than re-deriving it.
 *
 * Interstitials (SceneTitle cards) aren't listed here — they're beats
 * inside the transition to the scene that follows them, not destinations
 * of their own. The counter should read "04 — Under The Lights" while
 * the visitor is still inside that interstitial, so the label change
 * itself becomes part of the anticipation.
 */
export const SCENES = [
  { id: "hero", number: "01", label: "Arrival" },
  { id: "showcase", number: "02", label: "The Room" },
  { id: "about", number: "03", label: "The Space" },
  { id: "facilities", number: "04", label: "Under The Lights" },
  { id: "membership", number: "05", label: "The Standard" },
  { id: "events", number: "06", label: "The Tournament" },
  { id: "book", number: "07", label: "Reserve" },
  { id: "contact", number: "08", label: "Become A Member" },
];
