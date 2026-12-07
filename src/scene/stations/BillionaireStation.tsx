import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { getLabelTexture } from '../materials';

interface BillionaireStationProps {
  currentShot: number;
}

const SALARIES = [4500, 5000, 5200, 5800, 6000, 6300, 6800, 7500, 8200, 9700];

export function BillionaireStation({ currentShot }: BillionaireStationProps) {
  const isBillionaireIn = currentShot >= 8;
  const beamGroupRef = useRef<THREE.Group>(null);
  const goldBlockRef = useRef<THREE.Mesh>(null);
  const meanMarkerRef = useRef<THREE.Mesh>(null);
  const medianMarkerRef = useRef<THREE.Mesh>(null);

  const meanLabelBefore = useMemo(
    () => getLabelTexture('Średnia: 6 500 zł', { color: '#e2e8f0', fontSize: 34, width: 360, height: 86 }),
    []
  );
  const meanLabelAfter = useMemo(
    () => getLabelTexture('Średnia: ≈ 915 000 zł', { color: '#f87171', fontSize: 34, width: 410, height: 86 }),
    []
  );
  const medianLabelBefore = useMemo(
    () => getLabelTexture('Mediana: 6 150 zł', { color: '#34d399', fontSize: 34, width: 360, height: 86 }),
    []
  );
  const medianLabelAfter = useMemo(
    () => getLabelTexture('Mediana: 6 300 zł', { color: '#34d399', fontSize: 34, width: 360, height: 86 }),
    []
  );

  useFrame((_, rawDelta) => {
    if (currentShot < 5 || currentShot > 11) return;
    const dt = Math.min(rawDelta, 0.4);
    const speed = 1 - Math.exp(-6.0 * dt);

    if (beamGroupRef.current) {
      const targetRotZ = isBillionaireIn ? -0.22 : 0;
      beamGroupRef.current.rotation.z = THREE.MathUtils.lerp(beamGroupRef.current.rotation.z, targetRotZ, speed);
    }

    if (goldBlockRef.current) {
      const targetY = isBillionaireIn ? 1.0 : 7.5;
      const targetScale = isBillionaireIn ? 1 : 0.01;
      goldBlockRef.current.position.y = THREE.MathUtils.lerp(goldBlockRef.current.position.y, targetY, speed);
      goldBlockRef.current.scale.setScalar(THREE.MathUtils.lerp(goldBlockRef.current.scale.x, targetScale, speed));
    }

    if (meanMarkerRef.current) {
      const targetX = isBillionaireIn ? 3.2 : -0.1;
      meanMarkerRef.current.position.x = THREE.MathUtils.lerp(meanMarkerRef.current.position.x, targetX, speed);
    }

    if (medianMarkerRef.current) {
      const targetX = isBillionaireIn ? -0.6 : -0.8;
      medianMarkerRef.current.position.x = THREE.MathUtils.lerp(medianMarkerRef.current.position.x, targetX, speed);
    }
  });

  return (
    <group position={[80, 0, 0]}>
      {/* Central Fulcrum */}
      <mesh position={[0, 0.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <coneGeometry args={[0.55, 1.0, 3]} />
        <meshStandardMaterial color="#475569" metalness={0.88} roughness={0.22} />
      </mesh>

      {/* Tilting Beam + 10 Glass Tokens + Gold Monolith */}
      <group ref={beamGroupRef} position={[0, 1.05, 0]}>
        <RoundedBox args={[9.2, 0.16, 1.4]} radius={0.05} smoothness={3}>
          <meshStandardMaterial color="#1e293b" metalness={0.88} roughness={0.22} />
        </RoundedBox>

        {SALARIES.map((sal, idx) => {
          const x = -3.7 + idx * 0.6;
          const h = 0.28 + (sal / 10000) * 0.6;
          return (
            <mesh key={sal} position={[x, 0.08 + h / 2, 0]}>
              <cylinderGeometry args={[0.21, 0.21, h, 24]} />
              <meshPhysicalMaterial
                color="#e2e8f0"
                emissive="#1e293b"
                emissiveIntensity={0.25}
                transmission={0.72}
                roughness={0.1}
                ior={1.48}
                thickness={0.5}
              />
            </mesh>
          );
        })}

        {/* Massive Gold Billionaire Ingot */}
        <RoundedBox
          ref={goldBlockRef}
          args={[1.5, 1.75, 1.05]}
          radius={0.1}
          smoothness={4}
          position={[3.45, 7.5, 0]}
          scale={0.01}
        >
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#d97706"
            emissiveIntensity={0.65}
            metalness={0.94}
            roughness={0.14}
          />
        </RoundedBox>
      </group>

      {/* Mean & Median Indicator Pucks */}
      <mesh ref={meanMarkerRef} position={[-0.1, 2.85, 0.9]}>
        <sphereGeometry args={[0.15, 20, 20]} />
        <meshStandardMaterial
          color={isBillionaireIn ? '#ef4444' : '#e2e8f0'}
          emissive={isBillionaireIn ? '#ef4444' : '#000000'}
          emissiveIntensity={isBillionaireIn ? 1.4 : 0}
        />
        <mesh position={[0, 0.5, 0]}>
          <planeGeometry args={[2.5, 0.56]} />
          <meshBasicMaterial map={isBillionaireIn ? meanLabelAfter : meanLabelBefore} transparent />
        </mesh>
      </mesh>

      <mesh ref={medianMarkerRef} position={[-0.8, 0.25, 1.4]}>
        <sphereGeometry args={[0.15, 20, 20]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.4} />
        <mesh position={[0, 0.48, 0]}>
          <planeGeometry args={[2.3, 0.54]} />
          <meshBasicMaterial map={isBillionaireIn ? medianLabelAfter : medianLabelBefore} transparent />
        </mesh>
      </mesh>
    </group>
  );
}
