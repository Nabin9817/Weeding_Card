import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Flame, Flower2, MapPin, Music, Sparkles, Sun } from 'lucide-react';
import { WEDDING_FUNCTIONS, type WeddingFunction } from '../data/weddingData';
import { useInView } from '../hooks/useInView';

interface FestivitiesCarouselProps {
  ceremonyScenes: Record<WeddingFunction['id'], string>;
}

const CeremonyIcon: React.FC<{ id: WeddingFunction['id']; isDark: boolean }> = ({ id, isDark }) => {
  const colorClass = isDark ? 'text-[#f4dca0]' : 'text-[#6e1f2f]';

  if (id === 'mata-pujan' || id === 'pheras') {
    return (
      <div className="w-11 h-11 rounded-full border border-[#c9a24d]/60 bg-black/10 flex items-center justify-center">
        <Flame className={`w-5 h-5 animate-flame ${colorClass}`} />
      </div>
    );
  }
  if (id === 'haldi') {
    return (
      <div className="w-11 h-11 rounded-full border border-[#c9a24d]/60 bg-amber-500/15 flex items-center justify-center">
        <Sun className={`w-5 h-5 animate-gentle-sway ${colorClass}`} />
      </div>
    );
  }
  if (id === 'mehendi') {
    return (
      <div className="w-11 h-11 rounded-full border border-emerald-700/35 bg-emerald-600/10 flex items-center justify-center">
        <Flower2 className={`w-5 h-5 animate-rose-bloom ${colorClass}`} />
      </div>
    );
  }
  if (id === 'sangeet') {
    return (
      <div className="w-11 h-11 rounded-full border border-[#f4dca0]/50 bg-white/10 flex items-center justify-center">
        <Music className={`w-5 h-5 animate-gentle-sway ${colorClass}`} />
      </div>
    );
  }
  return (
    <div className="w-11 h-11 rounded-full border border-[#f4dca0]/50 bg-white/10 flex items-center justify-center">
      <Sparkles className={`w-5 h-5 animate-rose-bloom ${colorClass}`} />
    </div>
  );
};

export const FestivitiesCarousel: React.FC<FestivitiesCarouselProps> = ({ ceremonyScenes }) => {
  const { ref, inView } = useInView(0.08);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  const count = WEDDING_FUNCTIONS.length;

  const goTo = (next: number) => {
    setActiveIndex(((next % count) + count) % count);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    setDragOffset(Math.max(-90, Math.min(90, dx)));
  };

  const handlePointerUp = () => {
    if (pointerStartX.current === null) return;
    if (dragOffset < -42) {
      goTo(activeIndex + 1);
    } else if (dragOffset > 42) {
      goTo(activeIndex - 1);
    }
    pointerStartX.current = null;
    setDragOffset(0);
  };

  // Compute circular signed offset (-2, -1, 0, 1, 2)
  const getRelativeOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="festivities"
      ref={ref}
      className={`relative py-14 flex flex-col items-center overflow-hidden ${!inView ? 'paused-anim' : ''}`}
    >
      <div className="text-center px-5 mb-8 max-w-md">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#8d5a2b] font-medium">
          विवाह समारोह
        </p>
        <h2 className="font-display text-3xl text-[#6e1f2f] font-semibold mt-1">
          Wedding Festivities
        </h2>
        <p className="text-xs text-[#5c2530]/75 mt-1.5">
          Swipe to explore each ceremony in Janakpur
        </p>
      </div>

      {/* 3D Looping Swipe Carousel */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full max-w-md h-[410px] flex items-center justify-center perspective-1000 touch-pan-y select-none cursor-grab active:cursor-grabbing"
      >
        {WEDDING_FUNCTIONS.map((fn, idx) => {
          const offset = getRelativeOffset(idx);
          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = absOffset <= 2;
          const isDark = fn.id === 'sangeet' || fn.id === 'pheras' || fn.id === 'reception';

          if (!isVisible) return null;

          const dragShift = dragOffset * 0.45;
          const translateX = offset * 172 + dragShift;
          const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.7;
          const rotateY = offset * -18;
          const opacity = isCenter ? 1 : absOffset === 1 ? 0.52 : 0.16;
          const zIndex = 30 - absOffset * 10;

          return (
            <div
              key={fn.id}
              onClick={() => {
                if (!isCenter && Math.abs(dragOffset) < 8) goTo(idx);
              }}
              style={{
                transform: `translate3d(${translateX}px, 0, ${isCenter ? 0 : -70}px) scale(${scale}) rotateY(${rotateY}deg)`,
                opacity,
                zIndex,
                transition:
                  pointerStartX.current === null
                    ? 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.48s ease'
                    : 'none',
              }}
              className={`absolute w-[274px] sm:w-[292px] h-[386px] rounded-3xl overflow-hidden shadow-[0_22px_48px_rgba(58,16,25,0.22)] border ${
                isDark ? 'border-[#e8cf90]/45 text-[#fcf5ea]' : 'border-[#c9a24d]/55 text-[#3a151d]'
              }`}
            >
              {/* Pre-rendered soft blurred illustrated ceremony scene */}
              <img
                src={ceremonyScenes[fn.id]}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Card Inner Content */}
              <div className="relative z-10 h-full w-full p-5 flex flex-col justify-between text-center">
                {/* Top Icon & Ceremony Title */}
                <div className="flex flex-col items-center">
                  <CeremonyIcon id={fn.id} isDark={isDark} />
                  <p
                    className={`mt-3 text-[11px] tracking-[0.18em] font-medium ${
                      isDark ? 'text-[#f2d899]' : 'text-[#8d5a2b]'
                    }`}
                  >
                    {fn.maithiliName}
                  </p>
                  <h3 className="font-display text-2xl font-semibold mt-0.5 leading-snug">
                    {fn.name}
                  </h3>
                </div>

                {/* Middle Schedule Details */}
                <div className="space-y-2.5 my-auto py-2">
                  <div className="text-sm font-semibold tracking-wide">{fn.dayDate}</div>
                  <div
                    className={`inline-flex items-center justify-center gap-1.5 text-xs font-medium ${
                      isDark ? 'text-[#f9ebd2]/90' : 'text-[#5c2530]/90'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 opacity-80" />
                    <span>{fn.time}</span>
                  </div>
                  <div
                    className={`flex items-start justify-center gap-1.5 text-xs leading-relaxed px-2 ${
                      isDark ? 'text-[#f9ebd2]/85' : 'text-[#4a1823]/85'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 opacity-80" />
                    <span>{fn.place}</span>
                  </div>
                </div>

                {/* Bottom Dress Code Row with Matching Color Swatch */}
                <div
                  className={`pt-3 border-t flex items-center justify-center gap-2.5 text-xs ${
                    isDark ? 'border-[#f2d899]/25' : 'border-[#6e1f2f]/15'
                  }`}
                >
                  <span className="flex items-center gap-1" aria-hidden="true">
                    {fn.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="w-3.5 h-3.5 rounded-full border border-white/70 shadow-sm"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                  <span className="font-medium">
                    {fn.dressCode}
                    {fn.colorLabel ? ` · ${fn.colorLabel}` : ''}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls & Dots */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous ceremony"
          className="min-h-[44px] min-w-[44px] rounded-full border border-[#c9a24d]/60 bg-white/70 flex items-center justify-center text-[#6e1f2f] hover:bg-white cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Ceremony slides">
          {WEDDING_FUNCTIONS.map((fn, idx) => (
            <button
              key={fn.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={fn.name}
              onClick={() => goTo(idx)}
              className="min-h-[32px] px-1 flex items-center justify-center cursor-pointer"
            >
              <span
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-6 bg-[#6e1f2f]' : 'w-2 bg-[#6e1f2f]/25'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next ceremony"
          className="min-h-[44px] min-w-[44px] rounded-full border border-[#c9a24d]/60 bg-white/70 flex items-center justify-center text-[#6e1f2f] hover:bg-white cursor-pointer transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
