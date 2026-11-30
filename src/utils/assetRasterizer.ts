import { STORY_PHOTOS, WEDDING_FUNCTIONS, WEDDING_INFO, type WeddingFunction } from '../data/weddingData';

export interface PrerenderedAssets {
  roseWineCrisp: string;
  roseBlushCrisp: string;
  roseWineBlurred: string;
  roseBlushBlurred: string;
  marigoldGarland: string;
  petalSprite: string;
  heroArchBlurredPhoto: string;
  ceremonyScenes: Record<WeddingFunction['id'], string>;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

/**
 * Rasterizes a rich 3D-shaded rose with layered radial-gradient petals & leaves once at startup.
 */
function paintRoseSprite(
  palette: 'wine' | 'blush',
  blurred: boolean
): string {
  const size = 260;
  const [canvas, ctx] = makeCanvas(size, size);
  const cx = size / 2;
  const cy = size / 2;

  if (blurred) {
    ctx.filter = 'blur(8px)';
  }

  // Soft botanical leaves behind the bloom
  const leafAngles = [-0.6, 1.35, 3.0, 4.7];
  leafAngles.forEach((angle, idx) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    const grad = ctx.createLinearGradient(0, 0, 108, 0);
    grad.addColorStop(0, '#2e4a34');
    grad.addColorStop(0.65, '#4c7050');
    grad.addColorStop(1, '#799974');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(22, 0);
    ctx.quadraticCurveTo(68, -28 - (idx % 2) * 5, 112, 0);
    ctx.quadraticCurveTo(68, 28 + (idx % 2) * 5, 22, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(235, 240, 215, 0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(26, 0);
    ctx.lineTo(100, 0);
    ctx.stroke();
    ctx.restore();
  });

  // Drop shadow underneath petals for 3D depth
  ctx.save();
  ctx.fillStyle = 'rgba(52, 14, 24, 0.22)';
  ctx.beginPath();
  ctx.arc(cx + 4, cy + 8, 72, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const rings =
    palette === 'wine'
      ? [
          { count: 8, radius: 66, size: 42, c1: '#531222', c2: '#8e2b43', c3: '#c8687f' },
          { count: 7, radius: 48, size: 36, c1: '#65182b', c2: '#a43752', c3: '#dc8598' },
          { count: 6, radius: 32, size: 28, c1: '#751c33', c2: '#b84b66', c3: '#eab0bc' },
          { count: 5, radius: 18, size: 20, c1: '#5b1325', c2: '#9a2f4a', c3: '#f2c8d1' },
        ]
      : [
          { count: 8, radius: 66, size: 42, c1: '#b86876', c2: '#e4a3ad', c3: '#fbe3e6' },
          { count: 7, radius: 48, size: 35, c1: '#c47482', c2: '#edb6be', c3: '#fff0f2' },
          { count: 6, radius: 31, size: 27, c1: '#cf828f', c2: '#f4c5cc', c3: '#fff6f7' },
          { count: 5, radius: 17, size: 19, c1: '#ad5e6d', c2: '#e79faa', c3: '#ffeef0' },
        ];

  rings.forEach((ring, rIdx) => {
    for (let i = 0; i < ring.count; i++) {
      const angle = (i / ring.count) * Math.PI * 2 + rIdx * 0.42;
      const px = cx + Math.cos(angle) * ring.radius * 0.52;
      const py = cy + Math.sin(angle) * ring.radius * 0.52;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle + Math.PI / 2);

      const grad = ctx.createRadialGradient(0, -ring.size * 0.35, 3, 0, 0, ring.size * 1.15);
      grad.addColorStop(0, ring.c3);
      grad.addColorStop(0.55, ring.c2);
      grad.addColorStop(1, ring.c1);

      ctx.fillStyle = grad;
      ctx.shadowColor = 'rgba(40, 8, 16, 0.25)';
      ctx.shadowBlur = 7;
      ctx.shadowOffsetY = 3;

      ctx.beginPath();
      ctx.moveTo(0, ring.size * 0.55);
      ctx.bezierCurveTo(
        -ring.size * 0.98,
        ring.size * 0.2,
        -ring.size * 0.9,
        -ring.size * 0.95,
        0,
        -ring.size * 0.85
      );
      ctx.bezierCurveTo(
        ring.size * 0.9,
        -ring.size * 0.95,
        ring.size * 0.98,
        ring.size * 0.2,
        0,
        ring.size * 0.55
      );
      ctx.fill();
      ctx.restore();
    }
  });

  // Rose heart spiral
  const centerGrad = ctx.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, 16);
  centerGrad.addColorStop(0, palette === 'wine' ? '#3f0b17' : '#9c4c5b');
  centerGrad.addColorStop(1, palette === 'wine' ? '#8b263f' : '#e0919f');
  ctx.fillStyle = centerGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 13, 0, Math.PI * 2);
  ctx.fill();

  return canvas.toDataURL('image/png');
}

/**
 * Rasterizes a hanging marigold string (genda phool) once at startup.
 */
function paintMarigoldGarland(): string {
  const w = 88;
  const h = 230;
  const [canvas, ctx] = makeCanvas(w, h);
  const cx = w / 2;

  // Golden thread
  ctx.strokeStyle = '#c9a24d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, 0);
  ctx.lineTo(cx, h - 22);
  ctx.stroke();

  // Four stacked 3D marigold blooms + mango leaf
  const positions = [34, 80, 126, 172];
  positions.forEach((y, idx) => {
    const r = 17 - idx * 0.6;
    const isOrange = idx % 2 === 1;
    const base = isOrange ? '#e36414' : '#f4b41a';
    const light = isOrange ? '#fb923c' : '#fde047';
    const dark = isOrange ? '#9a3412' : '#b45309';

    // Tiny green leaf between flowers
    ctx.fillStyle = '#3f6212';
    ctx.beginPath();
    ctx.ellipse(cx + (idx % 2 === 0 ? -12 : 12), y - r - 2, 8, 3.5, idx % 2 === 0 ? -0.4 : 0.4, 0, Math.PI * 2);
    ctx.fill();

    // Ruffled marigold petals
    for (let ring = 0; ring < 2; ring++) {
      const petals = ring === 0 ? 12 : 8;
      const ringR = ring === 0 ? r : r * 0.62;
      for (let p = 0; p < petals; p++) {
        const a = (p / petals) * Math.PI * 2 + ring * 0.25;
        const px = cx + Math.cos(a) * (ringR * 0.48);
        const py = y + Math.sin(a) * (ringR * 0.48);
        const g = ctx.createRadialGradient(px - 2, py - 2, 1, px, py, ringR * 0.55);
        g.addColorStop(0, light);
        g.addColorStop(0.65, base);
        g.addColorStop(1, dark);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, ringR * 0.48, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });

  // Crimson silk bell tassel at tip
  ctx.fillStyle = '#7f1d2e';
  ctx.beginPath();
  ctx.moveTo(cx - 8, 195);
  ctx.lineTo(cx + 8, 195);
  ctx.lineTo(cx + 12, 222);
  ctx.lineTo(cx - 12, 222);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.arc(cx, 194, 5, 0, Math.PI * 2);
  ctx.fill();

  return canvas.toDataURL('image/png');
}

function paintPetalSprite(): string {
  const [canvas, ctx] = makeCanvas(40, 40);
  const g = ctx.createRadialGradient(16, 14, 2, 20, 20, 18);
  g.addColorStop(0, '#f4a5b2');
  g.addColorStop(0.6, '#b83b54');
  g.addColorStop(1, '#6e1f2f');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(20, 4);
  ctx.bezierCurveTo(35, 10, 36, 28, 20, 35);
  ctx.bezierCurveTo(5, 28, 5, 10, 20, 4);
  ctx.fill();
  return canvas.toDataURL('image/png');
}

/**
 * Pre-renders each ceremony's soft blurred illustrated background onto a canvas once at startup,
 * preventing expensive runtime CSS filter: blur() animations across large card areas.
 */
function paintCeremonyScene(id: WeddingFunction['id']): string {
  const w = 420;
  const h = 580;
  const [canvas, ctx] = makeCanvas(w, h);

  // Soft ambient base
  const bg = ctx.createLinearGradient(0, 0, w, h);
  if (id === 'mata-pujan') {
    bg.addColorStop(0, '#fdf2e9');
    bg.addColorStop(0.55, '#f6d9cc');
    bg.addColorStop(1, '#e8b9ab');
  } else if (id === 'haldi') {
    bg.addColorStop(0, '#fff9db');
    bg.addColorStop(0.55, '#fde68a');
    bg.addColorStop(1, '#f59e0b');
  } else if (id === 'mehendi') {
    bg.addColorStop(0, '#ecfdf5');
    bg.addColorStop(0.55, '#a7f3d0');
    bg.addColorStop(1, '#34d399');
  } else if (id === 'sangeet') {
    bg.addColorStop(0, '#3b154c');
    bg.addColorStop(0.55, '#6b216b');
    bg.addColorStop(1, '#9d174d');
  } else if (id === 'pheras') {
    bg.addColorStop(0, '#6e1f2f');
    bg.addColorStop(0.55, '#991b1b');
    bg.addColorStop(1, '#b45309');
  } else {
    bg.addColorStop(0, '#2b0d15');
    bg.addColorStop(0.5, '#591625');
    bg.addColorStop(1, '#7c2d3e');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Blurred painterly scene elements
  ctx.save();
  ctx.filter = 'blur(12px)';

  if (id === 'mata-pujan') {
    // Poolside arches & warm glowing diyas
    ctx.fillStyle = 'rgba(201, 162, 77, 0.36)';
    ctx.beginPath();
    ctx.arc(w / 2, 190, 145, Math.PI, 0);
    ctx.lineTo(w / 2 + 145, 420);
    ctx.lineTo(w / 2 - 145, 420);
    ctx.closePath();
    ctx.fill();
    [110, 210, 310].forEach((x) => {
      ctx.fillStyle = 'rgba(255, 190, 80, 0.72)';
      ctx.beginPath();
      ctx.arc(x, 455, 28, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (id === 'haldi') {
    // Marigold garlands draped across top & turmeric glow
    for (let x = 25; x < w; x += 58) {
      ctx.fillStyle = 'rgba(234, 88, 12, 0.48)';
      ctx.beginPath();
      ctx.arc(x, 85 + Math.sin(x * 0.03) * 30, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(250, 204, 21, 0.65)';
      ctx.beginPath();
      ctx.arc(x + 18, 140 + Math.cos(x * 0.03) * 24, 26, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255, 251, 235, 0.55)';
    ctx.beginPath();
    ctx.arc(w / 2, 340, 120, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'mehendi') {
    // Soft henna hand & botanical leaf silhouettes
    ctx.fillStyle = 'rgba(6, 95, 70, 0.35)';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(70 + i * 55, 110 + (i % 2) * 35, 42, 18, i * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(16, 185, 129, 0.35)';
    ctx.beginPath();
    ctx.arc(w / 2, 360, 130, 0, Math.PI * 2);
    ctx.fill();
    // Stylized palm silhouette
    ctx.fillStyle = 'rgba(120, 53, 15, 0.28)';
    ctx.beginPath();
    ctx.ellipse(210, 410, 56, 82, -0.1, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'sangeet') {
    // Festive string lights & dancing couple silhouettes
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(244, 114, 182, 0.65)' : 'rgba(253, 224, 71, 0.65)';
      ctx.beginPath();
      ctx.arc(30 + i * 35, 65 + Math.sin(i * 0.7) * 28, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    // Dancers silhouette
    ctx.fillStyle = 'rgba(24, 9, 32, 0.55)';
    ctx.beginPath();
    ctx.arc(165, 315, 26, 0, Math.PI * 2);
    ctx.arc(255, 325, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(165, 425, 42, 85, -0.1, 0, Math.PI * 2);
    ctx.ellipse(255, 435, 46, 82, 0.14, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'pheras') {
    // Sacred mandap pillars + glowing havan fire
    ctx.fillStyle = 'rgba(251, 191, 36, 0.32)';
    ctx.fillRect(58, 90, 26, 400);
    ctx.fillRect(w - 84, 90, 26, 400);
    ctx.beginPath();
    ctx.moveTo(40, 120);
    ctx.lineTo(w / 2, 42);
    ctx.lineTo(w - 40, 120);
    ctx.closePath();
    ctx.fill();
    // Sacred fire glow
    const fire = ctx.createRadialGradient(w / 2, 435, 10, w / 2, 435, 110);
    fire.addColorStop(0, 'rgba(254, 240, 138, 0.9)');
    fire.addColorStop(0.5, 'rgba(249, 115, 22, 0.65)');
    fire.addColorStop(1, 'rgba(185, 28, 28, 0)');
    ctx.fillStyle = fire;
    ctx.beginPath();
    ctx.arc(w / 2, 435, 110, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Reception chandeliers & golden bokeh
    [115, 210, 305].forEach((x, idx) => {
      const g = ctx.createRadialGradient(x, 95 + (idx % 2) * 20, 4, x, 95, 72);
      g.addColorStop(0, 'rgba(254, 243, 199, 0.85)');
      g.addColorStop(1, 'rgba(217, 119, 6, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, 95 + (idx % 2) * 20, 72, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  ctx.restore();

  // Gentle readability scrim baked directly into canvas
  const darkTheme = id === 'sangeet' || id === 'pheras' || id === 'reception';
  const scrim = ctx.createLinearGradient(0, 0, 0, h);
  if (darkTheme) {
    scrim.addColorStop(0, 'rgba(30, 8, 16, 0.35)');
    scrim.addColorStop(0.55, 'rgba(38, 10, 20, 0.48)');
    scrim.addColorStop(1, 'rgba(22, 6, 12, 0.72)');
  } else {
    scrim.addColorStop(0, 'rgba(255, 250, 246, 0.56)');
    scrim.addColorStop(0.6, 'rgba(255, 248, 244, 0.72)');
    scrim.addColorStop(1, 'rgba(251, 240, 234, 0.86)');
  }
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, w, h);

  return canvas.toDataURL('image/jpeg', 0.86);
}

/**
 * Loads Hero Photo #1 and pre-blurs it on an offscreen canvas once at startup
 * so Ken Burns zoom runs at 60fps with zero runtime CSS filter: blur().
 */
async function createBlurredHeroPhoto(url: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const w = 480;
      const h = 680;
      const [canvas, ctx] = makeCanvas(w, h);
      // Fill warm blush base
      ctx.fillStyle = '#f6e7e2';
      ctx.fillRect(0, 0, w, h);

      // Draw photo scaled cover-style with soft blur baked once
      ctx.save();
      ctx.filter = 'blur(9px) saturate(1.06) brightness(1.06)';
      const scale = Math.max(w / img.width, h / img.height) * 1.08;
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      ctx.restore();

      // Soft ivory-blush translucent veil for crisp text readability
      const veil = ctx.createLinearGradient(0, 0, 0, h);
      veil.addColorStop(0, 'rgba(251, 244, 240, 0.78)');
      veil.addColorStop(0.45, 'rgba(251, 244, 240, 0.68)');
      veil.addColorStop(1, 'rgba(251, 244, 240, 0.84)');
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, w, h);

      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => resolve(url);
    img.src = url;
  });
}

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

function preloadAudio(src: string): Promise<void> {
  return new Promise((resolve) => {
    const audio = new Audio();
    const timer = window.setTimeout(resolve, 4500);
    const done = () => {
      window.clearTimeout(timer);
      resolve();
    };
    audio.preload = 'auto';
    audio.addEventListener('canplaythrough', done, { once: true });
    audio.addEventListener('loadeddata', done, { once: true });
    audio.addEventListener('error', done, { once: true });
    audio.src = src;
    audio.load();
  });
}

export async function preloadAndRasterizeAssets(
  onProgress: (percent: number) => void
): Promise<PrerenderedAssets> {
  let completed = 0;
  const totalSteps = STORY_PHOTOS.length + 3; // photos + fonts + audio + canvas sprites

  const tick = () => {
    completed += 1;
    onProgress(Math.min(98, Math.round((completed / totalSteps) * 100)));
  };

  // Rasterize floral & ceremony assets immediately on startup
  const roseWineCrisp = paintRoseSprite('wine', false);
  const roseBlushCrisp = paintRoseSprite('blush', false);
  const roseWineBlurred = paintRoseSprite('wine', true);
  const roseBlushBlurred = paintRoseSprite('blush', true);
  const marigoldGarland = paintMarigoldGarland();
  const petalSprite = paintPetalSprite();
  const ceremonyScenes = WEDDING_FUNCTIONS.reduce((acc, fn) => {
    acc[fn.id] = paintCeremonyScene(fn.id);
    return acc;
  }, {} as Record<WeddingFunction['id'], string>);
  tick();

  // Preload fonts, photos, audio, and pre-blurred hero photo in parallel
  const fontsReady = document.fonts ? document.fonts.ready.then(tick).catch(tick) : Promise.resolve().then(tick);
  const audioReady = preloadAudio(WEDDING_INFO.musicUrl).then(tick);
  const heroPhotoPromise = createBlurredHeroPhoto(WEDDING_INFO.heroPhotoUrl);
  const photoPromises = STORY_PHOTOS.map((p) => preloadImage(p.src).then(tick));

  const [heroArchBlurredPhoto] = await Promise.all([
    heroPhotoPromise,
    fontsReady,
    audioReady,
    ...photoPromises,
  ]);

  onProgress(100);

  return {
    roseWineCrisp,
    roseBlushCrisp,
    roseWineBlurred,
    roseBlushBlurred,
    marigoldGarland,
    petalSprite,
    heroArchBlurredPhoto,
    ceremonyScenes,
  };
}
