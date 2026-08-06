import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const BASE_POSITION = new THREE.Vector3(0, 0.55, 0.6);
const tempTarget = new THREE.Vector3();

/**
 * The hero's cue ball. Two things are layered in useFrame, both cheap:
 *  - a slow idle roll + bob, so the ball never looks frozen
 *  - a pointer-follow offset (r3f gives normalized pointer via state.pointer,
 *    no extra window listeners needed), damped with a lerp factor so the
 *    ball drifts toward the cursor instead of snapping to it
 *
 * reducedMotion collapses both to a static resting pose.
 */
export default function CueBall({ reducedMotion = false, ...props }) {
  const mesh = useRef(null);

  useFrame((state, delta) => {
    const ball = mesh.current;
    if (!ball) return;

    if (reducedMotion) {
      ball.position.copy(BASE_POSITION);
      return;
    }

    const t = state.clock.elapsedTime;

    // Idle roll: rotates as if it were gently resting/turning under the light.
    ball.rotation.y += delta * 0.15;
    ball.rotation.x += delta * 0.05;

    // Idle bob, small enough to read as "alive" rather than animated.
    const bob = Math.sin(t * 0.6) * 0.035;

    // Pointer-follow: shift toward the cursor on X/Y, gently, damped per-frame
    // so it feels fluid rather than 1:1 tracked.
    tempTarget.set(
      BASE_POSITION.x + state.pointer.x * 0.45,
      BASE_POSITION.y + bob + state.pointer.y * 0.18,
      BASE_POSITION.z
    );
    ball.position.lerp(tempTarget, 1 - Math.pow(0.001, delta));
  });

  return (
    <mesh ref={mesh} position={BASE_POSITION} castShadow receiveShadow {...props}>
      <sphereGeometry args={[0.5, 64, 64]} />
      <meshPhysicalMaterial
        color="#f4f2ec"
        roughness={0.15}
        metalness={0}
        clearcoat={1}
        clearcoatRoughness={0.08}
        envMapIntensity={1.1}
      />
    </mesh>
  );
}
