import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface IntroStationProps {
  currentShot: number;
  reducedMotion: boolean;
}

const BIN_COUNTS = [2, 4, 6, 7, 3, 2]; // 36 candlesticks/tokens

export function IntroStation({ currentShot, reducedMotion }: IntroStationProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  const items = useMemo(() => {
    const list: {
      scatter: THREE.Vector3;
      histogram: THREE.Vector3;
      scatterScaleY: number;
      histScaleY: number;
      isDanger: boolean;
      phase: number;
    }[] = [];

    for (let i = 0; i < 36; i++) {
      const bin = Math.floor(i / 6);
      const sub = i % 6;
      const sx = (i - 18) * 0.25;
      const sy = 1.6 + Math.sin(i * 0.55) * 1.15 + Math.cos(i * 0.28) * 0.55;
      const sz = ((i % 4) - 1.5) * 0.9;

      const hx = (bin - 2.5) * 1.32 + (sub - 2.5) * 0.16;
      const hScale = BIN_COUNTS[bin] * 0.42;
      const hy = hScale / 2 + 0.05;

      list.push({
        scatter: new THREE.Vector3(sx, sy, sz),
        histogram: new THREE.Vector3(hx, hy, 0),
        scatterScaleY: 0.55 + ((i * 7) % 5) * 0.25,
        histScaleY: hScale,
        isDanger: (i * 5 + 2) % 7 === 0,
        phase: i * 0.4,
      });
    }
    return list;
  }, []);

  const morphRef = useRef(0);
  const fadeRef = useRef(1);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.4);
    const t = state.clock.elapsedTime;
    const isIntro = currentShot === 0;

    // Disperse and hide completely once leaving Shot 01
    const targetFade = isIntro ? 1 : 0;
    fadeRef.current = THREE.MathUtils.lerp(fadeRef.current, targetFade, 1 - Math.exp(-8.0 * dt));
    if (groupRef.current) {
      groupRef.current.visible = fadeRef.current > 0.02;
    }
    if (!groupRef.current?.visible) return;

    const targetMorph = reducedMotion ? 1 : 0.5 + 0.5 * Math.sin(t * 0.5);
    morphRef.current = THREE.MathUtils.lerp(morphRef.current, targetMorph, Math.min(1, dt * 3));

    for (let i = 0; i < items.length; i++) {
      const mesh = meshRefs.current[i];
      if (!mesh) continue;
      const it = items[i];
      mesh.position.lerpVectors(it.scatter, it.histogram, morphRef.current);
      if (!isIntro) {
        mesh.position.y += (1 - fadeRef.current) * 4.5;
      } else if (!reducedMotion) {
        mesh.position.y += Math.sin(t * 1.2 + it.phase) * 0.08 * (1 - morphRef.current);
      }
      const sy = THREE.MathUtils.lerp(it.scatterScaleY, it.histScaleY, morphRef.current) * fadeRef.current;
      mesh.scale.set(fadeRef.current, Math.max(0.001, sy), fadeRef.current);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {items.map((it, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          position={it.scatter}
        >
          <boxGeometry args={[0.15, 1, 0.15]} />
          <meshPhysicalMaterial
            color={it.isDanger ? '#f87171' : '#34d399'}
            emissive={it.isDanger ? '#ef4444' : '#10b981'}
            emissiveIntensity={it.isDanger ? 0.65 : 1.15}
            transmission={0.55}
            roughness={0.12}
            thickness={0.5}
            ior={1.45}
          />
        </mesh>
      ))}
    </group>
  );
}
