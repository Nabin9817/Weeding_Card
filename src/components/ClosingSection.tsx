import React from 'react';
import { ArrowUp } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import { GaneshEmblem } from './GaneshEmblem';

export const ClosingSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-12 pb-24 px-6 flex flex-col items-center text-center">
      <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a24d] to-transparent mb-8" />

      <GaneshEmblem className="w-16 h-16 mb-3" variant="gold-medallion" />

      <p className="text-[11px] tracking-[0.22em] uppercase text-[#8d5a2b] font-medium">
        स्नेह निमंत्रण
      </p>

      <h2 className="font-display text-2xl sm:text-3xl text-[#6e1f2f] font-semibold mt-2 max-w-xs leading-snug text-balance">
        We can&apos;t wait to celebrate with you
      </h2>

      <p className="text-xs text-[#5c2530]/80 mt-2 max-w-xs leading-relaxed">
        अहाँक स्नेहिल उपस्थिति हमर सौभाग्य होयत
      </p>

      <div className="mt-6">
        <p className="font-display italic text-xl text-[#6e1f2f] font-medium">
          {WEDDING_INFO.closingLine}
        </p>
        <p className="text-xs text-[#8d5a2b] mt-1 font-medium">
          {WEDDING_INFO.maithiliClosingLine}
        </p>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className="mt-9 min-h-[44px] px-5 py-2 rounded-full border border-[#c9a24d]/60 bg-white/70 text-[#6e1f2f] text-xs font-medium inline-flex items-center gap-2 hover:bg-white transition-colors cursor-pointer"
      >
        <ArrowUp className="w-3.5 h-3.5 text-[#8d5a2b]" />
        <span>Back to top</span>
      </button>
    </footer>
  );
};
