import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarPlus, Hand } from 'lucide-react';
import { downloadWeddingCalendarEvent, WEDDING_INFO } from '../data/weddingData';
import { useInView } from '../hooks/useInView';
import { GaneshEmblem } from './GaneshEmblem';

interface SaveTheDateScrollProps {
  roseCrisp: string;
  petalSprite: string;
  onCelebrateBurst?: () => void;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  color: string;
  isPetal: boolean;
  alpha: number;
}

function getCountdown() {
  const target = new Date(WEDDING_INFO.targetIsoDate).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export const SaveTheDateScroll: React.FC<SaveTheDateScrollProps> = ({
  roseCrisp,
  petalSprite,
  onCelebrateBurst,
}) => {
  const { ref: sectionRef, inView } = useInView(0.1);
  const [pullProgress, setPullProgress] = useState(0); // 0 = rolled, 1 = unrolled
  const [isUnrolled, setIsUnrolled] = useState(false);
  const [countdown, setCountdown] = useState(getCountdown);
  const [calendarSaved, setCalendarSaved] = useState(false);

  const dragStartYRef = useRef<number | null>(null);
  const dragStartProgressRef = useRef(0);
  const draggedDistanceRef = useRef(0);
  const burstCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const hasCelebratedRef = useRef(false);

  // Live countdown paused when off-screen
  useEffect(() => {
    if (!inView) return;
    setCountdown(getCountdown());
    const id = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, [inView]);

  const triggerBurst = useCallback(() => {
    if (hasCelebratedRef.current) return;
    hasCelebratedRef.current = true;
    onCelebrateBurst?.();

    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const petalImg = new Image();
    petalImg.src = petalSprite;

    const palette = ['#d4af37', '#f3d98c', '#6e1f2f', '#d96b82', '#f7e5c6'];
    const cx = rect.width / 2;
    const cy = rect.height * 0.45;

    const pieces: ConfettiPiece[] = Array.from({ length: 48 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.35;
      const speed = 2.6 + Math.random() * 5.2;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        size: i % 3 === 0 ? 15 : 6 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        color: palette[i % palette.length],
        isPetal: i % 3 === 0,
        alpha: 1,
      };
    });

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.alpha -= 0.011;
        if (p.alpha > 0.02) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          if (p.isPetal && petalImg.complete) {
            ctx.drawImage(petalImg, -p.size / 2, -p.size / 2, p.size, p.size);
          } else {
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
          }
          ctx.restore();
        }
      }
      if (alive) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [onCelebrateBurst, petalSprite]);

  const completeUnroll = useCallback(() => {
    setIsUnrolled(true);
    setPullProgress(1);
    triggerBurst();
  }, [triggerBurst]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isUnrolled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartYRef.current = e.clientY;
    dragStartProgressRef.current = pullProgress;
    draggedDistanceRef.current = 0;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isUnrolled || dragStartYRef.current === null) return;
    const dy = e.clientY - dragStartYRef.current;
    draggedDistanceRef.current = Math.max(draggedDistanceRef.current, Math.abs(dy));
    const next = Math.max(0, Math.min(1, dragStartProgressRef.current + dy / 170));
    setPullProgress(next);
    if (next >= 0.72) {
      dragStartYRef.current = null;
      completeUnroll();
    }
  };

  const onPointerUp = () => {
    if (isUnrolled || dragStartYRef.current === null) return;
    dragStartYRef.current = null;
    if (draggedDistanceRef.current < 10 || pullProgress >= 0.38) {
      completeUnroll();
    } else {
      setPullProgress(0);
    }
  };

  const handleAddToCalendar = () => {
    downloadWeddingCalendarEvent();
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 3000);
  };

  // Visual height interpolation for the unrolling parchment
  const scrollBodyHeight = 28 + pullProgress * 292; // px

  return (
    <section
      id="save-the-date"
      ref={sectionRef}
      className={`relative py-14 px-5 flex flex-col items-center text-center overflow-hidden ${
        !inView ? 'paused-anim' : ''
      }`}
    >
      {/* Section Heading */}
      <div className="mb-7 max-w-sm">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#8d5a2b] font-medium">
          शुभ विवाह तिथि
        </p>
        <h2 className="font-display text-3xl text-[#6e1f2f] font-semibold mt-1">
          Save the Date
        </h2>
        <p className="text-xs text-[#5c2530]/75 mt-1.5">
          {isUnrolled
            ? 'The auspicious date is revealed'
            : 'Pull the golden tassel down or tap to unroll the scroll'}
        </p>
      </div>

      {/* Interactive Scroll Stage */}
      <div className="relative w-full max-w-[356px] flex flex-col items-center">
        {/* Local Confetti & Petal Burst Canvas */}
        <canvas
          ref={burstCanvasRef}
          className="pointer-events-none absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] z-30"
        />

        {/* Top Golden Rod */}
        <div className="relative z-20 w-[104%] h-4 flex items-center justify-between">
          {/* Left Finial */}
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#f3db97] via-[#c9a24d] to-[#87621b] shadow-md border border-[#fff2cb]/60" />
          {/* Rod Shaft */}
          <div className="flex-1 h-2.5 -mx-1 bg-gradient-to-b from-[#f6e3aa] via-[#c9a24d] to-[#7c5917] shadow-[0_3px_8px_rgba(62,16,26,0.28)]" />
          {/* Right Finial */}
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#f3db97] via-[#c9a24d] to-[#87621b] shadow-md border border-[#fff2cb]/60" />
        </div>

        {/* Unrolling Ivory Parchment Body */}
        <div
          className="relative z-10 w-[90%] overflow-hidden bg-gradient-to-b from-[#fffaf3] via-[#fdf3e6] to-[#f8e7d3] border-x border-[#c9a24d]/55 shadow-[0_18px_40px_rgba(74,18,30,0.14)]"
          style={{
            height: `${scrollBodyHeight}px`,
            transition: dragStartYRef.current === null ? 'height 0.65s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
          }}
        >
          {/* Inner Framed Parchment Content */}
          <div
            className="w-full h-[320px] p-4 flex flex-col items-center justify-center relative"
            style={{
              opacity: Math.max(0, (pullProgress - 0.18) / 0.82),
              transition: dragStartYRef.current === null ? 'opacity 0.55s ease' : 'none',
            }}
          >
            {/* Rose Corners inside scroll */}
            <img
              src={roseCrisp}
              alt=""
              className="pointer-events-none absolute -top-5 -left-5 w-16 h-16 opacity-80"
            />
            <img
              src={roseCrisp}
              alt=""
              className="pointer-events-none absolute -bottom-5 -right-5 w-16 h-16 opacity-80"
            />

            {/* Gold Inner Border */}
            <div className="w-full h-full border border-[#c9a24d]/70 rounded-sm px-4 py-4 flex flex-col items-center justify-center relative">
              <div className="pointer-events-none absolute inset-1 border border-[#c9a24d]/30" />

              <GaneshEmblem className="w-11 h-11 mb-1.5" />
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#8d5a2b] font-semibold">
                शुभ लग्न · Auspicious Day
              </p>

              <p className="font-display text-2xl text-[#6e1f2f] font-semibold mt-2 leading-snug">
                {WEDDING_INFO.dateLabel}
              </p>
              <p className="text-sm font-medium text-[#6e1f2f]/85 mt-1">
                {WEDDING_INFO.timeLabel} · {WEDDING_INFO.cityLabel}
              </p>

              <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c9a24d] to-transparent my-3" />

              <p className="font-display text-lg text-[#4a121e] font-medium">
                {WEDDING_INFO.venue}
              </p>
              <p className="text-[11px] text-[#8d5a2b] mt-0.5">
                मिथिला धाम · जनकपुर, नेपाल
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Roller + Hanging Braided Tassel & Pull Gesture */}
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              completeUnroll();
            }
          }}
          aria-label={isUnrolled ? 'Wedding date scroll revealed' : 'Pull or tap tassel to reveal wedding date'}
          className={`relative z-20 w-[96%] flex flex-col items-center select-none touch-none ${
            isUnrolled ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          {/* Rolled parchment cylinder */}
          <div className="w-full h-5 rounded-full bg-gradient-to-b from-[#fdf2e2] via-[#e9d1af] to-[#c9a87a] border border-[#c9a24d]/70 shadow-[0_6px_14px_rgba(74,18,30,0.2)] flex items-center justify-between px-1">
            <span className="w-3 h-3 rounded-full bg-[#c9a24d]" />
            <span className="w-3 h-3 rounded-full bg-[#c9a24d]" />
          </div>

          {/* Hanging Wine & Gold Tassel */}
          <div className="flex flex-col items-center -mt-0.5">
            <div className="w-1 h-4 bg-gradient-to-b from-[#d4af37] to-[#8d5a2b]" />
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#f3db97] to-[#9b7124] border border-[#fff2cb]/60 shadow" />
            <div className="w-7 h-10 bg-gradient-to-b from-[#8b263d] via-[#6e1f2f] to-[#460f1a] rounded-b-xl shadow-md flex justify-around px-1 pt-1">
              <span className="w-px h-full bg-[#d4af37]/40" />
              <span className="w-px h-full bg-[#d4af37]/40" />
              <span className="w-px h-full bg-[#d4af37]/40" />
            </div>

            {/* Animated Finger Cue (hidden once unrolled) */}
            {!isUnrolled && (
              <div className="mt-2 flex flex-col items-center text-[#6e1f2f]/80 pointer-events-none">
                <Hand className="w-5 h-5 animate-finger-cue text-[#6e1f2f]" />
                <span className="mt-5 text-[11px] font-medium tracking-wider uppercase text-[#8d5a2b]">
                  Pull or Tap
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Single-Line Live Countdown & Add to Calendar */}
      <div className="mt-8 w-full max-w-sm flex flex-col items-center gap-4">
        <div
          aria-label="Countdown to wedding day"
          className="text-sm sm:text-base font-medium text-[#6e1f2f] tabular-nums tracking-wide flex items-center justify-center gap-2 sm:gap-3 whitespace-nowrap"
        >
          <span>
            <strong className="font-display text-lg sm:text-xl font-semibold">{countdown.days}</strong>d
          </span>
          <span aria-hidden="true" className="text-[#c9a24d]">·</span>
          <span>
            <strong className="font-display text-lg sm:text-xl font-semibold">
              {String(countdown.hours).padStart(2, '0')}
            </strong>
            hrs
          </span>
          <span aria-hidden="true" className="text-[#c9a24d]">·</span>
          <span>
            <strong className="font-display text-lg sm:text-xl font-semibold">
              {String(countdown.minutes).padStart(2, '0')}
            </strong>
            min
          </span>
          <span aria-hidden="true" className="text-[#c9a24d]">·</span>
          <span>
            <strong className="font-display text-lg sm:text-xl font-semibold">
              {String(countdown.seconds).padStart(2, '0')}
            </strong>
            sec
          </span>
        </div>

        <button
          type="button"
          onClick={handleAddToCalendar}
          className="min-h-[46px] px-6 py-2.5 rounded-full bg-[#6e1f2f] text-[#f9ebd2] text-sm font-medium tracking-wide inline-flex items-center justify-center gap-2.5 shadow-[0_8px_20px_rgba(110,31,47,0.22)] hover:bg-[#591725] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
        >
          <CalendarPlus className="w-4 h-4 text-[#e8cf90]" />
          <span>{calendarSaved ? 'Calendar invite downloaded' : 'Add to calendar'}</span>
        </button>
      </div>
    </section>
  );
};
