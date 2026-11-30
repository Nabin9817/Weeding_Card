import React, { useState } from 'react';
import type { PrerenderedAssets } from '../utils/assetRasterizer';
import { GaneshEmblem } from './GaneshEmblem';

interface OpeningCoverProps {
  ready: boolean;
  loadProgress: number;
  assets: PrerenderedAssets | null;
  onOpen: () => void;
  onTransitionComplete: () => void;
}

export const OpeningCover: React.FC<OpeningCoverProps> = ({
  ready,
  loadProgress,
  assets,
  onOpen,
  onTransitionComplete,
}) => {
  const [opening, setOpening] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleTapBook = () => {
    if (!ready || opening) return;
    setOpening(true);
    onOpen();
    window.setTimeout(() => {
      onTransitionComplete();
    }, 1250);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 16 });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#fbf1ee] via-[#f6e4df] to-[#f1d9d3] transition-opacity duration-700 ${
        opening ? 'pointer-events-none' : ''
      }`}
      style={{
        opacity: opening ? 0 : 1,
        transitionDelay: opening ? '720ms' : '0ms',
      }}
    >
      {/* Background blurred 3D roses (deep layer parallax) */}
      {assets && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            transform: `translate3d(${-parallax.x * 0.7}px, ${-parallax.y * 0.7}px, 0) scale(${
              opening ? 1.18 : 1
            })`,
            transition: opening ? 'transform 1.1s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 0.2s ease-out',
          }}
        >
          <img
            src={assets.roseBlushBlurred}
            alt=""
            className="absolute -top-12 -left-14 w-52 h-52 opacity-75 animate-rose-bloom"
          />
          <img
            src={assets.roseWineBlurred}
            alt=""
            className="absolute top-12 -right-16 w-48 h-48 opacity-65 animate-gentle-sway"
          />
          <img
            src={assets.roseBlushBlurred}
            alt=""
            className="absolute -bottom-16 -left-12 w-56 h-56 opacity-70 animate-gentle-sway"
          />
          <img
            src={assets.roseWineBlurred}
            alt=""
            className="absolute -bottom-10 -right-10 w-52 h-52 opacity-70 animate-rose-bloom"
          />
        </div>
      )}

      {/* Main 3D Stage */}
      <div
        className="relative z-10 flex flex-col items-center justify-center px-6 w-full max-w-sm perspective-1400"
        style={{
          transform: opening ? 'scale3d(1.28, 1.28, 1) translate3d(0, -10px, 0)' : 'scale3d(1, 1, 1)',
          transition: 'transform 1.15s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* 3D Wine Velvet Book */}
        <button
          type="button"
          onClick={handleTapBook}
          disabled={!ready || opening}
          aria-label={ready ? 'Tap the book to open wedding invitation' : 'Loading wedding invitation'}
          className="group relative w-[264px] h-[368px] sm:w-[288px] sm:h-[404px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24d] rounded-r-2xl rounded-l-md cursor-pointer preserve-3d"
        >
          {/* Inner First Ivory Page (revealed as cover swings open) */}
          <div className="absolute inset-0 rounded-r-2xl rounded-l-md paper-texture shadow-[0_24px_60px_rgba(62,14,25,0.38)] border border-[#d6b672]/60 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-full h-full border border-[#c9a24d]/45 rounded-xl flex flex-col items-center justify-center px-4">
              <GaneshEmblem className="w-12 h-12 mb-2" />
              <p className="font-display text-xs tracking-[0.18em] text-[#8d5a2b] uppercase">
                श्री गणेशाय नमः
              </p>
              <p className="font-display text-xl text-[#6e1f2f] mt-2 font-semibold">
                मनीष &amp; Kajol
              </p>
              <p className="text-[11px] text-[#6e1f2f]/75 mt-1 tracking-wide">
                14 · 02 · 2027 · Janakpur
              </p>
            </div>
          </div>

          {/* Right Page Edge Thickness */}
          <div
            aria-hidden="true"
            className="absolute top-1.5 bottom-1.5 right-0 w-2.5 bg-gradient-to-r from-[#f3e6db] via-[#e2cfbf] to-[#d2ba9f] rounded-r-sm translate-x-0.5"
          />

          {/* Swinging Front 3D Wine Velvet Cover */}
          <div
            className="absolute inset-0 rounded-r-2xl rounded-l-md velvet-texture shadow-[14px_22px_45px_rgba(45,10,18,0.45)] preserve-3d origin-left transition-transform duration-[1100ms]"
            style={{
              transform: opening
                ? 'rotateY(-152deg)'
                : `rotateY(${-4 + parallax.x * 0.25}deg) rotateX(${-parallax.y * 0.25}deg)`,
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Front Face */}
            <div className="absolute inset-0 backface-hidden rounded-r-2xl rounded-l-md p-3.5 flex flex-col justify-between overflow-hidden">
              {/* Spine Crease */}
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-r from-black/35 via-white/10 to-transparent"
              />

              {/* Outer Embossed Gold Border */}
              <div className="relative w-full h-full border-[1.5px] border-[#dfbe74]/85 rounded-r-xl rounded-l-sm p-2 flex flex-col items-center justify-between">
                {/* Inner Fine Gold Frame with Corner Ornaments */}
                <div className="relative w-full h-full border border-[#dfbe74]/45 rounded-r-lg rounded-l-sm flex flex-col items-center justify-center px-4 text-center">
                  {/* Top Maithili Mantra */}
                  <p className="font-display text-[11px] tracking-[0.2em] text-[#ebd294] mb-4">
                    ॥ शुभ विवाह ॥
                  </p>

                  {/* Central Gold Ganesh Ji Emblem */}
                  <div className="relative flex items-center justify-center mb-4">
                    <div className="absolute inset-0 rounded-full bg-[#e6c67c]/10 scale-125" />
                    <GaneshEmblem className="w-24 h-24 drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]" variant="gold-on-wine" />
                  </div>

                  {/* Monogram */}
                  <div className="gold-foil-text font-display text-2xl font-semibold tracking-wider">
                    M &amp; K
                  </div>
                  <p className="mt-1.5 text-[11px] tracking-[0.22em] text-[#e7ce96]/85 uppercase font-medium">
                    Janakpur · 2027
                  </p>

                  {/* Corner filigree dots */}
                  <span className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#e6c67c]/80" />
                  <span className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#e6c67c]/80" />
                  <span className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#e6c67c]/80" />
                  <span className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#e6c67c]/80" />
                </div>
              </div>
            </div>

            {/* Inner Left Cover Face (Gold Silk Lining when swinging open) */}
            <div
              className="absolute inset-0 backface-hidden rounded-l-2xl rounded-r-md bg-gradient-to-br from-[#5c1726] to-[#3f0d18] border border-[#d6b672]/40"
              style={{ transform: 'rotateY(180deg)' }}
            />
          </div>
        </button>

        {/* Preloader / Tap Prompt */}
        <div className="mt-8 h-14 flex flex-col items-center justify-center text-center">
          {!ready ? (
            <div className="flex flex-col items-center gap-2.5">
              <div className="w-40 h-1 rounded-full bg-[#6e1f2f]/15 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#9e7429] via-[#d7b66b] to-[#6e1f2f] transition-all duration-300"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
              <p className="text-xs tracking-[0.18em] text-[#6e1f2f]/75 font-medium tabular-nums">
                Preparing invitation · {loadProgress}%
              </p>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleTapBook}
              className="min-h-[44px] px-6 py-2 flex flex-col items-center justify-center gap-0.5 text-[#6e1f2f] hover:opacity-80 transition-opacity cursor-pointer"
            >
              <span className="font-display text-base font-medium tracking-wide animate-pulse">
                Tap the book to open
              </span>
              <span className="text-[11px] tracking-[0.14em] text-[#6e1f2f]/70">
                पुस्तक खोलू · With sacred music
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Foreground blurred 3D roses (closer parallax depth) */}
      {assets && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            transform: `translate3d(${parallax.x * 1.15}px, ${parallax.y * 1.15}px, 0) scale(${
              opening ? 1.32 : 1
            })`,
            transition: opening ? 'transform 1.1s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 0.2s ease-out',
          }}
        >
          <img
            src={assets.roseWineBlurred}
            alt=""
            className="absolute -top-10 -right-14 w-44 h-44 opacity-50"
          />
          <img
            src={assets.roseBlushBlurred}
            alt=""
            className="absolute -bottom-14 -right-16 w-48 h-48 opacity-55"
          />
        </div>
      )}
    </div>
  );
};
