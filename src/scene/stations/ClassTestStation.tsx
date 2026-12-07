import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { getLabelTexture } from '../materials';

interface ClassTestStationProps {
  currentShot: number;
}

const SCORES = [1, 2, 3, 4, 5, 6];
const COUNTS = [2, 4, 6, 7, 3, 2];
const SORTED_SCORES = SCORES.flatMap((s, idx) => Array(COUNTS[idx]).fill(s) as number[]);

export function ClassTestStation({ currentShot }: ClassTestStationProps) {
  const isActive = currentShot >= 1 && currentShot <= 6;
  const barRefs = useRef<(THREE.Group | null)[]>([]);
  const tokenRefs = useRef<(THREE.Group | null)[]>([]);
  const beamRef = useRef<THREE.Group>(null);
  const fulcrumRef = useRef<THREE.Group>(null);

  const pktTextures = useMemo(
    () => SCORES.map((s) => getLabelTexture(`${s} pkt`, { fontSize: 36, width: 180, height: 74 })),
    []
  );
  const countTextures = useMemo(
    () => COUNTS.map((c) => getLabelTexture(String(c), { color: '#34d399', fontSize: 44, width: 128, height: 74 })),
    []
  );
  const fulcrumTex = useMemo(
    () => getLabelTexture('3,46 (83/24)', { color: '#34d399', fontSize: 36, width: 320, height: 84 }),
    []
  );
  const tok12Tex = useMemo(
    () => getLabelTexture('12. (3)', { color: '#34d399', fontSize: 36, width: 190, height: 74 }),
    []
  );
  const tok13Tex = useMemo(
    () => getLabelTexture('13. (4)', { color: '#34d399', fontSize: 36, width: 190, height: 74 }),
    []
  );

  // Fulcrum x offset relative to station center: mean = 83/24 ≈ 3.4583; scores 1..6 map to x = (s - 3.5) * 1.4
  const fulcrumX = (83 / 24 - 3.5) * 1.4;

  useFrame((_, rawDelta) => {
    if (currentShot > 8) return;
    const dt = Math.min(rawDelta, 0.4);
    const speed = 1 - Math.exp(-6.5 * dt);

    const isBalanceShot = currentShot === 2;
    const barBaseY = isBalanceShot ? 1.05 : 0.12;

    // Animate 6 bars
    SCORES.forEach((score, idx) => {
      const grp = barRefs.current[idx];
      if (!grp) return;

      const baseX = (score - 3.5) * 1.4;
      let targetY = isActive ? barBaseY : -4.0;
      let targetScale = isActive ? 1 : 0.01;
      let targetZ = 0;

      // Shot 06 (id=5) & Shot 07 (id=6): bars 1 & 2 drift away ("świat się zawęża")
      if ((currentShot === 5 || currentShot === 6) && score <= 2) {
        targetY = 6.5;
        targetZ = -4.0;
        targetScale = 0.15;
      }

      grp.position.x = THREE.MathUtils.lerp(grp.position.x, baseX, speed);
      grp.position.y = THREE.MathUtils.lerp(grp.position.y, targetY, speed);
      grp.position.z = THREE.MathUtils.lerp(grp.position.z, targetZ, speed);
      grp.scale.setScalar(THREE.MathUtils.lerp(grp.scale.x, targetScale, speed));
    });

    // Beam & triangular fulcrum rise prominently on Shot 03 (id=2)
    if (beamRef.current) {
      beamRef.current.position.y = THREE.MathUtils.lerp(
        beamRef.current.position.y,
        isBalanceShot ? 0.96 : 0.06,
        speed
      );
    }
    if (fulcrumRef.current) {
      fulcrumRef.current.scale.setScalar(
        THREE.MathUtils.lerp(fulcrumRef.current.scale.x, isBalanceShot ? 1 : 0.01, speed)
      );
    }

    // 24 tokens row for Shot 04 (id=3)
    SORTED_SCORES.forEach((_, idx) => {
      const grp = tokenRefs.current[idx];
      if (!grp) return;
      const showTokens = currentShot === 3;
      const isMid = idx === 11 || idx === 12;
      const targetY = showTokens ? (isMid ? 1.45 : 0.8) : -2.0;
      const targetS = showTokens ? (isMid ? 1.35 : 1.05) : 0.01;
      grp.position.y = THREE.MathUtils.lerp(grp.position.y, targetY, speed);
      grp.scale.setScalar(THREE.MathUtils.lerp(grp.scale.x, targetS, speed));
    });
  });

  return (
    <group position={[40, 0, 0]}>
      {/* Balance Beam */}
      <group ref={beamRef} position={[0, 0.06, 0]}>
        <RoundedBox args={[8.8, 0.16, 1.35]} radius={0.05} smoothness={3}>
          <meshStandardMaterial color="#1e293b" metalness={0.88} roughness={0.22} />
        </RoundedBox>
      </group>

      {/* Tall Visible Triangular Fulcrum at 83/24 ≈ 3.46 */}
      <group ref={fulcrumRef} position={[fulcrumX, 0, 0]} scale={0.01}>
        <mesh position={[0, 0.45, 0]} rotation={[0, Math.PI / 2, 0]}>
          <coneGeometry args={[0.56, 0.9, 3]} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#10b981"
            emissiveIntensity={1.4}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.42, 0.85]}>
          <planeGeometry args={[2.1, 0.54]} />
          <meshBasicMaterial map={fulcrumTex} transparent />
        </mesh>
      </group>

      {/* 6 Glass Histogram Bars (true proportional heights: 2,4,6,7,3,2) */}
      {SCORES.map((score, idx) => {
        const h = COUNTS[idx] * 0.52;
        const isMode = score === 4;
        const isHighlighted =
          (currentShot === 4 && isMode) ||
          (currentShot === 6 && score > 2 && !isMode);
        const isDimmed =
          (currentShot === 4 && !isMode) ||
          (currentShot === 6 && isMode) ||
          ((currentShot === 5 || currentShot === 6) && score <= 2);

        const barColor = isHighlighted ? '#34d399' : isDimmed ? '#334155' : '#e2e8f0';
        const emissive = isHighlighted ? '#10b981' : isDimmed ? '#000000' : '#1e293b';
        const emissiveInt = isHighlighted ? 1.15 : isDimmed ? 0 : 0.25;

        return (
          <group
            key={score}
            ref={(el) => {
              barRefs.current[idx] = el;
            }}
            position={[(score - 3.5) * 1.4, 0.12, 0]}
          >
            <RoundedBox args={[0.88, h, 0.88]} radius={0.08} smoothness={4} position={[0, h / 2, 0]}>
              <meshPhysicalMaterial
                color={barColor}
                emissive={emissive}
                emissiveIntensity={emissiveInt}
                transmission={isDimmed ? 0.2 : 0.72}
                roughness={0.1}
                metalness={0.06}
                ior={1.48}
                thickness={0.7}
                opacity={isDimmed ? 0.4 : 1}
                transparent
              />
            </RoundedBox>

            {/* Count above bar */}
            <mesh position={[0, h + 0.36, 0.2]}>
              <planeGeometry args={[0.75, 0.42]} />
              <meshBasicMaterial map={countTextures[idx]} transparent />
            </mesh>

            {/* Score label below bar */}
            <mesh position={[0, -0.26, 0.65]}>
              <planeGeometry args={[1.0, 0.4]} />
              <meshBasicMaterial map={pktTextures[idx]} transparent />
            </mesh>
          </group>
        );
      })}

      {/* 24 Ascending Glass Tokens for Median Shot (id=3) */}
      <group position={[0, 0, 3.6]}>
        {SORTED_SCORES.map((val, idx) => {
          const isMid12 = idx === 11;
          const isMid13 = idx === 12;
          const isMid = isMid12 || isMid13;
          const x = (idx - 11.5) * 0.34;
          return (
            <group
              key={idx}
              ref={(el) => {
                tokenRefs.current[idx] = el;
              }}
              position={[x, -2.0, 0]}
              scale={0.01}
            >
              <mesh>
                <cylinderGeometry args={[0.13, 0.13, 0.22 + val * 0.08, 22]} />
                <meshPhysicalMaterial
                  color={isMid ? '#34d399' : '#cbd5e1'}
                  emissive={isMid ? '#10b981' : '#1e293b'}
                  emissiveIntensity={isMid ? 1.45 : 0.2}
                  transmission={0.68}
                  roughness={0.1}
                  ior={1.48}
                />
              </mesh>
              {isMid12 && (
                <mesh position={[-0.25, 0.55, 0.2]}>
                  <planeGeometry args={[1.05, 0.42]} />
                  <meshBasicMaterial map={tok12Tex} transparent />
                </mesh>
              )}
              {isMid13 && (
                <mesh position={[0.25, 0.55, 0.2]}>
                  <planeGeometry args={[1.05, 0.42]} />
                  <meshBasicMaterial map={tok13Tex} transparent />
                </mesh>
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}
