import React from 'react';
import {
  AnimatedFlowerSVG,
  ButterflySVG,
  SparkleStarSVG,
} from './RomanticIllustrations';

interface AmbientBackdropProps {
  showPetalsAndButterflies?: boolean;
  intenseSparkles?: boolean;
}

const FLOATING_HEARTS = [
  { left: '6%', size: 22, dur: '13s', delay: '0s', color: '#FF69A6', opacity: 0.45 },
  { left: '15%', size: 16, dur: '10.5s', delay: '-3s', color: '#E75480', opacity: 0.35 },
  { left: '24%', size: 26, dur: '14.5s', delay: '-7s', color: '#FFC0D9', opacity: 0.6 },
  { left: '36%', size: 18, dur: '11.8s', delay: '-2s', color: '#FF69A6', opacity: 0.4 },
  { left: '52%', size: 20, dur: '15s', delay: '-9s', color: '#E75480', opacity: 0.35 },
  { left: '64%', size: 24, dur: '12.2s', delay: '-4s', color: '#FF69A6', opacity: 0.45 },
  { left: '76%', size: 15, dur: '10.8s', delay: '-6s', color: '#FFC0D9', opacity: 0.55 },
  { left: '86%', size: 28, dur: '14s', delay: '-1.5s', color: '#FF69A6', opacity: 0.4 },
  { left: '93%', size: 18, dur: '12.5s', delay: '-8s', color: '#E75480', opacity: 0.35 },
];

const SPARKLES = [
  { top: '12%', left: '10%', dur: '2.8s', delay: '0s', size: 'w-4 h-4', color: '#FFFFFF' },
  { top: '18%', left: '84%', dur: '3.4s', delay: '0.6s', size: 'w-5 h-5', color: '#FFE4EF' },
  { top: '34%', left: '20%', dur: '2.5s', delay: '1.1s', size: 'w-3.5 h-3.5', color: '#FF69A6' },
  { top: '42%', left: '90%', dur: '3.1s', delay: '0.3s', size: 'w-4 h-4', color: '#FFFFFF' },
  { top: '68%', left: '12%', dur: '3.6s', delay: '0.9s', size: 'w-5 h-5', color: '#FFFFFF' },
  { top: '75%', left: '82%', dur: '2.9s', delay: '1.4s', size: 'w-4 h-4', color: '#FF69A6' },
  { top: '22%', left: '50%', dur: '3.3s', delay: '0.4s', size: 'w-3.5 h-3.5', color: '#FFFFFF' },
  { top: '84%', left: '38%', dur: '2.7s', delay: '1.2s', size: 'w-4 h-4', color: '#FFFFFF' },
];

const FALLING_PETALS = [
  { left: '8%', dur: '10s', delay: '0s', scale: 1, color: '#FFC0D9' },
  { left: '19%', dur: '12s', delay: '-4s', scale: 0.85, color: '#FF69A6' },
  { left: '31%', dur: '9.5s', delay: '-2s', scale: 1.1, color: '#FFD6E7' },
  { left: '44%', dur: '11.5s', delay: '-6s', scale: 0.9, color: '#FFC0D9' },
  { left: '58%', dur: '10.8s', delay: '-1s', scale: 1.05, color: '#FF69A6' },
  { left: '70%', dur: '13s', delay: '-7s', scale: 0.8, color: '#FFD6E7' },
  { left: '82%', dur: '9.8s', delay: '-3.5s', scale: 1.15, color: '#FFC0D9' },
  { left: '92%', dur: '11.2s', delay: '-5s', scale: 0.9, color: '#E75480' },
];

export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({
  showPetalsAndButterflies = false,
  intenseSparkles = false,
}) => {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Soft radial romantic ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.55) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(255, 105, 166, 0.16) 0%, transparent 50%)',
        }}
      />

      {/* Floating Pink Hearts */}
      {FLOATING_HEARTS.map((heart, idx) => (
        <div
          key={`heart-${idx}`}
          className="absolute bottom-0 animate-float-heart"
          style={
            {
              left: heart.left,
              '--dur': heart.dur,
              animationDelay: heart.delay,
              opacity: heart.opacity,
            } as React.CSSProperties
          }
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            fill={heart.color}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}

      {/* Decorative Animated Corner Flowers */}
      <div className="absolute top-6 left-5 opacity-70 animate-teddy-bob hidden sm:block">
        <AnimatedFlowerSVG className="w-12 h-12" color="#FFC0D9" />
      </div>
      <div
        className="absolute bottom-10 left-8 opacity-65 animate-teddy-bob hidden md:block"
        style={{ animationDelay: '1.2s' }}
      >
        <AnimatedFlowerSVG className="w-10 h-10" color="#FF69A6" />
      </div>
      <div
        className="absolute bottom-14 right-8 opacity-65 animate-teddy-bob hidden md:block"
        style={{ animationDelay: '0.6s' }}
      >
        <AnimatedFlowerSVG className="w-12 h-12" color="#FFC0D9" />
      </div>

      {/* Twinkling Stars & Sparkles */}
      {SPARKLES.map((s, idx) => (
        <div
          key={`sparkle-${idx}`}
          className="absolute animate-twinkle"
          style={
            {
              top: s.top,
              left: s.left,
              '--dur': intenseSparkles ? '1.8s' : s.dur,
              animationDelay: s.delay,
            } as React.CSSProperties
          }
        >
          <SparkleStarSVG className={s.size} color={s.color} />
        </div>
      ))}

      {/* Falling Rose Petals & Fluttering Butterflies (Final Birthday Celebration) */}
      {showPetalsAndButterflies && (
        <>
          {FALLING_PETALS.map((p, idx) => (
            <div
              key={`petal-${idx}`}
              className="absolute top-0 animate-fall-petal"
              style={
                {
                  left: p.left,
                  '--dur': p.dur,
                  animationDelay: p.delay,
                } as React.CSSProperties
              }
            >
              <svg
                width={20 * p.scale}
                height={24 * p.scale}
                viewBox="0 0 20 24"
                fill="none"
              >
                <path
                  d="M10 1C15 5 19 11 16 18C13 23 6 23 3 18C0 12 5 5 10 1Z"
                  fill={p.color}
                  fillOpacity="0.8"
                />
              </svg>
            </div>
          ))}

          {/* Floating Butterflies */}
          <div
            className="absolute top-[18%] left-[7%] animate-butterfly-flight"
            style={{ '--dur': '9s' } as React.CSSProperties}
          >
            <ButterflySVG className="w-11 h-11" primary="#FF69A6" accent="#FFE4EF" />
          </div>
          <div
            className="absolute top-[28%] right-[8%] animate-butterfly-flight"
            style={{ '--dur': '11s', animationDelay: '-3s' } as React.CSSProperties}
          >
            <ButterflySVG className="w-12 h-12" primary="#E75480" accent="#FFC0D9" />
          </div>
          <div
            className="absolute bottom-[22%] left-[12%] animate-butterfly-flight hidden sm:block"
            style={{ '--dur': '10s', animationDelay: '-5s' } as React.CSSProperties}
          >
            <ButterflySVG className="w-10 h-10" primary="#FF69A6" accent="#FFD6E7" />
          </div>
          <div
            className="absolute bottom-[28%] right-[12%] animate-butterfly-flight hidden sm:block"
            style={{ '--dur': '8.5s', animationDelay: '-1.5s' } as React.CSSProperties}
          >
            <ButterflySVG className="w-10 h-10" primary="#D496A7" accent="#FFE4EF" />
          </div>
        </>
      )}
    </div>
  );
};
