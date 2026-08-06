import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "../../lib/gsap";

const REST_INTENSITY = 9;

/**
 * The signature light source: a single pendant spotlight over the table,
 * everything else in the scene stays near-black. Two behaviours:
 *  - on `active` (fired by the Hero entrance timeline) it ramps intensity
 *    from 0, the "lights snap on" cinematic beat
 *  - its target drifts a little toward the pointer every frame, so the
 *    light pool itself feels responsive to the mouse, not just the ball
 */
export default function SpotlightRig({ active, reducedMotion = false }) {
  const light = useRef(null);
  const target = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (!light.current) return;

    if (reducedMotion) {
      light.current.intensity = REST_INTENSITY;
      return;
    }

    if (active) {
      gsap.to(light.current, {
        intensity: REST_INTENSITY,
        duration: 2.4,
        ease: "power2.out",
      });
    }
  }, [active, reducedMotion]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const x = state.pointer.x * 0.6;
    const z = 0.6 - state.pointer.y * 0.4;
    target.position.lerp(new THREE.Vector3(x, 0, z), 1 - Math.pow(0.001, delta));
  });

  return (
    <group>
      <spotLight
        ref={light}
        position={[0, 4.2, 1.1]}
        angle={0.5}
        penumbra={0.65}
        intensity={0}
        distance={12}
        decay={1.6}
        color="#fff4dd"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
        target={target}
      />
      <primitive object={target} />
      {/* Faint warm fill so the room reads as dim, not pitch black */}
      <ambientLight intensity={0.06} color="#2a2320" />
    </group>
  );
}
