import React, { useEffect, useMemo, useState } from 'react';
import { Flame, Heart, RotateCcw, Sparkles, Wind } from 'lucide-react';
import {
  AnimatedFlowerSVG,
  CandleWithFlameSVG,
  CuteTeddySVG,
} from './RomanticIllustrations';
import {
  BirthdayCoupons,
  LoveNoteJar,
  ShahmirPolaroidGallery,
} from './ShahmirGalleryAndExtras';
import { musicEngine } from '../utils/romanticMusic';

interface StageFinalWishProps {
  onReplay: () => void;
}

const WISH_PARAGRAPHS = [
  {
    id: 0,
    text: 'Happy Birthday, my dearest Shahmir! 💗',
    style: 'opening' as const,
  },
  {
    id: 1,
    text: 'Today is all about you, the most special person in my world. I wish I could make this day as beautiful as your smile and fill it with as much happiness as you bring into my life.',
    style: 'body' as const,
  },
  {
    id: 2,
    text: 'You are my happiness, my favorite person, and one of the most beautiful parts of my world. Every little moment with you means so much to me. Your smile makes my days brighter, and just having you in my life makes everything feel more special.',
    style: 'body' as const,
  },
  {
    id: 3,
    text: 'I wish you endless happiness, success, good health, and all the beautiful things your heart desires. May every dream you hold come true, and may you always have reasons to smile.',
    style: 'body' as const,
  },
  {
    id: 4,
    text: 'I hope this new chapter of your life brings you countless unforgettable memories, exciting adventures, and beautiful moments.',
    style: 'body' as const,
  },
  {
    id: 5,
    text: 'No matter how many birthdays pass, I hope you always feel loved, appreciated, and special.',
    style: 'body' as const,
  },
  {
    id: 6,
    text: 'Thank you for being YOU.',
    style: 'emphasis' as const,
  },
  {
    id: 7,
    text: 'I LOVE YOU SO MUCH, SHAHMIR! 💗🎀',
    style: 'finale' as const,
  },
  {
    id: 8,
    text: 'HAPPY BIRTHDAY ONCE AGAIN, MY LOVE! 🎂💕',
    style: 'finale' as const,
  },
];

interface WordToken {
  paragraphId: number;
  word: string;
  globalIndex: number;
  isParagraphEnd: boolean;
}

export const StageFinalWish: React.FC<StageFinalWishProps> = ({ onReplay }) => {
  const { tokens, totalWords } = useMemo(() => {
    const list: WordToken[] = [];
    let idx = 0;
    WISH_PARAGRAPHS.forEach((p) => {
      const words = p.text.split(/\s+/);
      words.forEach((word, wIdx) => {
        list.push({
          paragraphId: p.id,
          word,
          globalIndex: idx++,
          isParagraphEnd: wIdx === words.length - 1,
        });
      });
    });
    return { tokens: list, totalWords: idx };
  }, []);

  const [visibleCount, setVisibleCount] = useState(1);
  const [candlesLit, setCandlesLit] = useState<boolean[]>([true, true, true, true, true]);
  const [imgErrors, setImgErrors] = useState<{
    teddy?: boolean;
    roses?: boolean;
    cake?: boolean;
  }>({});

  const isTypingDone = visibleCount >= totalWords;

  useEffect(() => {
    if (visibleCount >= totalWords) return;

    const currentToken = tokens[visibleCount - 1];
    let delay = 82;
    if (currentToken?.isParagraphEnd) {
      delay = 340;
    } else if (/[.,!?]$/.test(currentToken?.word || '')) {
      delay = 175;
    }

    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(totalWords, prev + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [visibleCount, totalWords, tokens]);

  const [loveShowerId, setLoveShowerId] = useState(0);

  const toggleCandle = (index: number) => {
    musicEngine.playBalloonPop();
    setCandlesLit((prev) => prev.map((lit, i) => (i === index ? !lit : lit)));
  };

  const allBlownOut = candlesLit.every((c) => !c);

  const handleBlowAllCandles = () => {
    if (allBlownOut) {
      musicEngine.playSparkleChime();
      setCandlesLit([true, true, true, true, true]);
    } else {
      musicEngine.playSparkleChime();
      setCandlesLit([false, false, false, false, false]);
      setLoveShowerId((id) => id + 1);
    }
  };

  const triggerLoveShower = () => {
    musicEngine.playSparkleChime();
    setLoveShowerId((id) => id + 1);
  };

  return (
    <section className="relative z-10 min-h-screen w-full bg-gradient-to-b from-[#FFE4EF]/85 via-[#FFD6E7]/85 to-[#FFC0D9]/85 py-12 sm:py-16 px-4 sm:px-6 animate-stage-enter">
      {/* On-demand Floating Love Shower Burst */}
      {loveShowerId > 0 && (
        <div
          key={loveShowerId}
          className="fixed inset-0 pointer-events-none z-40 overflow-hidden"
          aria-hidden="true"
        >
          {Array.from({ length: 22 }).map((_, idx) => (
            <div
              key={idx}
              className="absolute bottom-0"
              style={{
                left: `${4 + idx * 4.3}%`,
                animation: `floatUpHeart ${2.4 + (idx % 4) * 0.45}s ease-out ${(idx % 5) * 80}ms forwards`,
              }}
            >
              <Heart
                className="w-6 h-6 sm:w-8 sm:h-8"
                style={{
                  color: idx % 2 === 0 ? '#FF69A6' : '#E75480',
                  fill: idx % 2 === 0 ? '#FF69A6' : '#FFC0D9',
                }}
              />
            </div>
          ))}
        </div>
      )}
      <div className="max-w-5xl mx-auto">
        {/* Celebration Header Banner with Animated Teddies */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="flex items-center justify-center gap-3 sm:gap-8 mb-3">
            <div className="animate-teddy-bob">
              <CuteTeddySVG
                className="w-20 h-20 sm:w-28 sm:h-28 drop-shadow-[0_10px_22px_rgba(231,84,128,0.2)]"
                variant="cream"
                heartColor="#FF69A6"
              />
            </div>

            <div className="flex flex-col items-center">
              <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#8A3A57]">
                25 December 2026 · Forever Special
              </span>
              <h1 className="mt-1 font-cursive text-4xl sm:text-6xl font-bold text-[#E75480] drop-shadow-sm text-balance">
                For My Dearest Shahmir
              </h1>
            </div>

            <div
              className="animate-teddy-bob"
              style={{ animationDelay: '0.9s' }}
            >
              <CuteTeddySVG
                className="w-20 h-20 sm:w-28 sm:h-28 drop-shadow-[0_10px_22px_rgba(231,84,128,0.2)]"
                variant="caramel"
                heartColor="#E75480"
              />
            </div>
          </div>
        </div>

        {/* Visual Celebration Showcase: Birthday Cake with Candles, Teddy Keepsake & Pink Roses */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
          {/* Centerpiece Birthday Cake with Interactive Flickering Candles */}
          <div className="lg:col-span-5 rounded-[30px] bg-white/85 backdrop-blur-sm border-2 border-[#FFC0D9] shadow-[0_18px_46px_rgba(231,84,128,0.18)] p-5 sm:p-6 flex flex-col items-center justify-between">
            <div className="relative w-full max-w-[300px] mx-auto pt-7">
              {/* 5 Animated Candles arranged neatly on top of the cake */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex items-end justify-center gap-2.5 sm:gap-3">
                {candlesLit.map((lit, idx) => (
                  <CandleWithFlameSVG
                    key={idx}
                    lit={lit}
                    delay={`${idx * 0.22}s`}
                    onClick={() => toggleCandle(idx)}
                  />
                ))}
              </div>

              {/* Bespoke Tiered Pink Cake Artwork */}
              <div className="relative aspect-square rounded-[24px] overflow-hidden border border-[#FFD6E7] bg-[#FFE4EF]">
                {!imgErrors.cake ? (
                  <img
                    src="/src/assets/images/romantic_birthday_cake_1797446141282.jpg"
                    alt="Tiered pastel pink birthday cake with buttercream roses and rose-gold pearls"
                    referrerPolicy="no-referrer"
                    onError={() => setImgErrors((p) => ({ ...p, cake: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FFE4EF] to-[#FFC0D9] text-[#E75480] p-6 text-center">
                    <Heart className="w-12 h-12 fill-[#FF69A6] text-[#FF69A6] mb-2" />
                    <span className="font-cursive text-3xl font-bold">
                      Happy Birthday Shahmir
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 text-center">
              <p className="font-cursive text-2xl font-bold text-[#E75480]">
                {allBlownOut ? 'Wish Sent To The Stars! 🌟💗' : 'Make a Birthday Wish 🎂'}
              </p>
              <p className="text-xs text-[#8A3A57] mt-1">
                {allBlownOut
                  ? 'May every dream in your heart come true, Shahmir!'
                  : 'Tap individual candles or blow them all out together'}
              </p>

              <button
                type="button"
                onClick={handleBlowAllCandles}
                className="mt-3.5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF69A6] to-[#E75480] text-white text-xs sm:text-sm font-semibold shadow-[0_8px_20px_rgba(231,84,128,0.3)] hover:scale-105 active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
              >
                {allBlownOut ? (
                  <>
                    <Flame className="w-4 h-4" />
                    <span>Relight Candles ✨</span>
                  </>
                ) : (
                  <>
                    <Wind className="w-4 h-4" />
                    <span>Blow Candles &amp; Make a Wish ✨</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Heartfelt Word-by-Word Letter inside Ornate Romantic Frame */}
          <div className="lg:col-span-7 relative rounded-[32px] bg-white/95 backdrop-blur-md border-2 border-[#FF69A6]/55 shadow-[0_22px_56px_rgba(231,84,128,0.2)] p-6 sm:p-10 flex flex-col justify-between">
            {/* Inner Romantic Decorative Hairline Border */}
            <div
              className="pointer-events-none absolute inset-3 rounded-[24px] border border-[#FFC0D9]/80"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute -top-4 -right-4 animate-teddy-bob">
              <AnimatedFlowerSVG className="w-11 h-11" color="#FF69A6" />
            </div>
            <div
              className="pointer-events-none absolute -bottom-4 -left-4 animate-teddy-bob"
              style={{ animationDelay: '0.7s' }}
            >
              <AnimatedFlowerSVG className="w-11 h-11" color="#FFC0D9" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#FFE4EF]">
                <div className="flex items-center gap-2 text-[#E75480]">
                  <Heart className="w-4 h-4 fill-[#FF69A6] text-[#FF69A6] animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#8A3A57]">
                    Written From My Heart
                  </span>
                </div>
                {!isTypingDone && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount(totalWords)}
                    className="text-xs font-semibold text-[#E75480] hover:text-[#5C1D35] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Reveal full letter
                  </button>
                )}
              </div>

              {/* Word-by-Word Typed Letter */}
              <div className="space-y-4 text-left leading-relaxed">
                {WISH_PARAGRAPHS.map((paragraph) => {
                  const paragraphTokens = tokens.filter(
                    (t) => t.paragraphId === paragraph.id
                  );
                  const visibleTokens = paragraphTokens.filter(
                    (t) => t.globalIndex < visibleCount
                  );

                  if (visibleTokens.length === 0) return null;

                  const isCurrentlyTypingThisParagraph =
                    !isTypingDone &&
                    visibleTokens.length > 0 &&
                    visibleCount <=
                      paragraphTokens[paragraphTokens.length - 1].globalIndex + 1 &&
                    visibleCount > paragraphTokens[0].globalIndex;

                  if (paragraph.style === 'opening') {
                    return (
                      <h2
                        key={paragraph.id}
                        className="font-cursive text-3xl sm:text-4xl font-bold text-[#E75480] leading-snug"
                      >
                        {visibleTokens.map((t) => (
                          <span
                            key={t.globalIndex}
                            className="inline-block mr-[0.28em] animate-word-reveal"
                          >
                            {t.word}
                          </span>
                        ))}
                        {isCurrentlyTypingThisParagraph && (
                          <span className="inline-block w-0.5 h-7 bg-[#FF69A6] align-middle animate-pulse ml-0.5" />
                        )}
                      </h2>
                    );
                  }

                  if (paragraph.style === 'emphasis') {
                    return (
                      <p
                        key={paragraph.id}
                        className="font-cursive text-2xl sm:text-3xl font-bold text-[#E75480] pt-1"
                      >
                        {visibleTokens.map((t) => (
                          <span
                            key={t.globalIndex}
                            className="inline-block mr-[0.28em] animate-word-reveal"
                          >
                            {t.word}
                          </span>
                        ))}
                        {isCurrentlyTypingThisParagraph && (
                          <span className="inline-block w-0.5 h-6 bg-[#FF69A6] align-middle animate-pulse ml-0.5" />
                        )}
                      </p>
                    );
                  }

                  if (paragraph.style === 'finale') {
                    return (
                      <p
                        key={paragraph.id}
                        className="font-cursive text-2xl sm:text-4xl font-bold text-[#FF69A6] animate-final-glow pt-1 tracking-wide"
                      >
                        {visibleTokens.map((t) => (
                          <span
                            key={t.globalIndex}
                            className="inline-block mr-[0.26em] animate-word-reveal"
                          >
                            {t.word}
                          </span>
                        ))}
                        {isCurrentlyTypingThisParagraph && (
                          <span className="inline-block w-0.5 h-7 bg-[#FF69A6] align-middle animate-pulse ml-0.5" />
                        )}
                      </p>
                    );
                  }

                  return (
                    <p
                      key={paragraph.id}
                      className="text-sm sm:text-[15.5px] text-[#5C1D35] leading-[1.75]"
                    >
                      {visibleTokens.map((t) => (
                        <span
                          key={t.globalIndex}
                          className="inline-block mr-[0.28em] animate-word-reveal"
                        >
                          {t.word}
                        </span>
                      ))}
                      {isCurrentlyTypingThisParagraph && (
                        <span className="inline-block w-0.5 h-4 bg-[#FF69A6] align-middle animate-pulse ml-0.5" />
                      )}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Romantic Keepsake Pair: Teddy Hugging Heart & Pink Roses Bouquet */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="rounded-[28px] bg-white/85 backdrop-blur-sm border border-[#FFC0D9] shadow-[0_14px_36px_rgba(231,84,128,0.14)] p-5 flex items-center gap-5">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 border border-[#FFD6E7] bg-[#FFE4EF]">
              {!imgErrors.teddy ? (
                <img
                  src="/src/assets/images/teddy_heart_keepsake_1797446142617.jpg"
                  alt="Cute watercolor teddy bear hugging a pastel pink heart"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((p) => ({ ...p, teddy: true }))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <CuteTeddySVG className="w-24 h-24" />
                </div>
              )}
            </div>
            <div>
              <h3 className="font-cursive text-2xl sm:text-3xl font-bold text-[#E75480]">
                Warmest Hugs
              </h3>
              <p className="mt-1 text-sm text-[#7A2E4B] leading-relaxed">
                Sending you a million cozy hugs and endless love on your special day, Shahmir.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] bg-white/85 backdrop-blur-sm border border-[#FFC0D9] shadow-[0_14px_36px_rgba(231,84,128,0.14)] p-5 flex items-center gap-5">
            <div className="w-32 h-28 sm:w-36 sm:h-32 rounded-2xl overflow-hidden shrink-0 border border-[#FFD6E7] bg-[#FFE4EF]">
              {!imgErrors.roses ? (
                <img
                  src="/src/assets/images/pink_roses_bouquet_1797446141833.jpg"
                  alt="Bouquet of pastel pink garden roses tied with a silk pink ribbon"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((p) => ({ ...p, roses: true }))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <AnimatedFlowerSVG className="w-20 h-20" color="#FF69A6" />
                </div>
              )}
            </div>
            <div>
              <h3 className="font-cursive text-2xl sm:text-3xl font-bold text-[#E75480]">
                Pink Roses For You
              </h3>
              <p className="mt-1 text-sm text-[#7A2E4B] leading-relaxed">
                May your life always bloom with joy, beauty, and sweet unforgettable memories.
              </p>
            </div>
          </div>
        </div>

        {/* Shahmir's Polaroid Photo Gallery + Lightbox */}
        <ShahmirPolaroidGallery />

        {/* Interactive Extras: Jar of Hearts & Birthday Love Coupons */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          <LoveNoteJar />
          <BirthdayCoupons />
        </div>

        {/* Replay Surprise & Love Shower Buttons + Footer */}
        <div className="flex flex-col items-center text-center pt-2 pb-6">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={triggerLoveShower}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FF69A6] to-[#E75480] text-white font-semibold text-base shadow-[0_12px_28px_rgba(231,84,128,0.35)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Send Love Shower 💗</span>
            </button>

            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[#E75480] border-2 border-[#FF69A6] font-semibold text-base shadow-[0_10px_24px_rgba(231,84,128,0.2)] hover:bg-[#FF69A6] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay Birthday Surprise</span>
              <Sparkles className="w-4 h-4" />
            </button>
          </div>

          <footer className="mt-8 text-sm font-medium text-[#8A3A57]">
            Made with Love 💗
          </footer>
        </div>
      </div>
    </section>
  );
};
