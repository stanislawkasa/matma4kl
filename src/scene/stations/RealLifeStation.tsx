import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { getLabelTexture } from '../materials';

interface RealLifeStationProps {
  currentShot: number;
}

const SYM_LABELS = ['niskie', 'środek', 'środek', 'najwyższe'];
const NUM_LABELS = ['niskie', 'środek', 'środek', 'najwyższe'];

export function RealLifeStation({ currentShot }: RealLifeStationProps) {
  const isCheck = currentShot >= 14;
  const highlightMiddle = currentShot === 13 || currentShot === 14;
  const mentorJoined = currentShot >= 16;

  const mentorRef = useRef<THREE.Mesh>(null);

  const symTex = useMemo(
    () => SYM_LABELS.map((t) => getLabelTexture(t, { fontSize: 30, width: 220, height: 80 })),
    []
  );
  const numTex = useMemo(
    () => NUM_LABELS.map((t) => getLabelTexture(t, { color: '#34d399', fontSize: 30, width: 220, height: 80 })),
    []
  );

  useFrame((_, rawDelta) => {
    if (currentShot < 11 || currentShot > 18) return;
    const dt = Math.min(rawDelta, 0.4);
    const speed = 1 - Math.exp(-6.0 * dt);
    if (mentorRef.current) {
      const targetX = mentorJoined ? 2.1 : 4.2;
      const targetY = mentorJoined ? 1.2 : 2.6;
      mentorRef.current.position.x = THREE.MathUtils.lerp(mentorRef.current.position.x, targetX, speed);
      mentorRef.current.position.y = THREE.MathUtils.lerp(mentorRef.current.position.y, targetY, speed);
    }
  });

  const heights = isCheck ? [0.45, 1.35, 2.25, 3.4] : [0.7, 1.4, 2.1, 2.9];

  return (
    <group position={[200, 0, 0]}>
      {/* Task 1 isolated at x = 194 (-6) */}
      <group position={[-6, 0, 0]}>
        {heights.map((h, idx) => {
          const isMid = idx === 1 || idx === 2;
          const glow = highlightMiddle && isMid;
          const x = (idx - 1.5) * 1.15;
          return (
            <group key={idx} position={[x, 0, 0]}>
              <RoundedBox args={[0.72, h, 0.72]} radius={0.07} smoothness={3} position={[0, h / 2, 0]}>
                <meshPhysicalMaterial
                  color={glow ? '#34d399' : '#cbd5e1'}
                  emissive={glow ? '#10b981' : '#1e293b'}
                  emissiveIntensity={glow ? 1.15 : 0.2}
                  transmission={0.7}
                  roughness={0.1}
                  ior={1.48}
                />
              </RoundedBox>
              <mesh position={[0, h + 0.42, 0]}>
                <planeGeometry args={[1.0, 0.44]} />
                <meshBasicMaterial map={isCheck ? numTex[idx] : symTex[idx]} transparent />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Task 2 isolated at x = 212 (+12) */}
      <group position={[12, 0, 0]}>
        {Array.from({ length: 15 }, (_, idx) => {
          const angle = ((idx + 1) / 16) * Math.PI * 2;
          const r = 2.1;
          return (
            <mesh key={idx} position={[Math.cos(angle) * r, 1.2, Math.sin(angle) * r]}>
              <sphereGeometry args={[0.24, 20, 20]} />
              <meshPhysicalMaterial
                color="#cbd5e1"
                emissive="#1e293b"
                emissiveIntensity={0.25}
                transmission={0.72}
                roughness={0.1}
                ior={1.48}
              />
            </mesh>
          );
        })}

        {/* Mentor (39 years) */}
        <mesh ref={mentorRef} position={[4.2, 2.6, 0]}>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#10b981"
            emissiveIntensity={mentorJoined ? 1.1 : 0.45}
            metalness={0.88}
            roughness={0.16}
          />
        </mesh>
      </group>
    </group>
  );
}
