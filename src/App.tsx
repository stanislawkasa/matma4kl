import { Suspense, useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { SHOTS } from './data/storyboard';
import { StudioWorld } from './scene/StudioWorld';
import { HudOverlay } from './components/HudOverlay';

export function App() {
  const [currentShot, setCurrentShot] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const goTo = useCallback((idx: number) => {
    setCurrentShot(Math.max(0, Math.min(SHOTS.length - 1, idx)));
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentShot((s) => Math.max(0, s - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentShot((s) => Math.min(SHOTS.length - 1, s + 1));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== 'BUTTON') {
          e.preventDefault();
          handleNext();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(SHOTS.length - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, goTo]);

  return (
    <div className="stage-root">
      <div className="canvas-layer">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ fov: 42, near: 0.1, far: 160, position: SHOTS[0].camPos }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <StudioWorld currentShot={currentShot} reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </div>

      <HudOverlay
        currentShot={currentShot}
        reducedMotion={reducedMotion}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelect={goTo}
      />
    </div>
  );
}

export default App;
