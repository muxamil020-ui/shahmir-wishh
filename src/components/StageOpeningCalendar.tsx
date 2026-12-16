import React, { useState } from 'react';
import { CalendarHeart, Heart, Sparkles } from 'lucide-react';
import {
  AnimatedFlowerSVG,
  CuteTeddySVG,
  SparkleStarSVG,
} from './RomanticIllustrations';
import { musicEngine } from '../utils/romanticMusic';

interface StageOpeningCalendarProps {
  onComplete: () => void;
  onFirstInteract: () => void;
}

const BURST_PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const dist = 95 + (i % 3) * 45;
  return {
    id: i,
    tx: `${Math.cos(angle) * dist}px`,
    ty: `${Math.sin(angle) * dist}px`,
    rot: `${(i % 2 === 0 ? 1 : -1) * (90 + i * 15)}deg`,
    isHeart: i % 2 === 0,
  };
});

export const StageOpeningCalendar: React.FC<StageOpeningCalendarProps> = ({
  onComplete,
  onFirstInteract,
}) => {
  const [flipPhase, setFlipPhase] = useState<'idle' | 'counting' | 'flipped'>('idle');
  const [countdownLabel, setCountdownLabel] = useState<string>('');

  const handleOpenSurprise = () => {
    if (flipPhase !== 'idle') return;
    onFirstInteract();
    musicEngine.playSparkleChime();
    setFlipPhase('counting');
    setCountdownLabel('Counting down to midnight...');

    // Brief magical countdown feel before flipping 24 → 25
    window.setTimeout(() => {
      setCountdownLabel('24-12-2026 → 25-12-2026');
      setFlipPhase('flipped');
      musicEngine.playSparkleChime();
    }, 650);

    // Hold briefly on 25 December 2026 so Shahmir sees the magical transformation
    window.setTimeout(() => {
      onComplete();
    }, 2400);
  };

  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12 animate-stage-enter">
      {/* Surrounding Cute Teddy Bears */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 sm:bottom-10 max-w-6xl mx-auto px-4 flex justify-between items-end z-0 opacity-95">
        <div className="animate-teddy-bob transform -translate-x-2 sm:translate-x-0">
          <CuteTeddySVG
            className="w-24 h-24 sm:w-36 sm:h-36 drop-shadow-[0_10px_20px_rgba(231,84,128,0.18)]"
            variant="cream"
            heartColor="#FF69A6"
          />
        </div>
        <div
          className="animate-teddy-bob transform translate-x-2 sm:translate-x-0"
          style={{ animationDelay: '1.1s' }}
        >
          <CuteTeddySVG
            className="w-24 h-24 sm:w-36 sm:h-36 drop-shadow-[0_10px_20px_rgba(231,84,128,0.18)]"
            variant="caramel"
            heartColor="#E75480"
          />
        </div>
      </div>

      {/* Top Romantic Kicker & Title */}
      <div className="text-center max-w-2xl mx-auto mb-7 relative z-10">
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-[#8A3A57] mb-2">
          <span>A Special Midnight Surprise</span>
          <span aria-hidden="true">·</span>
          <span>For Shahmir</span>
        </div>

        <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl font-bold text-[#E75480] drop-shadow-sm leading-tight text-balance">
          A Magical Moment Awaits You
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#7A2E4B] max-w-md mx-auto leading-relaxed">
          Tap the calendar or button below as the clock strikes your most special day.
        </p>
      </div>

      {/* Center Interactive 3D Flip Calendar */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Decorative Floral Accents framing the Calendar */}
        <div className="relative">
          <div className="absolute -top-6 -left-6 z-20 animate-teddy-bob pointer-events-none">
            <AnimatedFlowerSVG className="w-12 h-12 drop-shadow-sm" color="#FF69A6" />
          </div>
          <div
            className="absolute -bottom-5 -right-6 z-20 animate-teddy-bob pointer-events-none"
            style={{ animationDelay: '0.8s' }}
          >
            <AnimatedFlowerSVG className="w-12 h-12 drop-shadow-sm" color="#FFC0D9" />
          </div>

          {/* Sparkle & Heart Burst when Flipped */}
          {flipPhase === 'flipped' && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
              {BURST_PARTICLES.map((p) => (
                <div
                  key={p.id}
                  className="absolute"
                  style={
                    {
                      '--tx': p.tx,
                      '--ty': p.ty,
                      '--rot': p.rot,
                      animation: 'burstParticle 1.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                    } as React.CSSProperties
                  }
                >
                  {p.isHeart ? (
                    <Heart className="w-5 h-5 text-[#FF69A6] fill-[#FF69A6]" />
                  ) : (
                    <SparkleStarSVG className="w-5 h-5" color="#FFFFFF" />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 3D Calendar Container */}
          <button
            type="button"
            onClick={handleOpenSurprise}
            aria-label="Open Your Birthday Surprise Calendar"
            className="group perspective-1200 w-[285px] sm:w-[340px] h-[310px] sm:h-[350px] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF69A6]/50 rounded-[28px]"
          >
            <div
              className={`relative w-full h-full preserve-3d transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                flipPhase === 'flipped' ? 'rotate-x-180' : 'group-hover:scale-[1.02]'
              }`}
            >
              {/* FRONT FACE: 24 December 2026 */}
              <div className="absolute inset-0 backface-hidden rounded-[28px] bg-white border-2 border-[#FFC0D9] shadow-[0_22px_50px_rgba(231,84,128,0.2)] overflow-hidden flex flex-col">
                {/* Calendar Spiral Header */}
                <div className="bg-gradient-to-r from-[#FF69A6] via-[#E75480] to-[#FF69A6] px-6 py-4 text-white flex items-center justify-between relative">
                  {/* Calendar Rings */}
                  <div className="flex items-center gap-2">
                    <CalendarHeart className="w-5 h-5 text-white/95" />
                    <span className="font-semibold tracking-wider text-sm uppercase">
                      December 2026
                    </span>
                  </div>
                  <span className="text-xs font-medium text-white/90 tabular-nums">
                    24-12-2026
                  </span>
                </div>

                {/* Calendar Body */}
                <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-white to-[#FFF5F9]">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D496A7]">
                    Thursday
                  </span>
                  <div className="font-cursive text-8xl sm:text-9xl font-bold text-[#E75480] leading-none my-1 tabular-nums select-none">
                    24
                  </div>
                  <p className="text-base sm:text-lg font-semibold text-[#5C1D35] tracking-tight">
                    24 December 2026
                  </p>
                  <p className="mt-2 text-xs text-[#8A3A57] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#FF69A6]" />
                    <span>
                      {flipPhase === 'counting'
                        ? 'Midnight magic arriving...'
                        : 'Almost midnight... tap to flip'}
                    </span>
                  </p>
                </div>
              </div>

              {/* BACK FACE: 25 December 2026 (Rotated 180deg on X) */}
              <div
                className="absolute inset-0 backface-hidden rounded-[28px] bg-gradient-to-br from-[#FFF0F6] via-white to-[#FFE4EF] border-2 border-[#FF69A6] shadow-[0_25px_60px_rgba(255,105,166,0.38)] overflow-hidden flex flex-col"
                style={{ transform: 'rotateX(180deg)' }}
              >
                <div className="bg-gradient-to-r from-[#E75480] via-[#FF69A6] to-[#E75480] px-6 py-4 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 fill-white text-white" />
                    <span className="font-semibold tracking-wider text-sm uppercase">
                      December 2026
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-white tabular-nums">
                    25-12-2026
                  </span>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E75480]">
                    Friday · Birthday Magic
                  </span>
                  <div className="font-cursive text-8xl sm:text-9xl font-bold text-[#FF69A6] leading-none my-1 tabular-nums drop-shadow-[0_4px_12px_rgba(255,105,166,0.35)]">
                    25
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-[#5C1D35]">
                    25 December 2026
                  </p>
                  <p className="mt-2 font-cursive text-2xl text-[#E75480]">
                    It&apos;s Shahmir&apos;s Day! 💗
                  </p>
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Countdown / Transition Status Line */}
        <div className="h-7 mt-4 flex items-center justify-center">
          {countdownLabel && (
            <p className="text-sm font-semibold text-[#E75480] animate-word-reveal tracking-wide tabular-nums">
              {countdownLabel}
            </p>
          )}
        </div>

        {/* Primary CTA Button */}
        <button
          type="button"
          onClick={handleOpenSurprise}
          disabled={flipPhase !== 'idle'}
          className="mt-2 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#FF69A6] to-[#E75480] text-white font-semibold text-base sm:text-lg shadow-[0_12px_28px_rgba(231,84,128,0.38)] hover:shadow-[0_16px_36px_rgba(231,84,128,0.5)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-80 whitespace-nowrap"
        >
          <span>Open Your Birthday Surprise ♡</span>
        </button>
      </div>
    </section>
  );
};
