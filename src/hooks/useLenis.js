import { useEffect } from "react";
import { initLenis, destroyLenis } from "../lib/lenis";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Mounts Lenis for as long as the app is alive. Skipped entirely under
 * prefers-reduced-motion — inertial smooth-scroll is exactly the kind of
 * motion that setting exists to suppress, so this falls back to plain
 * native scrolling rather than overriding the user's preference.
 */
export function useLenis() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    initLenis();
    return () => destroyLenis();
  }, [reducedMotion]);
}
