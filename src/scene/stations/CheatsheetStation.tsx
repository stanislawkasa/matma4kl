import { Float, RoundedBox } from '@react-three/drei';

interface CheatsheetStationProps {
  currentShot: number;
}

export function CheatsheetStation({ currentShot }: CheatsheetStationProps) {
  const isNear = currentShot >= 23;

  return (
    <group position={[380, 0, 0]}>
      {isNear &&
        Array.from({ length: 8 }, (_, idx) => {
          const angle = (idx - 3.5) * 0.28;
          const radius = 6.2;
          const x = Math.sin(angle) * radius;
          const z = -Math.cos(angle) * radius + 2.5;
          const y = 2.1 + (idx % 2) * 0.65;
          return (
            <Float key={idx} speed={1.2} rotationIntensity={0.15} floatIntensity={0.25}>
              <RoundedBox
                args={[1.6, 2.2, 0.14]}
                radius={0.08}
                smoothness={3}
                position={[x, y, z]}
                rotation={[0, -angle, 0]}
              >
                <meshPhysicalMaterial
                  color={idx % 3 === 0 ? '#34d399' : '#cbd5e1'}
                  emissive={idx % 3 === 0 ? '#10b981' : '#1e293b'}
                  emissiveIntensity={idx % 3 === 0 ? 0.65 : 0.2}
                  transmission={0.75}
                  roughness={0.1}
                  ior={1.48}
                />
              </RoundedBox>
            </Float>
          );
        })}
    </group>
  );
}
