import * as THREE from 'three';

const textureCache: Record<string, THREE.CanvasTexture> = {};

export function getCachedTexture(
  key: string,
  builder: () => THREE.CanvasTexture
): THREE.CanvasTexture {
  if (!textureCache[key]) {
    textureCache[key] = builder();
  }
  return textureCache[key];
}

export function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to acquire 2D canvas context');
  }
  return [c, ctx];
}

export function finalizeTexture(
  canvas: HTMLCanvasElement,
  options: { repeat?: boolean; anisotropy?: number } = {}
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (options.repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  if (options.anisotropy) {
    tex.anisotropy = options.anisotropy;
  }
  return tex;
}

export function drawHandText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  fontStr: string,
  fillStyle: string,
  baseTilt = -0.02,
  strokeStyle: string | null = null
): void {
  ctx.save();
  ctx.font = fontStr;
  const align = ctx.textAlign || 'left';
  const totalW = ctx.measureText(text).width;
  let curX = x;
  if (align === 'center') curX = x - totalW * 0.5;
  else if (align === 'right') curX = x - totalW;

  ctx.textAlign = 'left';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i] ?? '';
    const cw = ctx.measureText(ch).width;
    const seed = (ch.charCodeAt(0) * 17 + i * 31) % 100;
    const jitterY = ((seed % 7) - 3) * 0.9;
    const jitterRot = baseTilt + ((seed % 9) - 4) * 0.008;

    ctx.save();
    ctx.translate(curX + cw * 0.5, y + jitterY);
    ctx.rotate(jitterRot);
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 4;
      ctx.strokeText(ch, -cw * 0.5, 0);
    }
    ctx.fillStyle = fillStyle;
    ctx.fillText(ch, -cw * 0.5, 0);
    ctx.restore();

    curX += cw;
  }
  ctx.restore();
}
