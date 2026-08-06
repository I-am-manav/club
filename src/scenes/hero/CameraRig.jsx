import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { gsap } from "../../lib/gsap";

const REST_Z = 5.4;
const START_Z = 6.6;

/**
 * Drives the camera for the hero moment only:
 *  - a slow dolly-in from START_Z to REST_Z when the entrance fires
 *  - a small continuous parallax offset from the pointer afterwards,
 *    the classic "camera as depth cue" trick — kept tiny so it reads as
 *    premium rather than dizzying
 */
export default function CameraRig({ active, reducedMotion = false }) {
  const { camera } = useThree();
  const dollied = useRef(false);

  useEffect(() => {
    camera.position.set(0, 1.35, reducedMotion ? REST_Z : START_Z);
  }, [camera, reducedMotion]);

  useEffect(() => {
    if (!active || reducedMotion || dollied.current) return;
    dollied.current = true;
    gsap.to(camera.position, {
      z: REST_Z,
      duration: 2.6,
      ease: "power3.out",
    });
  }, [active, camera, reducedMotion]);

  useFrame((state, delta) => {
    if (reducedMotion || !dollied.current) return;

    // Ignore tiny pointer movement
    if (Math.abs(state.pointer.x) < 0.01 && Math.abs(state.pointer.y) < 0.01) {
      return;
    }

    // Reduced movement for smoother performance
    const targetX = state.pointer.x * 0.25;
    const targetY = 1.35 + state.pointer.y * 0.08;
    // Smooth interpolation
    const lerp = 1 - Math.pow(0.01, delta);
    camera.position.x += (targetX - camera.position.x) * lerp;
    camera.position.y += (targetY - camera.position.y) * lerp;
    camera.lookAt(0, 0.5, 0);
  });

  return null;
}
