import React, { useState } from 'react';
import { Check, Copy, MapPin, Navigation } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import { useInView } from '../hooks/useInView';

export const LocationSection: React.FC = () => {
  const { ref, inView } = useInView(0.1);
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const addressText = `${WEDDING_INFO.fullAddress} — ${WEDDING_INFO.mapsUrl}`;
    try {
      await navigator.clipboard.writeText(addressText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = addressText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      id="location"
      ref={ref}
      className={`relative py-14 px-5 flex flex-col items-center text-center overflow-hidden ${
        !inView ? 'paused-anim' : ''
      }`}
    >
      <div className="mb-6 max-w-md">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#8d5a2b] font-medium">
          विवाह स्थल
        </p>
        <h2 className="font-display text-3xl text-[#6e1f2f] font-semibold mt-1">
          Location &amp; Venue
        </h2>
        <p className="text-xs text-[#5c2530]/75 mt-1.5">
          Tap the illustrated map to open Janakpur directions
        </p>
      </div>

      {/* Illustrated Map Card (Direct Link) */}
      <a
        href={WEDDING_INFO.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Party Palace Janakpur in Google Maps"
        className="group relative w-full max-w-[366px] rounded-3xl overflow-hidden border border-[#c9a24d]/70 bg-[#fbf1e4] shadow-[0_18px_45px_rgba(74,18,30,0.14)] block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24d]"
      >
        <div className="relative h-56 w-full overflow-hidden">
          <svg
            viewBox="0 0 360 220"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Warm Parchment Map Base */}
            <rect width="360" height="220" fill="#f9efe2" />

            {/* Subtle city blocks & parks */}
            <rect x="20" y="20" width="90" height="58" rx="10" fill="#f1e1ce" />
            <rect x="135" y="18" width="105" height="52" rx="10" fill="#f4e6d5" />
            <rect x="258" y="24" width="84" height="72" rx="12" fill="#e9ece0" />
            <rect x="24" y="128" width="95" height="70" rx="12" fill="#f4e6d5" />
            <rect x="148" y="140" width="188" height="62" rx="12" fill="#f1e1ce" />

            {/* Mithila Ponds / Sacred Sarovar accents */}
            <ellipse cx="70" cy="164" rx="26" ry="14" fill="#d9e7e8" stroke="#b4cfd1" strokeWidth="1.2" />
            <text x="70" y="167" textAnchor="middle" fontSize="7.5" fill="#5e7f82" fontFamily="Montserrat, sans-serif">
              Ganga Sagar
            </text>

            {/* Road Network */}
            <path
              d="M 0 102 Q 110 88, 195 106 T 360 95"
              stroke="#e5cfb0"
              strokeWidth="12"
              fill="none"
            />
            <path
              d="M 122 0 L 122 220"
              stroke="#e5cfb0"
              strokeWidth="9"
              fill="none"
            />
            <path
              d="M 248 0 Q 242 110, 260 220"
              stroke="#e5cfb0"
              strokeWidth="8"
              fill="none"
            />

            {/* Landmark: Janaki Mandir */}
            <g transform="translate(65, 50)">
              <circle cx="0" cy="0" r="14" fill="#fffaf3" stroke="#c9a24d" strokeWidth="1.3" />
              <path d="M-7 4 L7 4 L5 -3 L0 -8 L-5 -3 Z" fill="#c9a24d" />
              <text x="0" y="23" textAnchor="middle" fontSize="8" fontWeight="600" fill="#7c4f24" fontFamily="Montserrat, sans-serif">
                Janaki Mandir
              </text>
            </g>

            {/* Animated Route Path leading to Party Palace Janakpur */}
            <path
              d="M 78 55 C 120 74, 132 106, 185 106 C 228 106, 250 86, 280 74"
              stroke="#6e1f2f"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="6 6"
              fill="none"
              className="animate-route-dash"
            />

            {/* Destination Halo */}
            <circle cx="282" cy="72" r="24" fill="#6e1f2f" fillOpacity="0.1" />
            <circle cx="282" cy="72" r="13" fill="#c9a24d" fillOpacity="0.25" />
          </svg>

          {/* Animated Location Pin Overlay */}
          <div className="absolute top-[22%] right-[16%] flex flex-col items-center pointer-events-none">
            <div className="w-10 h-10 rounded-full bg-[#6e1f2f] text-[#f7e2ae] shadow-lg border-2 border-[#f7e2ae] flex items-center justify-center animate-pin-pulse">
              <MapPin className="w-5 h-5" />
            </div>
          </div>

          {/* Venue Strip inside map footer */}
          <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#fffaf4]/95 border border-[#c9a24d]/50 px-4 py-2.5 flex items-center justify-between text-left shadow-sm">
            <div>
              <p className="font-display text-base font-semibold text-[#6e1f2f]">
                {WEDDING_INFO.venue}
              </p>
              <p className="text-[11px] text-[#5c2530]/80">
                Janakpur, Nepal · Tap card for Maps
              </p>
            </div>
            <Navigation className="w-4 h-4 text-[#8d5a2b] shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </a>

      {/* Action Buttons Below Card */}
      <div className="mt-5 w-full max-w-[366px] grid grid-cols-2 gap-3">
        <a
          href={WEDDING_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] px-4 py-2.5 rounded-full bg-[#6e1f2f] text-[#f9ebd2] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(110,31,47,0.22)] hover:bg-[#591725] active:scale-[0.98] transition-all whitespace-nowrap"
        >
          <Navigation className="w-4 h-4 text-[#e8cf90]" />
          <span>Get directions</span>
        </a>

        <button
          type="button"
          onClick={handleCopyAddress}
          className="min-h-[48px] px-4 py-2.5 rounded-full bg-[#fffaf4] text-[#6e1f2f] border border-[#c9a24d]/75 text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 shadow-sm hover:bg-white active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-700" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-[#8d5a2b]" />
              <span>Copy address</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
