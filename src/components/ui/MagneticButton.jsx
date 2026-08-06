import { useRef } from "react";
import { gsap } from "../../lib/gsap";

/**
 * A button that drifts a few pixels toward the cursor on hover and snaps
 * back on leave — the Cuberto-style "magnetic" micro-interaction. Uses
 * gsap.quickTo (a tween function GSAP memoizes per-property) so repeated
 * mousemove updates don't spin up a new tween every frame.
 *
 * Disabled on coarse pointers (touch) since there's no hover to react to.
 */
export default function MagneticButton({
  as: Tag = "button",
  className = "",
  strength = 0.35,
  children,
  ...props
}) {
  const ref = useRef(null);
  const quickX = useRef(null);
  const quickY = useRef(null);

  const handlePointerMove = (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current;
    if (!el) return;

    quickX.current ??= gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    quickY.current ??= gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);

    quickX.current(relX * strength);
    quickY.current(relY * strength);
  };

  const handlePointerLeave = () => {
    quickX.current?.(0);
    quickY.current?.(0);
  };

  return (
    <Tag
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
}
