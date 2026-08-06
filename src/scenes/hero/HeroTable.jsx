/**
 * A primitive stand-in for the full table model. It exists to give the
 * cue ball something to sit on and the spotlight something to pool light
 * on — geometry accuracy matters far less here than the felt material
 * reading correctly under a single warm light source. Swap the two
 * meshes below for the Draco-compressed GLB (baize + cushion rail) from
 * the asset plan once it's ready; the shadow/material setup carries over.
 */
export default function HeroTable() {
  return (
    <group position={[0, 0, 0]}>
      {/* Felt surface */}
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <cylinderGeometry args={[5.5, 5.5, 0.05, 64]} />
        <meshPhysicalMaterial
          color="#0f3d2e"
          roughness={0.85}
          clearcoat={0.06}
          clearcoatRoughness={0.6}
          sheen={1}
          sheenColor="#1c5c45"
          sheenRoughness={0.8}
        />
      </mesh>

      {/* Cushion rail edge, brass-adjacent trim to hint at the real fixtures */}
      <mesh position={[0, -0.03, 0]} receiveShadow>
        <cylinderGeometry args={[5.62, 5.62, 0.09, 64]} />
        <meshPhysicalMaterial color="#1a1210" roughness={0.5} metalness={0.2} />
      </mesh>
    </group>
  );
}
