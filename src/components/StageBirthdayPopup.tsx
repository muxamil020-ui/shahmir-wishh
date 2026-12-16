import React, { useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { CuteTeddySVG, SparkleStarSVG } from './RomanticIllustrations';
import { musicEngine } from '../utils/romanticMusic';

interface StageBirthdayPopupProps {
  onComplete: () => void;
}

const FUNNY_MESSAGES = [
  'No? Are you sure? 🥺',
  'You cannot escape!',
  'Wrong button, my love!',
  'Only YES is allowed! 💗',
];

const CELEBRATION_PIECES = Array.from({ length: 34 }, (_, i) => {
  const angle = (i / 34) * Math.PI * 2;
  const speed = 110 + (i % 5) * 45;
  return {
    id: i,
    tx: `${Math.cos(angle) * speed}px`,
    ty: `${Math.sin(angle) * speed - 60}px`,
    type: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'confetti' : 'sparkle',
    color: ['#FF69A6', '#E75480', '#FFC0D9', '#FFFFFF', '#D496A7'][i % 5],
    delay: `${(i % 4) * 40}ms`,
  };
});

const RISING_BALLOONS = [
  { left: '12%', color: '#FF69A6', delay: '0s', size: 54 },
  { left: '28%', color: '#FFC0D9', delay: '0.15s', size: 48 },
  { left: '48%', color: '#E75480', delay: '0.08s', size: 58 },
  { left: '68%', color: '#FF69A6', delay: '0.2s', size: 50 },
  { left: '84%', color: '#FFD6E7', delay: '0.1s', size: 52 },
];

export const StageBirthdayPopup: React.FC<StageBirthdayPopupProps> = ({ onComplete }) => {
  const [escapeCount, setEscapeCount] = useState(0);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const yesBtnRef = useRef<HTMLButtonElement | null>(null);

  const dodgeNoButton = (e?: React.SyntheticEvent) => {
    if (celebrating) return;
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    musicEngine.playPlayfulDodge();

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const btnW = noBtnRef.current?.offsetWidth || 120;
    const btnH = noBtnRef.current?.offsetHeight || 48;

    const minX = 18;
    const maxX = Math.max(minX + 20, vw - btnW - 18);
    const minY = 74; // Stay below top sound toggle
    const maxY = Math.max(minY + 20, vh - btnH - 24);

    const yesRect = yesBtnRef.current?.getBoundingClientRect();

    let nextX = minX + Math.random() * (maxX - minX);
    let nextY = minY + Math.random() * (maxY - minY);

    // Try up to 10 random spots to avoid overlapping the YES button or current spot
    for (let attempt = 0; attempt < 10; attempt++) {
      const candidateX = minX + Math.random() * (maxX - minX);
      const candidateY = minY + Math.random() * (maxY - minY);

      const farFromCurrent =
        !noPos ||
        Math.hypot(candidateX - noPos.x, candidateY - noPos.y) > Math.min(vw, vh) * 0.22;

      const overlapsYes =
        yesRect &&
        candidateX < yesRect.right + 28 &&
        candidateX + btnW > yesRect.left - 28 &&
        candidateY < yesRect.bottom + 28 &&
        candidateY + btnH > yesRect.top - 28;

      if (farFromCurrent && !overlapsYes) {
        nextX = candidateX;
        nextY = candidateY;
        break;
      }
    }

    setNoPos({ x: nextX, y: nextY });
    setEscapeCount((c) => c + 1);
    setShakeKey((k) => k + 1);
  };

  const handleYesClick = () => {
    if (celebrating) return;
    setCelebrating(true);
    musicEngine.playSparkleChime();
    window.setTimeout(() => {
      onComplete();
    }, 1750);
  };

  const currentMessage =
    escapeCount > 0
      ? FUNNY_MESSAGES[(escapeCount - 1) % FUNNY_MESSAGES.length]
      : null;

  const noScale = Math.max(0.76, 1 - escapeCount * 0.035);
  const yesScale = Math.min(1.18, 1 + escapeCount * 0.03);

  return (
    <section className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12 animate-stage-enter">
      {/* Celebration Overlay on YES */}
      {celebrating && (
        <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden flex items-center justify-center">
          {/* Heart & Confetti Explosion */}
          {CELEBRATION_PIECES.map((piece) => (
            <div
              key={piece.id}
              className="absolute"
              style={
                {
                  '--tx': piece.tx,
                  '--ty': piece.ty,
                  animation: `confettiRiseAndFall 1.5s cubic-bezier(0.16, 1, 0.3, 1) ${piece.delay} forwards`,
                } as React.CSSProperties
              }
            >
              {piece.type === 'heart' ? (
                <Heart
                  className="w-6 h-6"
                  style={{ color: piece.color, fill: piece.color }}
                />
              ) : piece.type === 'sparkle' ? (
                <SparkleStarSVG className="w-5 h-5" color={piece.color} />
              ) : (
                <span
                  className="block w-3 h-4 rounded-sm"
                  style={{ backgroundColor: piece.color }}
                />
              )}
            </div>
          ))}

          {/* Floating Celebration Balloons Rising Up */}
          {RISING_BALLOONS.map((b, idx) => (
            <div
              key={idx}
              className="absolute -bottom-24"
              style={{
                left: b.left,
                animation: `floatUpHeart 2.4s ease-out ${b.delay} forwards`,
              }}
            >
              <svg width={b.size} height={b.size * 1.35} viewBox="0 0 60 82">
                <ellipse cx="30" cy="30" rx="24" ry="28" fill={b.color} />
                <ellipse cx="22" cy="20" rx="6" ry="10" fill="#FFFFFF" fillOpacity="0.45" transform="rotate(-18 22 20)" />
                <path d="M27 58L33 58L30 63Z" fill={b.color} />
                <path d="M30 63Q26 71 31 80" stroke="#D496A7" strokeWidth="1.5" fill="none" />
              </svg>
            </div>
          ))}
        </div>
      )}

      {/* Center Animated Popup Card */}
      <div className="relative w-full max-w-lg rounded-[32px] bg-white/95 backdrop-blur-md border-2 border-[#FFC0D9] shadow-[0_28px_70px_rgba(231,84,128,0.25)] px-6 sm:px-10 pt-14 pb-10 text-center">
        {/* Peeking Teddy on Top Border */}
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 animate-teddy-bob">
          <CuteTeddySVG
            className="w-28 h-28 drop-shadow-[0_10px_20px_rgba(231,84,128,0.22)]"
            variant="cream"
            heartColor="#FF69A6"
          />
        </div>

        {/* Framed Portrait of Shahmir */}
        <div className="mt-4 mb-3 flex justify-center">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-[#FF69A6] via-[#FFC0D9] to-[#E75480] shadow-[0_10px_24px_rgba(231,84,128,0.28)]">
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.47.42_PM__2__975c4f98.jpeg"
              alt="Shahmir smiling"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top rounded-full border-2 border-white"
            />
          </div>
        </div>

        <h2 className="mt-1 font-cursive text-3xl sm:text-4xl md:text-[42px] font-bold text-[#E75480] leading-snug text-balance">
          HAPPY BIRTHDAY TO YOU, MY LOVE SHAHMIR! 🎂💗
        </h2>

        <p className="mt-4 text-base sm:text-lg font-medium text-[#5C1D35]">
          Are you ready for your little surprise? 🥺
        </p>

        {/* Funny Runaway Message Display */}
        <div className="min-h-[36px] mt-4 flex items-center justify-center">
          {currentMessage && (
            <p
              key={escapeCount}
              className="text-sm sm:text-base font-semibold text-[#FF69A6] animate-word-reveal"
            >
              {currentMessage}
            </p>
          )}
        </div>

        {/* YES & NO Action Buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4 min-h-[64px]">
          <button
            ref={yesBtnRef}
            type="button"
            onClick={handleYesClick}
            disabled={celebrating}
            style={{ transform: `scale(${yesScale})` }}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#FF69A6] to-[#E75480] text-white font-bold text-base sm:text-lg shadow-[0_12px_28px_rgba(231,84,128,0.4)] hover:shadow-[0_16px_34px_rgba(231,84,128,0.55)] active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap min-w-[132px]"
          >
            <span>{celebrating ? 'YAY! 💗' : 'YES 💗'}</span>
          </button>

          {/* Initial inline placeholder slot for NO before it runs away */}
          {noPos === null ? (
            <button
              ref={noBtnRef}
              type="button"
              onMouseEnter={dodgeNoButton}
              onTouchStart={dodgeNoButton}
              onPointerDown={(e) => {
                if (e.pointerType === 'touch' || e.pointerType === 'pen') {
                  dodgeNoButton(e);
                }
              }}
              onClick={dodgeNoButton}
              className="inline-flex items-center justify-center gap-1.5 px-7 py-3.5 rounded-full bg-[#FFE4EF] text-[#8A3A57] border border-[#FFC0D9] font-semibold text-base shadow-sm hover:bg-[#FFD6E7] transition-all duration-150 cursor-pointer whitespace-nowrap min-w-[120px]"
            >
              <span>NO 🙈</span>
            </button>
          ) : (
            <div className="w-[120px] h-[52px] hidden sm:block" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* Escaped Floating NO Button */}
      {noPos !== null && !celebrating && (
        <button
          ref={noBtnRef}
          key={shakeKey}
          type="button"
          onMouseEnter={dodgeNoButton}
          onTouchStart={dodgeNoButton}
          onPointerDown={(e) => {
            dodgeNoButton(e);
          }}
          onClick={dodgeNoButton}
          style={{
            position: 'fixed',
            left: `${noPos.x}px`,
            top: `${noPos.y}px`,
            transform: `scale(${noScale})`,
            transition: 'left 180ms cubic-bezier(0.16, 1, 0.3, 1), top 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            zIndex: 50,
          }}
          className="inline-flex items-center justify-center gap-1.5 px-7 py-3.5 rounded-full bg-white text-[#8A3A57] border-2 border-[#FF69A6] font-semibold text-base shadow-[0_12px_28px_rgba(231,84,128,0.25)] animate-playful-shake cursor-pointer whitespace-nowrap select-none"
        >
          <span>NO 🙈</span>
        </button>
      )}
    </section>
  );
};
