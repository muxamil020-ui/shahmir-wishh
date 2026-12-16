import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { SparkleStarSVG } from './RomanticIllustrations';
import { musicEngine } from '../utils/romanticMusic';

interface StageBalloonsProps {
  onComplete: () => void;
}

interface BalloonConfig {
  id: number;
  word: string;
  fillTop: string;
  fillBottom: string;
  ribbonColor: string;
  floatDuration: string;
  floatDelay: string;
}

const BALLOONS: BalloonConfig[] = [
  {
    id: 1,
    word: 'YOU',
    fillTop: '#FFC0D9',
    fillBottom: '#FF69A6',
    ribbonColor: '#E75480',
    floatDuration: '3.4s',
    floatDelay: '0s',
  },
  {
    id: 2,
    word: 'ARE',
    fillTop: '#FFD6E7',
    fillBottom: '#FF85B8',
    ribbonColor: '#D496A7',
    floatDuration: '3.9s',
    floatDelay: '0.4s',
  },
  {
    id: 3,
    word: 'MY',
    fillTop: '#FF8CC0',
    fillBottom: '#E75480',
    ribbonColor: '#FF69A6',
    floatDuration: '3.6s',
    floatDelay: '0.8s',
  },
  {
    id: 4,
    word: 'LOVE',
    fillTop: '#FF69A6',
    fillBottom: '#C93A68',
    ribbonColor: '#E75480',
    floatDuration: '4.1s',
    floatDelay: '0.2s',
  },
];

const POP_BURST = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  const dist = 48 + (i % 2) * 26;
  return {
    tx: `${Math.cos(angle) * dist}px`,
    ty: `${Math.sin(angle) * dist}px`,
    rot: `${i * 30}deg`,
    isHeart: i % 2 === 0,
  };
});

export const StageBalloons: React.FC<StageBalloonsProps> = ({ onComplete }) => {
  const [poppedIds, setPoppedIds] = useState<number[]>([]);

  const handlePopBalloon = (id: number) => {
    if (poppedIds.includes(id)) return;
    musicEngine.playBalloonPop();
    const next = [...poppedIds, id];
    setPoppedIds(next);

    if (next.length === BALLOONS.length) {
      window.setTimeout(() => {
        musicEngine.playSparkleChime();
      }, 260);
    }
  };

  const allPopped = poppedIds.length === BALLOONS.length;

  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-14 animate-stage-enter">
      {/* Header Prompt */}
      <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12">
        <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#8A3A57] mb-2">
          Pop Each Balloon To Reveal A Secret
        </p>
        <h2 className="font-cursive text-4xl sm:text-5xl font-bold text-[#E75480] text-balance">
          {allPopped ? 'Every Word Is True 💗' : 'Tap All Four Pink Balloons'}
        </h2>
        <p className="mt-2 text-sm text-[#7A2E4B] tabular-nums">
          {poppedIds.length} of 4 balloons popped
        </p>
      </div>

      {/* Four Large Interactive Balloons Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 max-w-4xl w-full items-center justify-items-center">
        {BALLOONS.map((balloon) => {
          const isPopped = poppedIds.includes(balloon.id);
          return (
            <div
              key={balloon.id}
              className="relative flex flex-col items-center justify-center w-36 h-48 sm:w-44 sm:h-56"
            >
              {!isPopped ? (
                <button
                  type="button"
                  onClick={() => handlePopBalloon(balloon.id)}
                  aria-label={`Pop balloon ${balloon.id}`}
                  className="group relative flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF69A6]/50 rounded-full p-2 transition-transform duration-200 hover:scale-105 active:scale-95 animate-balloon-float"
                  style={
                    {
                      '--dur': balloon.floatDuration,
                      animationDelay: balloon.floatDelay,
                    } as React.CSSProperties
                  }
                >
                  <svg
                    viewBox="0 0 120 175"
                    className="w-28 h-40 sm:w-36 sm:h-52 drop-shadow-[0_18px_28px_rgba(231,84,128,0.28)]"
                  >
                    <defs>
                      <radialGradient id={`grad-${balloon.id}`} cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                        <stop offset="28%" stopColor={balloon.fillTop} />
                        <stop offset="100%" stopColor={balloon.fillBottom} />
                      </radialGradient>
                    </defs>

                    {/* Balloon Body */}
                    <path
                      d="M60 8C30 8 10 31 10 62C10 96 38 118 60 124C82 118 110 96 110 62C110 31 90 8 60 8Z"
                      fill={`url(#grad-${balloon.id})`}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />

                    {/* Glossy Shine */}
                    <ellipse
                      cx="36"
                      cy="42"
                      rx="10"
                      ry="18"
                      transform="rotate(-22 36 42)"
                      fill="#FFFFFF"
                      fillOpacity="0.48"
                    />
                    <circle cx="46" cy="24" r="3.5" fill="#FFFFFF" fillOpacity="0.7" />

                    {/* Subtle Heart Emblem on Balloon */}
                    <path
                      d="M60 76C60 76 47 67 47 58C47 53 51 50 55 50C57.5 50 59.3 51.4 60 53C60.7 51.4 62.5 50 65 50C69 50 73 53 73 58C73 67 60 76 60 76Z"
                      fill="#FFFFFF"
                      fillOpacity="0.42"
                    />

                    {/* Knot */}
                    <path
                      d="M54 124L66 124L60 132Z"
                      fill={balloon.fillBottom}
                    />

                    {/* Curly Ribbon String */}
                    <path
                      d="M60 132C52 142 68 150 58 160C52 166 61 171 63 174"
                      stroke={balloon.ribbonColor}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                  <span className="mt-1 text-xs font-semibold text-[#8A3A57] opacity-80 group-hover:opacity-100">
                    Tap me!
                  </span>
                </button>
              ) : (
                /* Popped Reveal Word + Burst Particles */
                <div className="relative flex flex-col items-center justify-center w-full h-full">
                  {/* Pop Burst Particles */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {POP_BURST.map((p, idx) => (
                      <div
                        key={idx}
                        className="absolute"
                        style={
                          {
                            '--tx': p.tx,
                            '--ty': p.ty,
                            '--rot': p.rot,
                            animation: 'burstParticle 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                          } as React.CSSProperties
                        }
                      >
                        {p.isHeart ? (
                          <Heart className="w-4 h-4 text-[#FF69A6] fill-[#FF69A6]" />
                        ) : (
                          <SparkleStarSVG className="w-4 h-4" color="#FFFFFF" />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Revealed Word Card */}
                  <div className="animate-word-reveal flex flex-col items-center justify-center w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white/95 border-2 border-[#FF69A6] shadow-[0_16px_40px_rgba(255,105,166,0.28)]">
                    <span className="font-cursive text-3xl sm:text-4xl font-bold text-[#E75480] tracking-wide">
                      {balloon.word}
                    </span>
                    <Heart className="w-4 h-4 text-[#FF69A6] fill-[#FF69A6] mt-1" />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Complete Phrase Reveal & Final Surprise Button */}
      <div className="mt-10 sm:mt-14 min-h-[160px] flex flex-col items-center justify-center text-center">
        {allPopped ? (
          <div className="animate-stage-enter flex flex-col items-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-3xl bg-white/85 backdrop-blur-sm border border-[#FFC0D9] shadow-[0_14px_38px_rgba(231,84,128,0.22)]">
              <Sparkles className="w-6 h-6 text-[#FF69A6] animate-twinkle" />
              <h3 className="font-cursive text-3xl sm:text-5xl font-bold text-[#E75480] animate-final-glow">
                YOU ARE MY LOVE 💗
              </h3>
              <Sparkles className="w-6 h-6 text-[#FF69A6] animate-twinkle" />
            </div>

            <button
              type="button"
              onClick={() => {
                musicEngine.playSparkleChime();
                onComplete();
              }}
              className="mt-8 inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full bg-gradient-to-r from-[#FF69A6] via-[#E75480] to-[#FF69A6] text-white font-bold text-base sm:text-lg shadow-[0_14px_34px_rgba(231,84,128,0.42)] hover:shadow-[0_18px_42px_rgba(231,84,128,0.6)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer animate-gentle-glow whitespace-nowrap"
            >
              <span>CLICK ME, MY LOVE 💕</span>
            </button>
          </div>
        ) : (
          <p className="text-sm font-medium text-[#8A3A57]/85 italic">
            Pop all four balloons to unlock your final message...
          </p>
        )}
      </div>
    </section>
  );
};
