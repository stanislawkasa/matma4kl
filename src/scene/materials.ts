import * as THREE from 'three';

export const COLORS = {
  bg: '#05070c',
  emerald: '#10b981',
  emeraldBright: '#34d399',
  crimson: '#ef4444',
  crimsonBright: '#f87171',
  gold: '#f59e0b',
  goldBright: '#fbbf24',
  slate: '#334155',
  slateLight: '#64748b',
  ice: '#94a3b8',
  white: '#f8fafc',
};

const textureCache = new Map<string, THREE.CanvasTexture>();

/**
 * Tworzy i cache'uje ostrą teksturę etykiety z polskimi znakami bez zewnętrznych zapytań sieciowych.
 */
export function getLabelTexture(
  text: string,
  options?: { color?: string; bg?: string; fontSize?: number; width?: number; height?: number }
): THREE.CanvasTexture {
  const color = options?.color ?? '#f8fafc';
  const bg = options?.bg ?? 'rgba(10, 15, 26, 0.78)';
  const fontSize = options?.fontSize ?? 42;
  const width = options?.width ?? 512;
  const height = options?.height ?? 128;

  const key = `${text}|${color}|${bg}|${fontSize}|${width}x${height}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, width, height);

  if (bg !== 'transparent') {
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(6, 6, width - 12, height - 12, 22);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  ctx.fillStyle = color;
  ctx.font = `600 ${fontSize}px "Inter", "Segoe UI", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

const diceFaceCache = new Map<number, THREE.CanvasTexture>();

export function getGlassDiceFaceTexture(value: number): THREE.CanvasTexture {
  const cached = diceFaceCache.get(value);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0d1422';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 236);

  const pips: Record<number, [number, number][]> = {
    1: [[128, 128]],
    2: [
      [74, 74],
      [182, 182],
    ],
    3: [
      [74, 74],
      [128, 128],
      [182, 182],
    ],
    4: [
      [74, 74],
      [182, 74],
      [74, 182],
      [182, 182],
    ],
    5: [
      [74, 74],
      [182, 74],
      [128, 128],
      [74, 182],
      [182, 182],
    ],
    6: [
      [74, 68],
      [182, 68],
      [74, 128],
      [182, 128],
      [74, 188],
      [182, 188],
    ],
  };

  ctx.fillStyle = '#f8fafc';
  for (const [px, py] of pips[value] ?? []) {
    ctx.beginPath();
    ctx.arc(px, py, 19, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  diceFaceCache.set(value, tex);
  return tex;
}
