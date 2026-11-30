import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { STORY_PHOTOS } from '../data/weddingData';
import { useInView } from '../hooks/useInView';

export const OurStoryCarousel: React.FC = () => {
  const { ref, inView } = useInView(0.08);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const pointerStartX = useRef<number | null>(null);

  const count = STORY_PHOTOS.length;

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
    setDragOffset(Math.max(-95, Math.min(95, dx)));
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

  const getRelativeOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="our-story"
      ref={ref}
      className={`relative py-14 flex flex-col items-center overflow-hidden ${!inView ? 'paused-anim' : ''}`}
    >
      <div className="text-center px-5 mb-7 max-w-md">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#8d5a2b] font-medium">
          हमर कथा
        </p>
        <h2 className="font-display text-3xl text-[#6e1f2f] font-semibold mt-1">
          Our Story
        </h2>
        <p className="text-xs text-[#5c2530]/75 mt-1.5">
          Cherished moments leading to our forever
        </p>
      </div>

      {/* 3D Swipeable Photo Carousel */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full max-w-md h-[400px] flex items-center justify-center perspective-1000 touch-pan-y select-none cursor-grab active:cursor-grabbing"
      >
        {STORY_PHOTOS.map((photo, idx) => {
          const offset = getRelativeOffset(idx);
          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;

          if (absOffset > 2) return null;

          const translateX = offset * 165 + dragOffset * 0.45;
          const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.72;
          const rotateY = offset * -20;
          const opacity = isCenter ? 1 : absOffset === 1 ? 0.58 : 0.2;
          const zIndex = 30 - absOffset * 10;

          return (
            <figure
              key={photo.id}
              onClick={() => {
                if (!isCenter && Math.abs(dragOffset) < 8) goTo(idx);
              }}
              style={{
                transform: `translate3d(${translateX}px, 0, ${isCenter ? 0 : -60}px) scale(${scale}) rotateY(${rotateY}deg)`,
                opacity,
                zIndex,
                transition:
                  pointerStartX.current === null
                    ? 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.48s ease'
                    : 'none',
              }}
              className="absolute w-[264px] sm:w-[280px] h-[376px] rounded-3xl overflow-hidden bg-[#f4e4de] border border-[#c9a24d]/70 shadow-[0_22px_45px_rgba(62,16,26,0.22)]"
            >
              {!failedImages[photo.id] ? (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={() => setFailedImages((prev) => ({ ...prev, [photo.id]: true }))}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#f6e5df] to-[#e9c8be] flex flex-col items-center justify-center p-6 text-center text-[#6e1f2f]">
                  <Heart className="w-8 h-8 mb-2 text-[#c9a24d]" />
                  <p className="font-display text-lg font-medium">{photo.caption}</p>
                </div>
              )}

              {/* Measured readability scrim & caption */}
              <figcaption className="absolute inset-x-0 bottom-0 pt-14 pb-4 px-4 bg-gradient-to-t from-[#2a0912]/90 via-[#2a0912]/55 to-transparent text-center text-[#fbf2e4]">
                <p className="font-display text-sm sm:text-base font-medium leading-snug">
                  {photo.caption}
                </p>
                <p className="text-[11px] text-[#ebd294] mt-0.5 tracking-wide">
                  {photo.maithiliCaption}
                </p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Controls & Pagination Dots */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous photo"
          className="min-h-[44px] min-w-[44px] rounded-full border border-[#c9a24d]/60 bg-white/70 flex items-center justify-center text-[#6e1f2f] hover:bg-white cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Story photos">
          {STORY_PHOTOS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Photo ${idx + 1}: ${p.caption}`}
              onClick={() => goTo(idx)}
              className="min-h-[32px] px-1 flex items-center justify-center cursor-pointer"
            >
              <span
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-5 bg-[#6e1f2f]' : 'w-2 bg-[#6e1f2f]/25'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next photo"
          className="min-h-[44px] min-w-[44px] rounded-full border border-[#c9a24d]/60 bg-white/70 flex items-center justify-center text-[#6e1f2f] hover:bg-white cursor-pointer transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
