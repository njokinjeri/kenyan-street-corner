import * as THREE from 'three';
import { createCanvas, drawHandText, finalizeTexture, getCachedTexture } from './textureCache.ts';

export function makeMbogaSignBoard(): THREE.CanvasTexture {
  return getCachedTexture('mboga_header_board', () => {
    const [c, ctx] = createCanvas(1024, 300);
    ctx.fillStyle = '#6f4b2b';
    ctx.fillRect(0, 0, 1024, 300);
    for (let y = 0; y < 300; y += 60) {
      ctx.fillStyle = y % 120 === 0 ? 'rgba(255,245,220,0.08)' : 'rgba(20,12,6,0.12)';
      ctx.fillRect(0, y, 1024, 60);
      ctx.fillStyle = '#3b2614';
      ctx.fillRect(0, y, 1024, 3);
    }
    ctx.strokeStyle = '#fcf8ee';
    ctx.lineWidth = 8;
    ctx.strokeRect(14, 14, 996, 272);

    ctx.textAlign = 'center';
    drawHandText(
      ctx,
      'MAMA MBOGA',
      512,
      132,
      '700 72px "Plus Jakarta Sans", sans-serif',
      '#f8c332',
      -0.015,
      '#231d19'
    );
    drawHandText(
      ctx,
      'FRESH FRUIT & GREENS',
      512,
      226,
      '700 44px "Plus Jakarta Sans", sans-serif',
      '#fcf8ee',
      0.012
    );

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeFantaFrontTexture(): THREE.CanvasTexture {
  return getCachedTexture('fanta_front_v3', () => {
    const [c, ctx] = createCanvas(1024, 1024);
    ctx.fillStyle = '#f26518';
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.fillStyle = '#231d19';
    for (let x = 44; x < 980; x += 40) {
      ctx.beginPath();
      ctx.arc(x, 46, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    const cols = [
      { bg: '#d62828', label: '200 ML', price: '20/=' },
      { bg: '#287a42', label: '300 ML', price: '35/=' },
      { bg: '#26539c', label: '500 ML', price: '50/=' },
      { bg: '#e5a419', label: '1 LITRE', price: '80/=' }
    ];
    cols.forEach((col, i) => {
      const x = 72 + i * 222;
      const w = 206;
      const h = 142;
      ctx.fillStyle = col.bg;
      ctx.fillRect(x, 94, w, h);
      ctx.strokeStyle = '#fffdf7';
      ctx.lineWidth = 4;
      ctx.strokeRect(x, 94, w, h);
      ctx.textAlign = 'center';
      drawHandText(
        ctx,
        col.label,
        x + w * 0.5,
        146,
        '400 25px "Anton", sans-serif',
        '#fffdf7',
        i % 2 === 0 ? -0.02 : 0.02
      );
      drawHandText(
        ctx,
        col.price,
        x + w * 0.5,
        210,
        '400 44px "Anton", sans-serif',
        '#fffdf7',
        i % 2 === 0 ? 0.015 : -0.015
      );
    });

    ctx.fillStyle = '#e55812';
    ctx.fillRect(0, 620, 1024, 404);

    ctx.save();
    ctx.translate(295, 815);
    ctx.beginPath();
    ctx.arc(0, 0, 114, 0, Math.PI * 2);
    ctx.fillStyle = '#184e9c';
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    ctx.rotate(-0.14);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 50px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FANTA', 0, 18);
    ctx.restore();

    const stripeColors = ['#29824e', '#f5b027', '#672e82', '#d62828'];
    const flavors = ['PINEAPPLE', 'ORANGE', 'PASSION', 'BERRY'];
    stripeColors.forEach((sc, idx) => {
      const sx = 524 + idx * 112;
      const sw = 100;
      ctx.fillStyle = sc;
      ctx.fillRect(sx, 650, sw, 330);
      ctx.strokeStyle = '#fffdf7';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx, 650, sw, 330);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.beginPath();
      ctx.roundRect(sx + 30, 725, 40, 162, 12);
      ctx.fill();
      ctx.fillRect(sx + 40, 685, 20, 44);
      ctx.textAlign = 'center';
      drawHandText(
        ctx,
        flavors[idx] ?? '',
        sx + sw * 0.5,
        954,
        '700 14px "Plus Jakarta Sans", sans-serif',
        '#231d19',
        -0.03
      );
    });

    const mud = ctx.createLinearGradient(0, 910, 0, 1024);
    mud.addColorStop(0, 'rgba(110, 80, 52, 0)');
    mud.addColorStop(1, 'rgba(110, 80, 52, 0.52)');
    ctx.fillStyle = mud;
    ctx.fillRect(0, 910, 1024, 114);

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeFantaSideTexture(): THREE.CanvasTexture {
  return getCachedTexture('fanta_side_v3', () => {
    const [c, ctx] = createCanvas(1024, 1024);
    ctx.fillStyle = '#f26518';
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.fillStyle = '#f8c332';
    ctx.beginPath();
    ctx.roundRect(280, 300, 165, 360, 42);
    ctx.fill();
    ctx.fillRect(332, 165, 60, 145);
    ctx.fillStyle = '#184e9c';
    ctx.fillRect(326, 145, 72, 26);

    ctx.beginPath();
    ctx.arc(362, 480, 62, 0, Math.PI * 2);
    ctx.fillStyle = '#184e9c';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 26px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FANTA', 362, 489);

    ctx.textAlign = 'left';
    drawHandText(
      ctx,
      'TASTE',
      250,
      775,
      '800 72px "Plus Jakarta Sans", sans-serif',
      '#fffdf7',
      -0.04
    );
    drawHandText(
      ctx,
      'COLOURFUL',
      245,
      848,
      '700 50px "Plus Jakarta Sans", sans-serif',
      '#fffdf7',
      -0.025
    );

    const mud = ctx.createLinearGradient(0, 910, 0, 1024);
    mud.addColorStop(0, 'rgba(110, 80, 52, 0)');
    mud.addColorStop(1, 'rgba(110, 80, 52, 0.52)');
    ctx.fillStyle = mud;
    ctx.fillRect(0, 910, 1024, 114);

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeFantaHeaderBoard(): THREE.CanvasTexture {
  return getCachedTexture('fanta_header_v3', () => {
    const [c, ctx] = createCanvas(1024, 320);
    ctx.fillStyle = '#fcf8ee';
    ctx.fillRect(0, 0, 1024, 320);
    ctx.strokeStyle = '#231d19';
    ctx.lineWidth = 9;
    ctx.strokeRect(10, 10, 1004, 300);

    ctx.beginPath();
    ctx.arc(134, 160, 86, 0, Math.PI * 2);
    ctx.fillStyle = '#f26518';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#184e9c';
    ctx.stroke();
    ctx.fillStyle = '#184e9c';
    ctx.font = '800 34px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FANTA', 134, 172);

    ctx.textAlign = 'left';
    drawHandText(
      ctx,
      'MAMA MORAA KIOSK',
      252,
      144,
      '800 44px "Plus Jakarta Sans", sans-serif',
      '#231d19',
      -0.015
    );
    drawHandText(
      ctx,
      'COLD DRINKS • SODA BARIDI',
      256,
      224,
      '700 32px "Plus Jakarta Sans", sans-serif',
      '#246e2b',
      0.012
    );

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeCocaColaTexture(): THREE.CanvasTexture {
  return getCachedTexture('coke_front_v3', () => {
    const [c, ctx] = createCanvas(1024, 1024);
    ctx.fillStyle = '#c81d25';
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.fillStyle = '#231d19';
    for (let x = 44; x < 984; x += 40) {
      ctx.beginPath();
      ctx.arc(x, 42, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = 'center';
    drawHandText(
      ctx,
      'JUMBO SODA KIOSK',
      512,
      128,
      '800 52px "Plus Jakarta Sans", sans-serif',
      '#fffdf8',
      -0.015
    );

    ctx.fillStyle = '#f7f2e6';
    ctx.fillRect(56, 162, 912, 166);
    ctx.strokeStyle = '#231d19';
    ctx.lineWidth = 4;
    ctx.strokeRect(56, 162, 912, 166);

    ctx.textAlign = 'left';
    drawHandText(ctx, 'REFRESHMENT AT', 80, 214, '400 25px "Anton", sans-serif', '#231d19', -0.01);
    drawHandText(ctx, 'RECOMMENDED', 80, 252, '400 25px "Anton", sans-serif', '#231d19', 0.01);
    drawHandText(ctx, 'PRICES', 80, 290, '400 25px "Anton", sans-serif', '#231d19', -0.01);

    const prices = [
      { sz: '300ml', pr: '25/=' },
      { sz: '500ml', pr: '35/=' },
      { sz: '1 Litre', pr: '60/=' }
    ];
    prices.forEach((p, idx) => {
      const px = 395 + idx * 192;
      drawHandText(
        ctx,
        p.sz,
        px,
        214,
        '700 28px "Plus Jakarta Sans", sans-serif',
        '#231d19',
        0.015
      );
      drawHandText(ctx, p.pr, px, 296, '400 62px "Anton", sans-serif', '#c81d25', -0.02);
    });

    ctx.fillStyle = '#fffdf8';
    ctx.beginPath();
    ctx.roundRect(175, 680, 110, 295, 32);
    ctx.fill();
    ctx.fillRect(208, 585, 44, 105);

    ctx.strokeStyle = '#fffdf8';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(355, 845);
    ctx.bezierCurveTo(510, 910, 690, 770, 910, 825);
    ctx.stroke();

    ctx.fillStyle = '#fffdf8';
    ctx.font = '800 76px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Coca-Cola', 635, 795);

    drawHandText(
      ctx,
      'BURUDIKA NA COKE BARIDI!',
      635,
      930,
      '700 30px "Plus Jakarta Sans", sans-serif',
      '#fffdf8',
      -0.02
    );

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeJumboHeaderBoard(): THREE.CanvasTexture {
  return getCachedTexture('jumbo_header_board_v2', () => {
    const [c, ctx] = createCanvas(1024, 320);
    ctx.fillStyle = '#c81d25';
    ctx.fillRect(0, 0, 1024, 320);
    ctx.strokeStyle = '#fffdf8';
    ctx.lineWidth = 9;
    ctx.strokeRect(10, 10, 1004, 300);

    ctx.beginPath();
    ctx.arc(134, 160, 84, 0, Math.PI * 2);
    ctx.fillStyle = '#fffdf8';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#231d19';
    ctx.stroke();

    ctx.fillStyle = '#c81d25';
    ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Coke', 134, 171);

    ctx.textAlign = 'left';
    drawHandText(
      ctx,
      'JUMBO SODA KIOSK',
      250,
      144,
      '800 45px "Plus Jakarta Sans", sans-serif',
      '#f8c332',
      -0.015,
      '#231d19'
    );
    drawHandText(
      ctx,
      'COCA-COLA • BARIDI SANA',
      254,
      224,
      '700 32px "Plus Jakarta Sans", sans-serif',
      '#fffdf8',
      0.012
    );

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeMayaiCartTexture(): THREE.CanvasTexture {
  return getCachedTexture('mayai_cart_v2', () => {
    const [c, ctx] = createCanvas(1024, 512);
    ctx.fillStyle = '#f3efe4';
    ctx.fillRect(0, 0, 1024, 512);

    ctx.fillStyle = 'rgba(118, 94, 68, 0.22)';
    ctx.fillRect(0, 415, 1024, 97);
    ctx.strokeStyle = '#231d19';
    ctx.lineWidth = 12;
    ctx.strokeRect(12, 12, 1000, 488);

    ctx.textAlign = 'center';
    drawHandText(
      ctx,
      'MAYAI BOILO',
      512,
      214,
      '800 98px "Plus Jakarta Sans", sans-serif',
      '#1f1c1a',
      -0.02
    );
    drawHandText(ctx, '20/=', 435, 386, '400 142px "Anton", sans-serif', '#1f1c1a', 0.02);

    ctx.save();
    ctx.translate(765, 335);
    ctx.rotate(-0.04);
    ctx.strokeStyle = '#c83e37';
    ctx.lineWidth = 7;
    ctx.strokeRect(-130, -45, 260, 90);
    ctx.fillStyle = '#c83e37';
    ctx.font = '700 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('KACHUMBARI', 0, 11);
    ctx.restore();

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeCardboardSign(priceStr: string): THREE.CanvasTexture {
  return getCachedTexture(`cardboard_v2_${priceStr}`, () => {
    const [c, ctx] = createCanvas(256, 256);
    ctx.fillStyle = '#cfa972';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#4e3922';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 240, 240);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawHandText(ctx, priceStr, 128, 134, '400 112px "Anton", sans-serif', '#a81e1c', -0.05);

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeKokoHeaderBoard(): THREE.CanvasTexture {
  return getCachedTexture('koko_header_v2', () => {
    const [c, ctx] = createCanvas(1024, 320);
    ctx.fillStyle = '#f8f5ec';
    ctx.fillRect(0, 0, 1024, 320);
    ctx.strokeStyle = '#231d19';
    ctx.lineWidth = 9;
    ctx.strokeRect(8, 8, 1008, 304);

    ctx.beginPath();
    ctx.ellipse(260, 160, 206, 112, -0.06, 0, Math.PI * 2);
    ctx.fillStyle = '#2f7f9e';
    ctx.fill();
    ctx.fillStyle = '#fffdf8';
    ctx.font = '800 72px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KOKO', 260, 184);

    ctx.textAlign = 'left';
    drawHandText(
      ctx,
      'UPISHI',
      515,
      145,
      '800 62px "Plus Jakarta Sans", sans-serif',
      '#246e2b',
      -0.02
    );
    drawHandText(
      ctx,
      'SMART GAS',
      515,
      234,
      '700 54px "Plus Jakarta Sans", sans-serif',
      '#d64522',
      0.015
    );

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeGasPriceBoard(): THREE.CanvasTexture {
  return getCachedTexture('gas_prices_v2', () => {
    const [c, ctx] = createCanvas(512, 640);
    ctx.fillStyle = '#f9f6ee';
    ctx.fillRect(0, 0, 512, 640);
    ctx.strokeStyle = '#231d19';
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 496, 624);

    ctx.textAlign = 'center';
    drawHandText(
      ctx,
      'LPG GAS REFILL',
      256,
      68,
      '800 40px "Plus Jakarta Sans", sans-serif',
      '#1f1c1a',
      -0.015
    );
    ctx.fillStyle = '#231d19';
    ctx.fillRect(36, 88, 440, 4);

    const rows = [
      { name: 'PRO GAS', p6: '6KG', p13: '13KG', col: '#c82333' },
      { name: 'AFRI GAS', p6: '6KG', p13: '13KG', col: '#1b539c' },
      { name: 'TOTAL', p6: '6KG', p13: '13KG', col: '#e85d04' },
      { name: 'K-GAS', p6: '6KG', p13: '13KG', col: '#2e7d32' }
    ];
    rows.forEach((r, i) => {
      const y = 168 + i * 116;
      ctx.textAlign = 'left';
      drawHandText(
        ctx,
        r.name,
        28,
        y,
        '700 32px "Plus Jakarta Sans", sans-serif',
        r.col,
        i % 2 === 0 ? -0.015 : 0.015
      );
      drawHandText(
        ctx,
        `${r.p6} / ${r.p13}`,
        232,
        y,
        '400 38px "Anton", sans-serif',
        '#231d19',
        0.01
      );
    });

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeDukaSignBoard(): THREE.CanvasTexture {
  return getCachedTexture('duka_sign_v2', () => {
    const [c, ctx] = createCanvas(1024, 320);
    ctx.fillStyle = '#1b5735';
    ctx.fillRect(0, 0, 1024, 320);
    ctx.strokeStyle = '#fffdf8';
    ctx.lineWidth = 8;
    ctx.strokeRect(12, 12, 1000, 296);

    ctx.textAlign = 'center';
    drawHandText(
      ctx,
      'BARAKA MINI DUKA',
      512,
      138,
      '800 58px "Plus Jakarta Sans", sans-serif',
      '#f8c332',
      -0.015
    );
    drawHandText(
      ctx,
      'UNGA • SUKARI • MAZIWA • SABUNI',
      512,
      234,
      '700 38px "Plus Jakarta Sans", sans-serif',
      '#fffdf8',
      0.012
    );

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeDukaExteriorPriceBoard(): THREE.CanvasTexture {
  return getCachedTexture('duka_ext_prices_v2', () => {
    const [c, ctx] = createCanvas(640, 420);
    ctx.fillStyle = '#f8f3e6';
    ctx.fillRect(0, 0, 640, 420);

    ctx.fillStyle = '#1b5735';
    ctx.fillRect(14, 14, 612, 74);

    ctx.strokeStyle = '#231d19';
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 624, 404);

    ctx.textAlign = 'center';
    drawHandText(
      ctx,
      'BEI ZA DUKA • PRICES',
      320,
      62,
      '800 32px "Plus Jakarta Sans", sans-serif',
      '#f8c332',
      -0.01
    );

    const goods = [
      { item: 'UNGA (2KG)', price: '160/=' },
      { item: 'SUKARI (1KG)', price: '155/=' },
      { item: 'MAZIWA (500ML)', price: '65/=' },
      { item: 'MKATE FRESH', price: '65/=' },
      { item: 'SABUNI BAR', price: '50/=' }
    ];
    goods.forEach((g, idx) => {
      const y = 138 + idx * 58;
      if (idx > 0) {
        ctx.fillStyle = 'rgba(35, 29, 25, 0.16)';
        ctx.fillRect(32, y - 38, 576, 2);
      }
      ctx.textAlign = 'left';
      drawHandText(
        ctx,
        g.item,
        36,
        y,
        '700 26px "Plus Jakarta Sans", sans-serif',
        '#231d19',
        idx % 2 === 0 ? -0.012 : 0.012
      );
      ctx.textAlign = 'right';
      drawHandText(ctx, g.price, 604, y, '400 36px "Anton", sans-serif', '#c83e37', 0.01);
    });

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeWallPoster(
  title: string,
  sub: string,
  bgHex: string,
  accentHex: string
): THREE.CanvasTexture {
  return getCachedTexture(`poster_v2_${title}_${sub}_${bgHex}`, () => {
    const [c, ctx] = createCanvas(256, 360);
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, 256, 360);
    ctx.fillStyle = bgHex;
    ctx.fillRect(14, 14, 228, 220);
    ctx.strokeStyle = '#231d19';
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 244, 348);

    ctx.textAlign = 'center';
    drawHandText(
      ctx,
      title,
      128,
      128,
      '800 40px "Plus Jakarta Sans", sans-serif',
      '#ffffff',
      -0.03
    );

    ctx.fillStyle = accentHex;
    ctx.fillRect(14, 246, 228, 100);
    drawHandText(ctx, sub, 128, 306, '400 28px "Anton", sans-serif', '#ffffff', 0.02);

    return finalizeTexture(c, { anisotropy: 8 });
  });
}

export function makeToiletSign(label: string, accentHex: string): THREE.CanvasTexture {
  return getCachedTexture(`toilet_v2_${label}`, () => {
    const [c, ctx] = createCanvas(512, 192);
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#231d19';
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 496, 176);

    ctx.fillStyle = accentHex;
    ctx.fillRect(20, 20, 472, 152);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawHandText(
      ctx,
      label,
      256,
      102,
      '800 62px "Plus Jakarta Sans", sans-serif',
      '#fffdf8',
      -0.02
    );

    return finalizeTexture(c, { anisotropy: 8 });
  });
}
