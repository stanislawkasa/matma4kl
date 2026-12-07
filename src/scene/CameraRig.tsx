import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SHOTS } from '../data/storyboard';

interface CameraRigProps {
  currentShot: number;
  reducedMotion: boolean;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function CameraRig({ currentShot, reducedMotion }: CameraRigProps) {
  const { camera } = useThree();
  const initializedRef = useRef(false);

  const fromPos = useRef(new THREE.Vector3(...SHOTS[0].camPos));
  const toPos = useRef(new THREE.Vector3(...SHOTS[0].camPos));
  const fromTarget = useRef(new THREE.Vector3(...SHOTS[0].camTarget));
  const toTarget = useRef(new THREE.Vector3(...SHOTS[0].camTarget));
  const currentLookAt = useRef(new THREE.Vector3(...SHOTS[0].camTarget));
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    const shot = SHOTS[currentShot] ?? SHOTS[0];
    if (!initializedRef.current) {
      camera.position.set(...shot.camPos);
      currentLookAt.current.set(...shot.camTarget);
      camera.lookAt(currentLookAt.current);
      fromPos.current.set(...shot.camPos);
      toPos.current.set(...shot.camPos);
      fromTarget.current.set(...shot.camTarget);
      toTarget.current.set(...shot.camTarget);
      startTimeRef.current = performance.now() - 5000;
      initializedRef.current = true;
      return;
    }

    fromPos.current.copy(camera.position);
    toPos.current.set(...shot.camPos);
    fromTarget.current.copy(currentLookAt.current);
    toTarget.current.set(...shot.camTarget);
    startTimeRef.current = performance.now();
  }, [currentShot, camera]);

  useFrame((state) => {
    const duration = reducedMotion ? 0.25 : 1.35;
    const elapsedSec = (performance.now() - startTimeRef.current) / 1000;
    const progress = Math.min(1, Math.max(0, elapsedSec / duration));

    const e = easeInOutCubic(progress);
    const basePos = new THREE.Vector3().lerpVectors(fromPos.current, toPos.current, e);
    const baseTarget = new THREE.Vector3().lerpVectors(fromTarget.current, toTarget.current, e);

    // Subtle pull-back drift on the final cheatsheet shot
    if (!reducedMotion && currentShot === SHOTS.length - 1 && progress >= 1) {
      const drift = Math.sin(state.clock.elapsedTime * 0.25) * 0.5 + 0.5;
      basePos.z += drift;
      basePos.y += drift * 0.12;
    }

    // Subtle mouse parallax
    if (!reducedMotion) {
      basePos.x += state.pointer.x * 0.35;
      basePos.y += state.pointer.y * 0.2;
    }

    camera.position.copy(basePos);
    currentLookAt.current.copy(baseTarget);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
