import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import CameraRig from "./CameraRig";
import SpotlightRig from "./SpotlightRig";
import HeroTable from "./HeroTable";
import CueBall from "./CueBall";

/**
 * Single persistent Canvas for the hero moment. Positioned by the parent
 * section as an absolutely-filled background layer, with the real DOM
 * headline/CTA content stacked on top — see sections/Hero/Hero.jsx.
 *
 * `lowPower` (small screens / low-end devices) trims particle count and
 * drops postprocessing before ever disabling 3D outright, per the
 * blueprint's tiered-degradation strategy.
 */
export default function HeroCanvas({ active, reducedMotion = false, lowPower = false }) {
  return (
    <Canvas
      dpr={[1, 1.25]}
      gl={{ antialias: true, powerPreference: "default" }}
      camera={{ fov: 32, near: 0.1, far: 30 }}
    >
      <color attach="background" args={["#0b0c0e"]} />
      <fog attach="fog" args={["#0b0c0e", 6, 15]} />

      <CameraRig active={active} reducedMotion={reducedMotion} />
      <SpotlightRig active={active} reducedMotion={reducedMotion} />

      {/* Two low, cool rim lights so the ball and rail edge don't vanish
          fully outside the spotlight cone — keeps the "dark room" mood
          without anything reading as pure black/undefined. */}
      <pointLight position={[-3, 1.2, -2]} intensity={0.35} color="#3a5a6b" />
      <pointLight position={[3, 1, -1.5]} intensity={0.25} color="#4a2f2a" />

      <HeroTable />
      <CueBall reducedMotion={reducedMotion} />

      {!reducedMotion && (
        <Sparkles
          count={lowPower ? 15 : 40}
          scale={[6, 2.6, 5]}
          size={1.6}
          speed={0.25}
          opacity={0.35}
          color="#ededea"
          position={[0, 1.6, 0.4]}
        />
      )}

      {!lowPower && (
        <Suspense fallback={null}>
          <EffectComposer multisampling={0}>
            <Bloom
              luminanceThreshold={0.25}
              luminanceSmoothing={0.9}
              intensity={0.35}
              mipmapBlur={false}
            />
            <Vignette eskil={false} offset={0.15} darkness={0.65} />
          </EffectComposer>
        </Suspense>
      )}
    </Canvas>
  );
}
