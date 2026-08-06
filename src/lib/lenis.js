import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

/**
 * Wires Lenis's smooth, inertial scroll into the same GSAP ticker
 * ScrollTrigger already drives, so every section's use*Reveal hook reads
 * from one buttery scroll position instead of the browser's native,
 * discrete wheel/scroll steps. This is the integration point every
 * section's "Lenis compatible" comment has been pointing at.
 */
let lenisInstance = null;
let tickerFn = null;
let anchorListenerAttached = false;

function handleAnchorClick(event) {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor || !lenisInstance) return;
  const id = anchor.getAttribute("href").slice(1);
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  lenisInstance.scrollTo(target, { offset: 0, duration: 1.4 });
}

export function initLenis() {
  if (lenisInstance || typeof window === "undefined") return lenisInstance;

  lenisInstance = new Lenis({
    duration: 1.15,
    easing: (t) => 1 - Math.pow(1 - t, 4),
    smoothWheel: true,
    touchMultiplier: 1.1,
  });

  lenisInstance.on("scroll", ScrollTrigger.update);

  tickerFn = (time) => lenisInstance?.raf(time * 1000);
  gsap.ticker.add(tickerFn);
  gsap.ticker.lagSmoothing(0);

  if (!anchorListenerAttached) {
    document.addEventListener("click", handleAnchorClick);
    anchorListenerAttached = true;
  }

  return lenisInstance;
}

export function destroyLenis() {
  if (tickerFn) {
    gsap.ticker.remove(tickerFn);
    tickerFn = null;
  }
  lenisInstance?.destroy();
  lenisInstance = null;
}

export function getLenis() {
  return lenisInstance;
}
