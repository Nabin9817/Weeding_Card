import React from 'react';
import { Clock, MapPin, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';

interface GrandReceptionProps {
  roseBlushCrisp: string;
  roseWineCrisp: string;
}

const SPARKLE_POSITIONS = [
  { top: '14%', left: '16%', delay: '0s', size: 12 },
  { top: '24%', right: '18%', delay: '-1.2s', size: 10 },
  { top: '52%', left: '10%', delay: '-2.4s', size: 9 },
  { top: '64%', right: '12%', delay: '-0.7s', size: 13 },
  { top: '80%', left: '24%', delay: '-1.9s', size: 10 },
  { top: '36%', left: '82%', delay: '-2.9s', size: 8 },
];

export const GrandReception: React.FC<GrandReceptionProps> = ({
  roseBlushCrisp,
  roseWineCrisp,
}) => {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="reception"
      ref={ref}
      className={`relative py-14 px-5 flex justify-center overflow-hidden ${!inView ? 'paused-anim' : ''}`}
    >
      <div className="relative w-full max-w-[366px] rounded-3xl velvet-texture border border-[#e6c67c]/65 p-6 sm:p-7 text-center text-[#fbf0db] shadow-[0_24px_55px_rgba(62,14,25,0.3)] overflow-hidden">
        {/* Inner Champagne Gold Hairline Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-2xl border border-[#e6c67c]/40"
        />

        {/* Flowers blooming in two opposite corners */}
        <img
          src={roseBlushCrisp}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-9 -left-9 w-28 h-28 animate-rose-bloom opacity-90"
        />
        <img
          src={roseWineCrisp}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-9 -right-9 w-28 h-28 animate-rose-bloom opacity-90"
          style={{ animationDelay: '-2.2s' }}
        />

        {/* Subtle Floating Sparkles */}
        {SPARKLE_POSITIONS.map((s, idx) => (
          <Sparkles
            key={idx}
            aria-hidden="true"
            className="pointer-events-none absolute text-[#f5df9f] animate-float-sparkle"
            style={{
              top: s.top,
              left: s.left,
              right: s.right,
              animationDelay: s.delay,
              width: s.size,
              height: s.size,
            }}
          />
        ))}

        {/* Card Copy */}
        <div className="relative z-10 py-6 px-2 flex flex-col items-center">
          <p className="text-[11px] tracking-[0.24em] uppercase text-[#edd393] font-medium">
            भव्य स्वागत भोज
          </p>
          <h2 className="gold-foil-text font-display text-3xl font-semibold mt-1.5">
            Grand Reception
          </h2>

          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#e8cf90]/75 to-transparent my-4" />

          <p className="font-display text-lg text-[#fff4dd] font-medium">
            Sunday, 14 February 2027
          </p>

          <div className="mt-2.5 flex items-center justify-center gap-1.5 text-sm text-[#f4dfb0]">
            <Clock className="w-4 h-4 text-[#e8cf90]" />
            <span>7:30 PM Onwards</span>
          </div>

          <div className="mt-2 flex items-center justify-center gap-1.5 text-sm text-[#f4dfb0]">
            <MapPin className="w-4 h-4 text-[#e8cf90] shrink-0" />
            <span>Imperial Banquet Hall</span>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#f7e7c4]/85 max-w-[250px]">
            Join us for an enchanting evening of music, dining, and warm blessings in honour of the newlyweds.
          </p>

          <p className="mt-3 text-[11px] tracking-wider uppercase text-[#edd393] font-medium">
            Dress Code · Formal / Evening Wear
          </p>
        </div>
      </div>
    </section>
  );
};
