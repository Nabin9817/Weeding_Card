import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import { useInView } from '../hooks/useInView';
import { GaneshEmblem } from './GaneshEmblem';

interface HeroSectionProps {
  opened: boolean;
  blurredHeroPhoto: string;
  onScrollNext: () => void;
}

function splitGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const SegmenterCtor = (Intl as unknown as {
      Segmenter: new (locale: string, opts: { granularity: 'grapheme' }) => {
        segment: (input: string) => Iterable<{ segment: string }>;
      };
    }).Segmenter;
    const segmenter = new SegmenterCtor('hi', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  opened,
  blurredHeroPhoto,
  onScrollNext,
}) => {
  const { ref, inView } = useInView(0.1);
  const groomChars = useMemo(() => splitGraphemes(WEDDING_INFO.groomName), []);
  const brideChars = useMemo(() => splitGraphemes(WEDDING_INFO.brideName), []);

  const [groomVisibleCount, setGroomVisibleCount] = useState(0);
  const [brideVisibleCount, setBrideVisibleCount] = useState(0);

  useEffect(() => {
    if (!opened) return;
    setGroomVisibleCount(0);
    setBrideVisibleCount(0);

    const timers: number[] = [];
    const startDelay = 480;

    groomChars.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setGroomVisibleCount(idx + 1);
      }, startDelay + idx * 95);
      timers.push(t);
    });

    const brideStart = startDelay + groomChars.length * 95 + 320;
    brideChars.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setBrideVisibleCount(idx + 1);
      }, brideStart + idx * 85);
      timers.push(t);
    });

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [opened, groomChars, brideChars]);

  return (
    <section
      ref={ref}
      className={`relative h-[100dvh] min-h-[100dvh] max-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-4 overflow-hidden ${
        !inView ? 'paused-anim' : ''
      }`}
    >
      {/* Thin Gold Arch Frame enclosing soft pre-blurred slowly zooming Photo #1 */}
      <div className="relative w-full max-w-[376px] h-[min(86dvh,690px)] flex flex-col items-center justify-between px-5 pt-7 pb-4 rounded-t-[999px] rounded-b-3xl border border-[#c9a24d]/75 shadow-[0_20px_50px_rgba(92,26,39,0.12)] overflow-hidden bg-[#fbf4f0]">
        {/* Pre-blurred Photo #1 with slow Ken Burns zoom (zero runtime blur filter) */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-t-[999px] rounded-b-3xl">
          <img
            src={blurredHeroPhoto}
            alt=""
            className="w-full h-full object-cover animate-ken-burns opacity-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#fbf4f0]/65 via-[#fbf4f0]/45 to-[#fbf4f0]/80" />
        </div>

        {/* Inner Double Hairline Gold Arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-t-[999px] rounded-b-2xl border border-[#c9a24d]/45"
        />

        {/* Hero Vertical Sequence */}
        <div className="relative z-10 flex flex-col items-center text-center w-full my-auto gap-1.5 sm:gap-2">
          {/* 1. Gold Ganesh Ji Medallion */}
          <div className="flex flex-col items-center">
            <GaneshEmblem className="w-12 h-12 sm:w-14 sm:h-14" variant="gold-medallion" />
            <span className="mt-1 font-display text-[11px] tracking-[0.18em] text-[#8d5a2b] font-medium">
              श्री गणेशाय नमः
            </span>
          </div>

          {/* 2. Together with their families */}
          <div className="mt-1">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#6e1f2f]/80 font-medium">
              Together with their families
            </p>
            <p className="text-[11px] text-[#8d5a2b] mt-0.5">
              परिवारक स्नेह आ आशीर्वाद सँ
            </p>
          </div>

          {/* 3. Groom's Name typed letter-by-letter with soft blur-in */}
          <h1
            className="mt-1.5 font-display text-[clamp(1.75rem,6.5vw,2.35rem)] leading-tight font-semibold text-[#6e1f2f]"
            aria-label={WEDDING_INFO.groomName}
          >
            {groomChars.map((ch, idx) => {
              const visible = idx < groomVisibleCount;
              return (
                <span
                  key={`g-${idx}`}
                  className="inline-block transition-all duration-500"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translate3d(0,0,0) scale(1)' : 'translate3d(0,6px,0) scale(0.92)',
                    whiteSpace: ch === ' ' ? 'pre' : 'normal',
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </h1>

          {/* 4. Son of */}
          <p className="text-xs sm:text-[13px] text-[#5c2530]/85 font-medium tracking-wide">
            Son of <span className="font-semibold text-[#4a121e]">{WEDDING_INFO.groomParents}</span>
          </p>

          {/* 5. Ornamental & */}
          <div className="flex items-center justify-center gap-3 w-36 my-0.5">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c9a24d]/70" />
            <span className="font-display italic text-xl text-[#b68934]">&amp;</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c9a24d]/70" />
          </div>

          {/* 6. Bride's Name typed letter-by-letter */}
          <h2
            className="font-display text-[clamp(1.75rem,6.5vw,2.35rem)] leading-tight font-semibold text-[#6e1f2f]"
            aria-label={WEDDING_INFO.brideName}
          >
            {brideChars.map((ch, idx) => {
              const visible = idx < brideVisibleCount;
              return (
                <span
                  key={`b-${idx}`}
                  className="inline-block transition-all duration-500"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translate3d(0,0,0) scale(1)' : 'translate3d(0,6px,0) scale(0.92)',
                    whiteSpace: ch === ' ' ? 'pre' : 'normal',
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </h2>

          {/* 7. Daughter of */}
          <p className="text-xs sm:text-[13px] text-[#5c2530]/85 font-medium tracking-wide">
            Daughter of <span className="font-semibold text-[#4a121e]">{WEDDING_INFO.brideParents}</span>
          </p>

          {/* 8. Formal Invitation Line */}
          <div className="mt-2 pt-2 border-t border-[#c9a24d]/30 max-w-[265px]">
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#4a1823]/90">
              Request the honour of your presence &amp; blessings at their Shubh Vivah in Janakpur
            </p>
            <p className="text-[11px] text-[#8d5a2b] mt-1 font-medium">
              मिथिला नगरी जनकपुर मे अहाँक सादर आमंत्रण
            </p>
          </div>
        </div>

        {/* 9. Animated Scroll-Down Arrow */}
        <button
          type="button"
          onClick={onScrollNext}
          aria-label="Scroll down to Save the Date"
          className="relative z-10 mt-1 min-h-[44px] min-w-[44px] flex flex-col items-center justify-center text-[#6e1f2f]/80 hover:text-[#6e1f2f] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24d] rounded-full"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#8d5a2b] font-medium">
            Scroll
          </span>
          <ChevronDown className="w-5 h-5 animate-scroll-bounce text-[#8d5a2b]" />
        </button>
      </div>
    </section>
  );
};
