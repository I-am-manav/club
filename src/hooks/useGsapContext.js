import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

/**
 * Runs `callback` inside a gsap.context() scoped to `scopeRef`, and reverts
 * every tween/ScrollTrigger it created on unmount or dependency change.
 *
 * Skipping gsap.context() in React is the single most common source of
 * leaked/duplicated ScrollTrigger instances across remounts — this hook
 * exists so every section wires GSAP the same, safe way.
 */
export function useGsapContext(callback, deps = [], scopeRef) {
  const ctxRef = useRef(null);

  useLayoutEffect(() => {
    ctxRef.current = gsap.context(callback, scopeRef);
    return () => ctxRef.current?.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ctxRef;
}
