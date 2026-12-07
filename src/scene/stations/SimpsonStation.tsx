import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { getLabelTexture } from '../materials';

interface SimpsonStationProps {
  currentShot: number;
}

export function SimpsonStation({ currentShot }: SimpsonStationProps) {
  const fused = currentShot >= 24;

  const hossaARef = useRef<THREE.Group>(null);
  const hossaBRef = useRef<THREE.Group>(null);
  const bessaARef = useRef<THREE.Group>(null);
  const bessaBRef = useRef<THREE.Group>(null);
  const combinedARef = useRef<THREE.Group>(null);
  const combinedBRef = useRef<THREE.Group>(null);

  const labels = useMemo(
    () => ({
      hossaA: getLabelTexture('A Hossa: 80%', { color: '#34d399', fontSize: 32, width: 280, height: 74 }),
      hossaB: getLabelTexture('B Hossa: 77,8%', { color: '#e2e8f0', fontSize: 32, width: 290, height: 74 }),
      bessaA: getLabelTexture('A Bessa: 22,2%', { color: '#34d399', fontSize: 32, width: 290, height: 74 }),
      bessaB: getLabelTexture('B Bessa: 20%', { color: '#e2e8f0', fontSize: 32, width: 280, height: 74 }),
      totA: getLabelTexture('Trader A: 28%', { color: '#f87171', fontSize: 34, width: 290, height: 80 }),
      totB: getLabelTexture('Trader B: 72%', { color: '#34d399', fontSize: 34, width: 290, height: 80 }),
    }),
    []
  );

  useFrame((_, rawDelta) => {
    if (currentShot < 22) return;
    const dt = Math.min(rawDelta, 0.4);
    const speed = 1 - Math.exp(-6.5 * dt);

    const periodScale = fused ? 0.001 : 1;
    const combinedScale = fused ? 1 : 0.001;

    [hossaARef, hossaBRef, bessaARef, bessaBRef].forEach((r) => {
      if (!r.current) return;
      const next = THREE.MathUtils.lerp(r.current.scale.x, periodScale, speed);
      r.current.scale.setScalar(next);
      r.current.visible = next > 0.02;
    });
    [combinedARef, combinedBRef].forEach((r) => {
      if (!r.current) return;
      const next = THREE.MathUtils.lerp(r.current.scale.x, combinedScale, speed);
      r.current.scale.setScalar(next);
      r.current.visible = next > 0.02;
    });
  });

  const hHossaA = 3.2; // 80%
  const hHossaB = 3.11; // 77.8%
  const hBessaA = 0.89; // 22.2%
  const hBessaB = 0.8; // 20%
  const hTotA = 1.12; // 28%
  const hTotB = 2.88; // 72%

  return (
    <group position={[340, 0, 0]}>
      {/* Split Period Towers */}
      <group ref={hossaARef} position={[-3.9, 0, 0]}>
        <RoundedBox args={[0.9, hHossaA, 0.9]} radius={0.07} smoothness={3} position={[0, hHossaA / 2, 0]}>
          <meshPhysicalMaterial color="#34d399" emissive="#10b981" emissiveIntensity={1.0} transmission={0.68} roughness={0.1} />
        </RoundedBox>
        <mesh position={[0, hHossaA + 0.45, 0]}>
          <planeGeometry args={[2.0, 0.5]} />
          <meshBasicMaterial map={labels.hossaA} transparent />
        </mesh>
      </group>

      <group ref={hossaBRef} position={[-1.4, 0, 0]}>
        <RoundedBox args={[0.9, hHossaB, 0.9]} radius={0.07} smoothness={3} position={[0, hHossaB / 2, 0]}>
          <meshPhysicalMaterial color="#cbd5e1" emissive="#1e293b" emissiveIntensity={0.2} transmission={0.68} roughness={0.12} />
        </RoundedBox>
        <mesh position={[0, hHossaB + 0.45, 0]}>
          <planeGeometry args={[2.0, 0.5]} />
          <meshBasicMaterial map={labels.hossaB} transparent />
        </mesh>
      </group>

      <group ref={bessaARef} position={[1.4, 0, 0]}>
        <RoundedBox args={[0.9, hBessaA, 0.9]} radius={0.07} smoothness={3} position={[0, hBessaA / 2, 0]}>
          <meshPhysicalMaterial color="#34d399" emissive="#10b981" emissiveIntensity={1.0} transmission={0.68} roughness={0.1} />
        </RoundedBox>
        <mesh position={[0, hBessaA + 0.45, 0]}>
          <planeGeometry args={[2.0, 0.5]} />
          <meshBasicMaterial map={labels.bessaA} transparent />
        </mesh>
      </group>

      <group ref={bessaBRef} position={[3.9, 0, 0]}>
        <RoundedBox args={[0.9, hBessaB, 0.9]} radius={0.07} smoothness={3} position={[0, hBessaB / 2, 0]}>
          <meshPhysicalMaterial color="#cbd5e1" emissive="#1e293b" emissiveIntensity={0.2} transmission={0.68} roughness={0.12} />
        </RoundedBox>
        <mesh position={[0, hBessaB + 0.45, 0]}>
          <planeGeometry args={[2.0, 0.5]} />
          <meshBasicMaterial map={labels.bessaB} transparent />
        </mesh>
      </group>

      {/* Combined Weighted Towers (when fused) */}
      <group ref={combinedARef} position={[-1.4, 0, 0]} scale={0.001}>
        <RoundedBox args={[1.35, hTotA, 1.35]} radius={0.09} smoothness={4} position={[0, hTotA / 2, 0]}>
          <meshPhysicalMaterial color="#f87171" emissive="#ef4444" emissiveIntensity={0.95} transmission={0.65} roughness={0.12} />
        </RoundedBox>
        <mesh position={[0, hTotA + 0.55, 0]}>
          <planeGeometry args={[2.3, 0.58]} />
          <meshBasicMaterial map={labels.totA} transparent />
        </mesh>
      </group>

      <group ref={combinedBRef} position={[1.4, 0, 0]} scale={0.001}>
        <RoundedBox args={[1.35, hTotB, 1.35]} radius={0.09} smoothness={4} position={[0, hTotB / 2, 0]}>
          <meshPhysicalMaterial color="#34d399" emissive="#10b981" emissiveIntensity={1.15} transmission={0.68} roughness={0.1} />
        </RoundedBox>
        <mesh position={[0, hTotB + 0.55, 0]}>
          <planeGeometry args={[2.3, 0.58]} />
          <meshBasicMaterial map={labels.totB} transparent />
        </mesh>
      </group>
    </group>
  );
}
