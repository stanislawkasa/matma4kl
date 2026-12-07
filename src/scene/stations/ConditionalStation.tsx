import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { getGlassDiceFaceTexture, getLabelTexture } from '../materials';

interface ConditionalStationProps {
  currentShot: number;
  reducedMotion: boolean;
}

// 20 companies: 8 dividend (6 grew, 2 fell), 12 no-dividend (5 grew, 7 fell)
const COMPANIES = [
  ...Array.from({ length: 6 }, (_, i) => ({ id: i, dividend: true, grew: true })),
  ...Array.from({ length: 2 }, (_, i) => ({ id: i + 6, dividend: true, grew: false })),
  ...Array.from({ length: 5 }, (_, i) => ({ id: i + 8, dividend: false, grew: true })),
  ...Array.from({ length: 7 }, (_, i) => ({ id: i + 13, dividend: false, grew: false })),
];

export function ConditionalStation({ currentShot, reducedMotion }: ConditionalStationProps) {
  const oddDiceRefs = useRef<(THREE.Group | null)[]>([]);
  const removedTicketRefs = useRef<(THREE.Mesh | null)[]>([]);
  const noDivTileRefs = useRef<(THREE.Mesh | null)[]>([]);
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

  const dieLabels = useMemo(
    () => [1, 2, 3, 4, 5, 6].map((n) => getLabelTexture(String(n), { fontSize: 48, width: 128, height: 128 })),
    []
  );

  useFrame((_, rawDelta) => {
    if (currentShot < 19 || currentShot > 24) return;
    const dt = Math.min(rawDelta, 0.4);
    const speed = 1 - Math.exp(-6.0 * dt);

    if (!reducedMotion && dieRef.current && currentShot === 20) {
      dieRef.current.rotation.y += rawDelta * 0.4;
      dieRef.current.rotation.x += rawDelta * 0.2;
    }

    // Shot 21 (id=20): Odd die faces 1,3,5 darken and drop
    [1, 3, 5].forEach((_, idx) => {
      const grp = oddDiceRefs.current[idx];
      if (!grp) return;
      const drop = currentShot === 20;
      grp.position.y = THREE.MathUtils.lerp(grp.position.y, drop ? 0.15 : 0.9, speed);
      grp.scale.setScalar(THREE.MathUtils.lerp(grp.scale.x, drop ? 0.65 : 1, speed));
    });

    // Shot 22 (id=21): 4 winning lottery tickets lift and fly away
    [0, 1, 2, 3].forEach((idx) => {
      const m = removedTicketRefs.current[idx];
      if (!m) return;
      const fly = currentShot >= 21;
      m.position.y = THREE.MathUtils.lerp(m.position.y, fly ? 6.5 : 0.4, speed);
      m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, fly ? 0.15 : 1, speed));
    });

    // Shot 23 (id=22): 12 non-dividend company tiles recede
    COMPANIES.forEach((c, idx) => {
      if (c.dividend) return;
      const m = noDivTileRefs.current[idx];
      if (!m) return;
      const filter = currentShot === 22;
      m.position.z = THREE.MathUtils.lerp(m.position.z, filter ? -2.8 : 0, speed);
      m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, filter ? 0.55 : 1, speed));
    });
  });

  let oddCounter = 0;

  return (
    <group position={[280, 0, 0]}>
      {/* Sub-cluster A (x = 264 -> -16): Large 3D Die + 6 Die Face Tiles {2,4,6} -> {4,6} */}
      <group position={[-16, 0, 0]}>
        <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.15} floatIntensity={0.25}>
          <mesh ref={dieRef} material={faceMats} position={[0, 2.55, 0]}>
            <boxGeometry args={[1.55, 1.55, 1.55]} />
          </mesh>
        </Float>

        {[1, 2, 3, 4, 5, 6].map((n, idx) => {
          const isEven = n % 2 === 0;
          const isSuccess = isEven && n > 3;
          const x = (idx - 2.5) * 1.02;

          if (!isEven) {
            const myOddIdx = oddCounter++;
            return (
              <group
                key={n}
                ref={(el) => {
                  oddDiceRefs.current[myOddIdx] = el;
                }}
                position={[x, 0.9, 1.1]}
              >
                <RoundedBox args={[0.8, 0.8, 0.18]} radius={0.06} smoothness={3}>
                  <meshStandardMaterial color="#1e293b" roughness={0.65} />
                </RoundedBox>
                <mesh position={[0, 0, 0.11]}>
                  <planeGeometry args={[0.52, 0.52]} />
                  <meshBasicMaterial map={dieLabels[idx]} transparent opacity={0.28} />
                </mesh>
              </group>
            );
          }

          return (
            <group key={n} position={[x, 0.95, 1.2]}>
              <RoundedBox args={[0.84, 0.84, 0.22]} radius={0.06} smoothness={3}>
                <meshPhysicalMaterial
                  color={isSuccess ? '#34d399' : '#38bdf8'}
                  emissive={isSuccess ? '#10b981' : '#0284c7'}
                  emissiveIntensity={isSuccess ? 1.25 : 0.4}
                  transmission={0.65}
                  roughness={0.12}
                />
              </RoundedBox>
              <mesh position={[0, 0, 0.13]}>
                <planeGeometry args={[0.54, 0.54]} />
                <meshBasicMaterial map={dieLabels[idx]} transparent />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Sub-cluster B (x = 286 -> +6): 60 Lottery Cards (10x6) */}
      <group position={[6, 0, 0]}>
        {Array.from({ length: 60 }, (_, idx) => {
          const col = idx % 10;
          const row = Math.floor(idx / 10);
          const x = (col - 4.5) * 0.56;
          const y = 0.45 + row * 0.56;
          const isWinning = idx < 12;
          const isRemoved = idx < 4;

          return (
            <mesh
              key={idx}
              ref={
                isRemoved
                  ? (el) => {
                      removedTicketRefs.current[idx] = el;
                    }
                  : undefined
              }
              position={[x, y, 0]}
            >
              <boxGeometry args={[0.42, 0.42, 0.1]} />
              <meshStandardMaterial
                color={isWinning ? '#34d399' : '#334155'}
                emissive={isWinning ? '#10b981' : '#000000'}
                emissiveIntensity={isWinning ? 1.15 : 0}
                metalness={0.55}
                roughness={0.25}
              />
            </mesh>
          );
        })}
      </group>

      {/* Sub-cluster C (x = 308 -> +28): 20 Stock Tiles (5x4) */}
      <group position={[28, 0, 0]}>
        {COMPANIES.map((c, idx) => {
          const col = idx % 5;
          const row = Math.floor(idx / 5);
          const x = (col - 2) * 0.85;
          const y = 0.55 + row * 0.85;
          return (
            <mesh
              key={c.id}
              ref={
                !c.dividend
                  ? (el) => {
                      noDivTileRefs.current[idx] = el;
                    }
                  : undefined
              }
              position={[x, y, 0]}
            >
              <boxGeometry args={[0.64, 0.64, 0.16]} />
              <meshStandardMaterial
                color={c.grew ? '#34d399' : '#ef4444'}
                emissive={c.dividend && c.grew ? '#10b981' : c.dividend ? '#ef4444' : '#000000'}
                emissiveIntensity={c.dividend && c.grew ? 1.15 : c.dividend ? 0.45 : 0}
                metalness={0.5}
                roughness={0.22}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
