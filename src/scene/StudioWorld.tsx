import { useState } from 'react';
import {
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  PerformanceMonitor,
} from '@react-three/drei';
import { Bloom, DepthOfField, EffectComposer, Noise } from '@react-three/postprocessing';
import { SHOTS } from '../data/storyboard';
import { CameraRig } from './CameraRig';
import { IntroStation } from './stations/IntroStation';
import { ClassTestStation } from './stations/ClassTestStation';
import { BillionaireStation } from './stations/BillionaireStation';
import { DcaStation } from './stations/DcaStation';
import { ModeStation } from './stations/ModeStation';
import { RealLifeStation } from './stations/RealLifeStation';
import { ClassicProbStation } from './stations/ClassicProbStation';
import { ConditionalStation } from './stations/ConditionalStation';
import { SimpsonStation } from './stations/SimpsonStation';
import { CheatsheetStation } from './stations/CheatsheetStation';

interface StudioWorldProps {
  currentShot: number;
  reducedMotion: boolean;
}

export function StudioWorld({ currentShot, reducedMotion }: StudioWorldProps) {
  const [dofEnabled, setDofEnabled] = useState(true);
  const shot = SHOTS[currentShot] ?? SHOTS[0];
  const activeX = shot.camTarget[0];

  return (
    <>
      <color attach="background" args={['#020409']} />
      <fog attach="fog" args={['#020409', 22, 60]} />

      <PerformanceMonitor
        onDecline={() => setDofEnabled(false)}
        onIncline={() => setDofEnabled(true)}
      />

      <CameraRig currentShot={currentShot} reducedMotion={reducedMotion} />

      {/* Studio HDRI with crisp high-contrast softboxes for authentic glass refraction & reflections */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 5, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={3.5}
            color="#f8fafc"
            scale={[24, 5, 1]}
            position={[0, 12, 2]}
          />
          <Lightformer
            form="ring"
            intensity={2.4}
            color="#34d399"
            scale={11}
            position={[-14, 5, -6]}
          />
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#cbd5e1"
            scale={[16, 4, 1]}
            position={[14, 4, 8]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#fbbf24"
            scale={[10, 3, 1]}
            position={[0, -5, 12]}
          />
        </group>
      </Environment>

      {/* Focused studio lighting: dark atmosphere with crisp specular highlights */}
      <ambientLight intensity={0.22} />
      <directionalLight position={[activeX + 8, 16, 12]} intensity={1.45} color="#f8fafc" />
      <directionalLight position={[activeX - 10, 8, 8]} intensity={0.55} color="#94a3b8" />
      <pointLight
        position={[activeX, 5.0, 5]}
        intensity={18}
        distance={30}
        decay={2}
        color={shot.kickerTone === 'danger' ? '#f87171' : '#34d399'}
      />

      {/* Deep obsidian reflective gallery floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[195, -0.02, 0]} receiveShadow>
        <planeGeometry args={[460, 100]} />
        <MeshReflectorMaterial
          blur={[400, 120]}
          resolution={512}
          mixBlur={1.0}
          mixStrength={2.2}
          roughness={0.32}
          depthScale={1.0}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#020308"
          metalness={0.85}
          mirror={0.42}
        />
      </mesh>

      {/* Subtle architectural horizon guide rail */}
      <mesh position={[195, 0.005, -2.5]}>
        <boxGeometry args={[430, 0.015, 0.035]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.25} />
      </mesh>

      {/* All 10 stations in one continuous 3D world */}
      <IntroStation currentShot={currentShot} reducedMotion={reducedMotion} />
      <ClassTestStation currentShot={currentShot} />
      <BillionaireStation currentShot={currentShot} />
      <DcaStation currentShot={currentShot} />
      <ModeStation currentShot={currentShot} />
      <RealLifeStation currentShot={currentShot} />
      <ClassicProbStation currentShot={currentShot} reducedMotion={reducedMotion} />
      <ConditionalStation currentShot={currentShot} reducedMotion={reducedMotion} />
      <SimpsonStation currentShot={currentShot} />
      <CheatsheetStation currentShot={currentShot} />

      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={1.0} intensity={0.55} />
        {dofEnabled && !reducedMotion ? (
          <DepthOfField target={shot.camTarget} focalLength={0.02} bokehScale={1.1} />
        ) : (
          <></>
        )}
        <Noise opacity={0.018} />
      </EffectComposer>
    </>
  );
}
