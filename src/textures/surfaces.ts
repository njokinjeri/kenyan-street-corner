import * as THREE from 'three';
import { createCanvas, drawHandText, finalizeTexture, getCachedTexture } from './textureCache.ts';

export function makeKitengeTexture(
  bgHex: string,
  motif1: string,
  motif2: string
): THREE.CanvasTexture {
  return getCachedTexture(`kitenge_${bgHex}_${motif1}_${motif2}`, () => {
    const [c, ctx] = createCanvas(256, 256);
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 256);

    for (let gx = 0; gx < 256; gx += 64) {
      for (let gy = 0; gy < 256; gy += 64) {
        ctx.save();
        ctx.translate(gx + 32, gy + 32);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = motif1;
        ctx.fillRect(-18, -18, 36, 36);
        ctx.strokeStyle = '#fcf8ee';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-18, -18, 36, 36);

        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.fillStyle = motif2;
        ctx.fill();
        ctx.restore();
      }
    }
    return finalizeTexture(c, { repeat: true });
  });
}

export function makeGroundTexture(): THREE.CanvasTexture {
  return getCachedTexture('ground', () => {
    const [c, ctx] = createCanvas(1024, 1024);
    ctx.clearRect(0, 0, 1024, 1024);

    const grad = ctx.createRadialGradient(512, 512, 190, 512, 512, 485);
    grad.addColorStop(0, 'rgba(196, 172, 138, 0.98)');
    grad.addColorStop(0.58, 'rgba(208, 187, 155, 0.92)');
    grad.addColorStop(0.82, 'rgba(226, 212, 187, 0.55)');
    grad.addColorStop(1, 'rgba(244, 239, 228, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(512, 512, 490, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(138, 114, 84, 0.48)';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 46;
    ctx.beginPath();
    ctx.moveTo(210, 710);
    ctx.quadraticCurveTo(510, 740, 780, 690);
    ctx.moveTo(320, 650);
    ctx.lineTo(480, 585);
    ctx.moveTo(540, 690);
    ctx.lineTo(595, 595);
    ctx.moveTo(465, 575);
    ctx.quadraticCurveTo(445, 455, 345, 395);
    ctx.moveTo(465, 475);
    ctx.quadraticCurveTo(565, 430, 665, 375);
    ctx.stroke();

    const doorPatches: [number, number, number][] = [
      [345, 585, 58],
      [480, 565, 52],
      [595, 580, 48],
      [355, 415, 56],
      [535, 415, 54],
      [665, 435, 52],
      [795, 475, 48]
    ];
    doorPatches.forEach(([dx, dy, dr]) => {
      const pg = ctx.createRadialGradient(dx, dy, 6, dx, dy, dr);
      pg.addColorStop(0, 'rgba(122, 98, 70, 0.42)');
      pg.addColorStop(1, 'rgba(122, 98, 70, 0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(dx, dy, dr, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.strokeStyle = 'rgba(92, 76, 58, 0.52)';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(195, 765);
    ctx.quadraticCurveTo(490, 805, 795, 745);
    ctx.stroke();

    const grassZones: [number, number, number][] = [
      [245, 340, 66],
      [745, 315, 74],
      [790, 565, 70],
      [310, 810, 72],
      [655, 815, 68],
      [195, 615, 60]
    ];
    grassZones.forEach(([gx, gy, gr]) => {
      const g = ctx.createRadialGradient(gx, gy, 5, gx, gy, gr);
      g.addColorStop(0, 'rgba(94, 134, 66, 0.68)');
      g.addColorStop(0.68, 'rgba(126, 158, 88, 0.36)');
      g.addColorStop(1, 'rgba(126, 158, 88, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(gx, gy, gr, 0, Math.PI * 2);
      ctx.fill();
    });

    for (let i = 0; i < 2000; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.sqrt(Math.random()) * 425;
      const x = 512 + Math.cos(ang) * rad;
      const y = 512 + Math.sin(ang) * rad;
      ctx.fillStyle = Math.random() > 0.48 ? 'rgba(84, 66, 48, 0.18)' : 'rgba(255, 248, 236, 0.22)';
      ctx.fillRect(x, y, 2 + Math.random() * 3, 2 + Math.random() * 3);
    }

    return finalizeTexture(c);
  });
}

export function makeMabatiTexture(rustLevel = 0.65): THREE.CanvasTexture {
  return getCachedTexture(`mabati_${rustLevel}`, () => {
    const [c, ctx] = createCanvas(512, 512);
    ctx.fillStyle = '#9aa1a8';
    ctx.fillRect(0, 0, 512, 512);

    for (let x = 0; x < 512; x += 16) {
      const g = ctx.createLinearGradient(x, 0, x + 16, 0);
      g.addColorStop(0, '#6e757d');
      g.addColorStop(0.45, '#cfd5dc');
      g.addColorStop(1, '#686e75');
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, 16, 512);
    }

    [170, 342].forEach((sy) => {
      ctx.fillStyle = 'rgba(38, 33, 29, 0.55)';
      ctx.fillRect(0, sy, 512, 4);
      ctx.fillStyle = 'rgba(156, 72, 32, 0.45)';
      ctx.fillRect(0, sy + 4, 512, 10);
    });

    const streakCount = Math.floor(38 * rustLevel);
    for (let i = 0; i < streakCount; i++) {
      const sx = Math.floor(Math.random() * 32) * 16 + 6;
      const sy = Math.random() > 0.4 ? (Math.random() > 0.5 ? 170 : 342) : Math.random() * 140;
      const len = 45 + Math.random() * 145;
      const w = 5 + Math.random() * 9;

      ctx.fillStyle = '#3b2416';
      ctx.beginPath();
      ctx.arc(sx + 2, sy, 2.5, 0, Math.PI * 2);
      ctx.fill();

      const rg = ctx.createLinearGradient(0, sy, 0, sy + len);
      rg.addColorStop(0, 'rgba(138, 56, 22, 0.78)');
      rg.addColorStop(0.55, 'rgba(166, 82, 34, 0.44)');
      rg.addColorStop(1, 'rgba(166, 82, 34, 0)');
      ctx.fillStyle = rg;
      ctx.fillRect(sx - w * 0.3, sy, w, len);
    }

    return finalizeTexture(c, { repeat: true });
  });
}

export function makeWeatheredWallTexture(
  baseHex: string,
  trimHex: string | null = null
): THREE.CanvasTexture {
  return getCachedTexture(`wall_${baseHex}_${trimHex || 'none'}`, () => {
    const [c, ctx] = createCanvas(512, 512);
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);

    if (trimHex) {
      ctx.fillStyle = trimHex;
      ctx.fillRect(0, 330, 512, 182);
    }

    for (let x = 64; x < 512; x += 64) {
      ctx.fillStyle = 'rgba(30, 24, 20, 0.22)';
      ctx.fillRect(x, 0, 2, 512);
      ctx.fillStyle = 'rgba(255, 250, 240, 0.14)';
      ctx.fillRect(x + 2, 0, 2, 512);
    }

    for (let i = 0; i < 42; i++) {
      const px = Math.random() * 512;
      const py = Math.random() * 480;
      const pw = 6 + Math.random() * 24;
      const ph = 4 + Math.random() * 14;
      ctx.fillStyle =
        Math.random() > 0.45 ? 'rgba(128, 124, 118, 0.34)' : 'rgba(142, 66, 30, 0.28)';
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 3);
      ctx.fill();
    }

    for (let d = 0; d < 18; d++) {
      const dx = Math.random() * 512;
      const dg = ctx.createLinearGradient(0, 0, 0, 120 + Math.random() * 140);
      dg.addColorStop(0, 'rgba(42, 34, 26, 0.24)');
      dg.addColorStop(1, 'rgba(42, 34, 26, 0)');
      ctx.fillStyle = dg;
      ctx.fillRect(dx, 0, 6 + Math.random() * 10, 240);
    }

    const mudGrad = ctx.createLinearGradient(0, 390, 0, 512);
    mudGrad.addColorStop(0, 'rgba(126, 94, 62, 0)');
    mudGrad.addColorStop(0.6, 'rgba(126, 94, 62, 0.34)');
    mudGrad.addColorStop(1, 'rgba(98, 70, 44, 0.62)');
    ctx.fillStyle = mudGrad;
    ctx.fillRect(0, 390, 512, 122);

    return finalizeTexture(c);
  });
}

export function makeWoodTexture(baseHex = '#8d6744', darkHex = '#593e26'): THREE.CanvasTexture {
  return getCachedTexture(`wood_${baseHex}_${darkHex}`, () => {
    const [c, ctx] = createCanvas(256, 256);
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y += 32) {
      ctx.fillStyle = y % 64 === 0 ? 'rgba(255,245,230,0.08)' : 'rgba(30,18,8,0.1)';
      ctx.fillRect(0, y, 256, 32);
      ctx.fillStyle = darkHex;
      ctx.fillRect(0, y, 256, 2);
    }
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = 'rgba(42, 28, 16, 0.14)';
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 28, 1.5);
    }

    return finalizeTexture(c, { repeat: true });
  });
}

export function makeFruitSkinTexture(
  baseColor: string,
  spotColor: string,
  stripeColor: string | null = null
): THREE.CanvasTexture {
  return getCachedTexture(`fruit_${baseColor}_${spotColor}_${stripeColor || 'none'}`, () => {
    const [c, ctx] = createCanvas(128, 128);
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, 128, 128);

    if (stripeColor) {
      ctx.fillStyle = stripeColor;
      for (let i = 0; i < 128; i += 16) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 8, 0);
        ctx.lineTo(i + 5, 128);
        ctx.lineTo(i - 3, 128);
        ctx.closePath();
        ctx.fill();
      }
    }

    const grad = ctx.createRadialGradient(42, 42, 6, 64, 64, 68);
    grad.addColorStop(0, 'rgba(255, 255, 230, 0.3)');
    grad.addColorStop(0.6, spotColor);
    grad.addColorStop(1, 'rgba(30, 20, 10, 0.24)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);

    for (let s = 0; s < 55; s++) {
      ctx.fillStyle = 'rgba(60, 40, 20, 0.16)';
      ctx.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
    }

    return finalizeTexture(c);
  });
}

export function makeChippedGasCylinderTexture(
  paintHex: string,
  brandText: string,
  stripeHex: string
): THREE.CanvasTexture {
  return getCachedTexture(`cyl_v2_${paintHex}_${brandText}`, () => {
    const [c, ctx] = createCanvas(256, 256);
    ctx.fillStyle = paintHex;
    ctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = stripeHex;
    ctx.fillRect(0, 96, 256, 64);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawHandText(ctx, brandText, 128, 128, '400 32px "Anton", sans-serif', '#fffdf8', -0.02);

    for (let i = 0; i < 90; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const w = 4 + Math.random() * 18;
      const h = 2 + Math.random() * 7;
      ctx.fillStyle =
        Math.random() > 0.45 ? 'rgba(130, 138, 145, 0.58)' : 'rgba(110, 52, 24, 0.52)';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 2);
      ctx.fill();
    }

    const botGrad = ctx.createLinearGradient(0, 210, 0, 256);
    botGrad.addColorStop(0, 'rgba(35, 30, 25, 0)');
    botGrad.addColorStop(1, 'rgba(35, 30, 25, 0.45)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, 210, 256, 46);

    return finalizeTexture(c, { anisotropy: 4 });
  });
}
