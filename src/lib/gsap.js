import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Registered exactly once, here, and imported wherever GSAP is needed.
// ScrollTrigger isn't used by the Hero's entrance timeline yet, but every
// later section relies on it — registering it once at the root avoids the
// "duplicate plugin registration" warnings that show up when each
// component registers its own plugins.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
