import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { getGlassDiceFaceTexture, getLabelTexture } from '../materials';

interface ClassicProbStationProps {
  currentShot: number;
  reducedMotion: boolean;
}

const PROPERTY_CARDS = [
  '0 ≤ P(A) ≤ 1',
  'P(Ω) = 1,  P(∅) = 0',
  "P(A') = 1 − P(A)",
  'P(A∪B) = P(A)+P(B)−P(A∩B)',
];

export function ClassicProbStation({ currentShot, reducedMotion }: ClassicProbStationProps) {
  const isVisible = currentShot >= 16 && currentShot <= 21;
  const dieRef = useRef<THREE.Mesh>(null);

  const faceMats = useMemo(() => {
    const order = [2, 5, 3, 4, 1, 6];
    return order.map(
      (f) =>
        new THREE.MeshStandardMaterial({
          map: getGlassDiceFaceTexture(f),
          roughness: 0.18,
          metalness: 0.25,
          emissive: '#0f172a',
          emissiveIntensity: 0.5,
        })
    );
  }, []);

  const propTextures = useMemo(
    () => PROPERTY_CARDS.map((p) => getLabelTexture(p, { fontSize: 30, width: 520, height: 96 })),
    []
  );

  const dieTileTextures = useMemo(
    () => [1, 2, 3, 4, 5, 6].map((n) => getLabelTexture(String(n), { fontSize: 44, width: 128, height: 128 })),
    []
  );

  useFrame((_, rawDelta) => {
    if (!isVisible || reducedMotion) return;
    if (dieRef.current) {
      dieRef.current.rotation.y += rawDelta * 0.45;
      dieRef.current.rotation.x += rawDelta * 0.22;
    }
  });

  return (
    <group position={[240, 0, 0]}>
      {/* Large Hero Transmissive Glass Die */}
      <Float speed={reducedMotion ? 0 : 1.8} rotationIntensity={0.2} floatIntensity={0.3}>
        <group position={[0, currentShot === 19 ? 2.75 : 2.25, currentShot === 19 ? -0.6 : 0]}>
          <mesh ref={dieRef} material={faceMats}>
            <boxGeometry args={[1.82, 1.82, 1.82]} />
          </mesh>
          {isVisible && (
            <RoundedBox args={[2.06, 2.06, 2.06]} radius={0.16} smoothness={4}>
              <MeshTransmissionMaterial
                samples={4}
                resolution={256}
                transmission={0.86}
                roughness={0.08}
                thickness={0.6}
                ior={1.5}
                color="#e2e8f0"
              />
            </RoundedBox>
          )}
        </group>
      </Float>

      {/* Shot 19 (id=18): 4 Floating Glass Property Plaques around the die */}
      {currentShot === 18 &&
        PROPERTY_CARDS.map((label, idx) => {
          const positions: [number, number, number][] = [
            [-2.6, 3.2, 0.4],
            [2.6, 3.2, 0.4],
            [-2.6, 0.9, 0.8],
            [2.6, 0.9, 0.8],
          ];
          const [x, y, z] = positions[idx];
          return (
            <mesh key={label} position={[x, y, z]}>
              <planeGeometry args={[2.4, 0.5]} />
              <meshBasicMaterial map={propTextures[idx]} transparent />
            </mesh>
          );
        })}

      {/* Shot 20 (id=19): 3D Venn Rings + {1..6} Die Tiles (A∪B = {2,4,5,6}) */}
      {currentShot === 19 && (
        <group position={[0, 0, 1.8]}>
          <mesh position={[-0.75, 1.2, 0]} rotation={[0.45, 0, 0]}>
            <torusGeometry args={[1.2, 0.06, 16, 64]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.3} />
          </mesh>
          <mesh position={[0.75, 1.2, 0]} rotation={[0.45, 0, 0]}>
            <torusGeometry args={[1.2, 0.06, 16, 64]} />
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.3} />
          </mesh>

          {[1, 2, 3, 4, 5, 6].map((n, idx) => {
            const inUnion = n === 2 || n >= 4;
            const inInter = n === 4 || n === 6;
            const x = (idx - 2.5) * 0.95;
            return (
              <group key={n} position={[x, 0.25, 1.2]}>
                <RoundedBox args={[0.72, 0.16, 0.72]} radius={0.05} smoothness={3}>
                  <meshStandardMaterial
                    color={inInter ? '#34d399' : inUnion ? '#38bdf8' : '#1e293b'}
                    emissive={inInter ? '#10b981' : inUnion ? '#0284c7' : '#000000'}
                    emissiveIntensity={inInter ? 1.25 : inUnion ? 0.6 : 0}
                  />
                </RoundedBox>
                <mesh position={[0, 0.11, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[0.5, 0.5]} />
                  <meshBasicMaterial map={dieTileTextures[idx]} transparent />
                </mesh>
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
}
