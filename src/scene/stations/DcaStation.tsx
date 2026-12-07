import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getLabelTexture } from '../materials';

interface DcaStationProps {
  currentShot: number;
}

const TOWERS = [
  { x: -2.4, coins: 10, price: 100, label: '10 szt. × 100 zł' },
  { x: 0, coins: 30, price: 80, label: '30 szt. × 80 zł' },
  { x: 2.4, coins: 10, price: 120, label: '10 szt. × 120 zł' },
];

export function DcaStation({ currentShot }: DcaStationProps) {
  const showWeightedLine = currentShot >= 10;
  const greenLineRef = useRef<THREE.Mesh>(null);

  const labelTextures = useMemo(
    () => TOWERS.map((t) => getLabelTexture(t.label, { fontSize: 32, width: 320, height: 80 })),
    []
  );
  const redTex = useMemo(
    () => getLabelTexture('Zwykła średnia: 100 zł', { color: '#f87171', fontSize: 32, width: 390, height: 80 }),
    []
  );
  const greenTex = useMemo(
    () => getLabelTexture('Średnia ważona: 92 zł', { color: '#34d399', fontSize: 32, width: 390, height: 80 }),
    []
  );

  const yFromPrice = (p: number) => p * 0.03;

  useFrame((_, rawDelta) => {
    if (currentShot < 8 || currentShot > 13) return;
    const dt = Math.min(rawDelta, 0.4);
    if (greenLineRef.current) {
      const targetScaleX = showWeightedLine ? 1 : 0.001;
      greenLineRef.current.scale.x = THREE.MathUtils.lerp(
        greenLineRef.current.scale.x,
        targetScaleX,
        1 - Math.exp(-6.0 * dt)
      );
    }
  });

  return (
    <group position={[120, 0, 0]}>
      {TOWERS.map((t, tIdx) => {
        const totalH = yFromPrice(t.price);
        const coinThickness = totalH / t.coins;
        return (
          <group key={t.label} position={[t.x, 0, 0]}>
            {Array.from({ length: t.coins }, (_, cIdx) => (
              <mesh key={cIdx} position={[0, coinThickness * (cIdx + 0.5), 0]}>
                <cylinderGeometry args={[0.68, 0.68, coinThickness * 0.78, 28]} />
                <meshStandardMaterial
                  color={tIdx === 1 ? '#34d399' : '#cbd5e1'}
                  emissive={tIdx === 1 ? '#10b981' : '#000000'}
                  emissiveIntensity={tIdx === 1 ? 0.35 : 0}
                  metalness={0.85}
                  roughness={0.18}
                />
              </mesh>
            ))}
            <mesh position={[0, -0.25, 1.05]}>
              <planeGeometry args={[2.2, 0.52]} />
              <meshBasicMaterial map={labelTextures[tIdx]} transparent />
            </mesh>
          </group>
        );
      })}

      {/* Red line: misleading simple mean = 100 zł */}
      <mesh position={[0, yFromPrice(100), 0.9]}>
        <boxGeometry args={[7.2, 0.045, 0.045]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1.6} />
        <mesh position={[0, 0.36, 0]}>
          <planeGeometry args={[2.7, 0.52]} />
          <meshBasicMaterial map={redTex} transparent />
        </mesh>
      </mesh>

      {/* Green line: true weighted mean = 92 zł */}
      <mesh ref={greenLineRef} position={[0, yFromPrice(92), 1.05]} scale={[0.001, 1, 1]}>
        <boxGeometry args={[7.4, 0.055, 0.055]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.7} />
        {showWeightedLine && (
          <mesh position={[0, -0.36, 0]}>
            <planeGeometry args={[2.7, 0.52]} />
            <meshBasicMaterial map={greenTex} transparent />
          </mesh>
        )}
      </mesh>
    </group>
  );
}
