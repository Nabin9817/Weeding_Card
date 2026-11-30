import React, { useEffect, useRef } from 'react';
import type { PrerenderedAssets } from '../utils/assetRasterizer';

interface AmbientDecorProps {
  assets: PrerenderedAssets;
  petalBurstSignal: number;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  alpha: number;
}

export const AmbientDecor: React.FC<AmbientDecorProps> = ({ assets, petalBurstSignal }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const petalsRef = useRef<Petal[]>([]);
  const rafRef = useRef<number | null>(null);

  // Passive scroll listener updating CSS custom properties for smooth parallax & marigold swing
  useEffect(() => {
    let ticking = false;
    let lastScrollY = window.scrollY;

    const update = () => {
      ticking = false;
      const sy = window.scrollY;
      const delta = Math.max(-18, Math.min(18, (sy - lastScrollY) * 0.45));
      lastScrollY = sy;

      if (rootRef.current) {
        rootRef.current.style.setProperty('--scroll-y', `${sy.toFixed(1)}px`);
        rootRef.current.style.setProperty('--scroll-parallax', `${(sy * 0.045).toFixed(1)}px`);
        rootRef.current.style.setProperty('--scroll-swing', `${(delta * 0.35).toFixed(2)}deg`);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Falling rose petals emitter triggered when book opens or scroll unrolls
  useEffect(() => {
    if (petalBurstSignal === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const img = new Image();
    img.src = assets.petalSprite;

    const w = window.innerWidth;
    const newPetals: Petal[] = Array.from({ length: 28 }, (_, i) => ({
      x: (Math.random() * 0.9 + 0.05) * w,
      y: -20 - (i % 6) * 28,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 1.5 + Math.random() * 2.1,
      size: 13 + Math.random() * 11,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.05,
      alpha: 0.85,
    }));
    petalsRef.current.push(...newPetals);

    if (rafRef.current !== null) return;

    const step = () => {
      const cw = window.innerWidth;
      const ch = window.innerHeight;
      ctx.clearRect(0, 0, cw, ch);

      petalsRef.current = petalsRef.current.filter((p) => p.y < ch + 40 && p.alpha > 0.03);
      for (const p of petalsRef.current) {
        p.x += p.vx + Math.sin(p.y * 0.025) * 0.45;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y > ch * 0.72) {
          p.alpha *= 0.965;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (img.complete) {
          ctx.drawImage(img, -p.size / 2, -p.size / 2, p.size, p.size);
        } else {
          ctx.fillStyle = '#9b2940';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.45, p.size * 0.3, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (petalsRef.current.length > 0) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, cw, ch);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [petalBurstSignal, assets.petalSprite]);

  return (
    <div ref={rootRef} className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {/* Hanging Marigold Strings pinned at the top edge */}
      <div className="fixed top-0 left-0 right-0 flex justify-between px-1 sm:px-6 max-w-2xl mx-auto">
        <div className="flex gap-1.5 -mt-2">
          <img
            src={assets.marigoldGarland}
            alt=""
            className="w-10 sm:w-12 h-auto animate-marigold-swing drop-shadow-[0_4px_6px_rgba(90,30,15,0.18)]"
          />
          <img
            src={assets.marigoldGarland}
            alt=""
            className="w-8 sm:w-10 h-auto -mt-5 animate-marigold-swing opacity-90"
            style={{ animationDelay: '-1.4s' }}
          />
        </div>
        <div className="flex gap-1.5 -mt-2">
          <img
            src={assets.marigoldGarland}
            alt=""
            className="w-8 sm:w-10 h-auto -mt-5 animate-marigold-swing opacity-90"
            style={{ animationDelay: '-2.1s' }}
          />
          <img
            src={assets.marigoldGarland}
            alt=""
            className="w-10 sm:w-12 h-auto animate-marigold-swing drop-shadow-[0_4px_6px_rgba(90,30,15,0.18)]"
            style={{ animationDelay: '-0.8s' }}
          />
        </div>
      </div>

      {/* Fixed 3D-styled Corner & Edge Roses with scroll parallax & bloom */}
      <div
        className="absolute -bottom-10 -left-10 w-32 h-32 sm:w-40 sm:h-40 opacity-85"
        style={{
          transform: 'translate3d(0, calc(var(--scroll-parallax, 0px) * -0.45), 0)',
        }}
      >
        <img src={assets.roseWineCrisp} alt="" className="w-full h-full animate-rose-bloom" />
      </div>

      <div
        className="absolute -bottom-12 -right-10 w-36 h-36 sm:w-44 sm:h-44 opacity-85"
        style={{
          transform: 'translate3d(0, calc(var(--scroll-parallax, 0px) * -0.35), 0)',
        }}
      >
        <img
          src={assets.roseBlushCrisp}
          alt=""
          className="w-full h-full animate-rose-bloom"
          style={{ animationDelay: '-2.8s' }}
        />
      </div>

      <div
        className="hidden sm:block absolute top-1/3 -left-12 w-32 h-32 opacity-70"
        style={{
          transform: 'translate3d(0, calc(var(--scroll-parallax, 0px) * 0.25), 0)',
        }}
      >
        <img src={assets.roseBlushCrisp} alt="" className="w-full h-full animate-gentle-sway" />
      </div>

      <div
        className="hidden sm:block absolute top-1/2 -right-12 w-32 h-32 opacity-70"
        style={{
          transform: 'translate3d(0, calc(var(--scroll-parallax, 0px) * -0.25), 0)',
        }}
      >
        <img src={assets.roseWineCrisp} alt="" className="w-full h-full animate-gentle-sway" />
      </div>

      {/* Falling rose petals layer */}
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" />
    </div>
  );
};
