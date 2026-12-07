import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { getLabelTexture } from '../materials';

interface ModeStationProps {
  currentShot: number;
}

const SETS = [
  {
    x: -4.2,
    title: '2, 3, 3, 5, 7 → D = 3',
    bars: [
      { label: '2', count: 1, mode: false },
      { label: '3', count: 2, mode: true },
      { label: '5', count: 1, mode: false },
      { label: '7', count: 1, mode: false },
    ],
  },
  {
    x: 0,
    title: '1, 2, 3, 4, 5 → brak',
    bars: [
      { label: '1', count: 1, mode: false },
      { label: '2', count: 1, mode: false },
      { label: '3', count: 1, mode: false },
      { label: '4', count: 1, mode: false },
      { label: '5', count: 1, mode: false },
    ],
  },
  {
    x: 4.2,
    title: '2, 2, 4, 4, 6 → D = 2 i 4',
    bars: [
      { label: '2', count: 2, mode: true },
      { label: '4', count: 2, mode: true },
      { label: '6', count: 1, mode: false },
    ],
  },
];

export function ModeStation({ currentShot: _currentShot }: ModeStationProps) {
  const labels = useMemo(
    () => SETS.map((s) => getLabelTexture(s.title, { fontSize: 30, width: 380, height: 80 })),
    []
  );

  return (
    <group position={[160, 0, 0]}>
      {SETS.map((set, sIdx) => (
        <group key={set.title} position={[set.x, 0, 0]}>
          <RoundedBox args={[3.4, 0.16, 2.0]} radius={0.05} smoothness={3} position={[0, 0.08, 0]}>
            <meshStandardMaterial color="#161f30" metalness={0.85} roughness={0.22} />
          </RoundedBox>

          {set.bars.map((b, bIdx) => {
            const x = (bIdx - (set.bars.length - 1) / 2) * 0.56;
            const h = b.count * 0.85;
            return (
              <RoundedBox
                key={b.label}
                args={[0.42, h, 0.42]}
                radius={0.06}
                smoothness={3}
                position={[x, 0.16 + h / 2, 0]}
              >
                <meshPhysicalMaterial
                  color={b.mode ? '#34d399' : '#cbd5e1'}
                  emissive={b.mode ? '#10b981' : '#1e293b'}
                  emissiveIntensity={b.mode ? 1.15 : 0.25}
                  transmission={0.7}
                  roughness={0.1}
                  ior={1.48}
                />
              </RoundedBox>
            );
          })}

          <mesh position={[0, 2.3, 0]}>
            <planeGeometry args={[2.8, 0.58]} />
            <meshBasicMaterial map={labels[sIdx]} transparent />
          </mesh>
        </group>
      ))}
    </group>
  );
}
