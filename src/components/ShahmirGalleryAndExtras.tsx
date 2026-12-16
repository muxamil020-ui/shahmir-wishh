import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react';
import { musicEngine } from '../utils/romanticMusic';

export interface ShahmirPhoto {
  id: number;
  src: string;
  caption: string;
  dateNote: string;
  tilt: string;
}

const SHAHMIR_PHOTOS: ShahmirPhoto[] = [
  {
    id: 1,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.47.42_PM__2__975c4f98.jpeg',
    caption: 'That smile that steals my heart every time',
    dateNote: 'Pure sunshine',
    tilt: '-rotate-2',
  },
  {
    id: 2,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.47.42_PM__1__39ac1cd8.jpeg',
    caption: 'Golden hour & effortless charm',
    dateNote: 'Golden moment',
    tilt: 'rotate-2',
  },
  {
    id: 3,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.47.41_PM_c8ab3397.jpeg',
    caption: 'Sharp in black on late-night drives',
    dateNote: 'Midnight vibes',
    tilt: '-rotate-1',
  },
  {
    id: 4,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.47.42_PM_822b58d5.jpeg',
    caption: 'Looking cooler than anyone else in the world',
    dateNote: 'Main character',
    tilt: 'rotate-2',
  },
  {
    id: 5,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.47.43_PM_e0d1115a.jpeg',
    caption: 'My favorite mirror snap of you',
    dateNote: 'Always handsome',
    tilt: '-rotate-2',
  },
  {
    id: 6,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.48.53_PM_a659ae55.jpeg',
    caption: 'Just being effortlessly you — my favorite person',
    dateNote: 'Forever my favorite',
    tilt: 'rotate-1',
  },
];

const LOVE_REASONS = [
  'Your smile has the magic to brighten my hardest days in a heartbeat.',
  'The warmth and kindness you carry in your heart for everyone around you.',
  'How effortlessly handsome you look in every single moment—candid or posed.',
  'The comfort of knowing I always have my favorite person in my corner.',
  'Your laugh, your voice, and every little conversation we share.',
  'The way you make ordinary days feel like unforgettable memories.',
  'How hard you work for your dreams and how proud I am of the man you are.',
  'The gentle way you care, listen, and make me feel truly special.',
  'Every memory we have created—and all the adventures still waiting for us.',
  'Simply because you are YOU, Shahmir—one of a kind and deeply loved.',
];

const LOVE_COUPONS = [
  {
    id: 'hugs',
    title: 'Unlimited Warm Hugs',
    detail: 'Redeemable anytime, anywhere — zero expiration date.',
  },
  {
    id: 'drive',
    title: 'Late-Night Drive & Music',
    detail: 'Your favorite playlist, open roads, and endless talks.',
  },
  {
    id: 'treat',
    title: 'Birthday Dinner & Dessert',
    detail: 'Whatever you are craving most, on me with love.',
  },
  {
    id: 'forever',
    title: 'A Million Extra Smiles',
    detail: 'My promise to celebrate and cherish you every single day.',
  },
];

export const ShahmirPolaroidGallery: React.FC = () => {
  const [likedIds, setLikedIds] = useState<Record<number, number>>({});
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % SHAHMIR_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + SHAHMIR_PHOTOS.length) % SHAHMIR_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex]);

  const handleHeartPhoto = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    musicEngine.playBalloonPop();
    setLikedIds((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const activePhoto = activeIndex !== null ? SHAHMIR_PHOTOS[activeIndex] : null;

  return (
    <div className="mb-14">
      <div className="text-center mb-8">
        <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#8A3A57]">
          A Gallery Of My Favorite Person
        </span>
        <h2 className="mt-1 font-cursive text-4xl sm:text-5xl font-bold text-[#E75480] text-balance">
          Moments &amp; Memories of Shahmir 💗
        </h2>
        <p className="mt-2 text-sm text-[#7A2E4B]">
          Tap any photo to view it up close, or tap the heart to send some love
        </p>
      </div>

      {/* Polaroid Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
        {SHAHMIR_PHOTOS.map((photo, index) => {
          const hearts = likedIds[photo.id] || 0;
          return (
            <div
              key={photo.id}
              onClick={() => setActiveIndex(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(index);
                }
              }}
              className={`group relative bg-white rounded-2xl p-3.5 pb-5 border border-[#FFC0D9] shadow-[0_16px_38px_rgba(231,84,128,0.16)] hover:shadow-[0_22px_48px_rgba(231,84,128,0.28)] transition-all duration-300 cursor-pointer ${photo.tilt} hover:rotate-0 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF69A6]/50`}
            >
              {/* Decorative Rose-Pink Washi Tape at top */}
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-sm bg-[#FFC0D9]/75 border border-white/70 shadow-sm pointer-events-none"
                aria-hidden="true"
              />

              {/* Photo Frame */}
              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#FFE4EF]">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                {/* Subtle bottom gradient for heart button */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent opacity-80 pointer-events-none" />

                <button
                  type="button"
                  onClick={(e) => handleHeartPhoto(e, photo.id)}
                  aria-label={`Send heart to photo ${photo.id}`}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[#E75480] text-xs font-bold shadow-md hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      hearts > 0 ? 'fill-[#FF69A6] text-[#FF69A6]' : 'text-[#E75480]'
                    }`}
                  />
                  {hearts > 0 && <span className="tabular-nums">{hearts}</span>}
                </button>
              </div>

              {/* Handwritten-style Caption */}
              <div className="mt-3.5 px-1 text-center">
                <p className="font-cursive text-2xl font-bold text-[#E75480] leading-snug">
                  {photo.caption}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#8A3A57]">
                  {photo.dateNote}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Romantic Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#3B1022]/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-xl w-full bg-white rounded-[28px] p-4 sm:p-6 border-2 border-[#FFC0D9] shadow-2xl animate-stage-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo viewer"
              className="absolute -top-3.5 -right-3.5 w-10 h-10 rounded-full bg-[#FF69A6] text-white flex items-center justify-center shadow-lg hover:bg-[#E75480] cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative rounded-2xl overflow-hidden bg-[#FFE4EF] max-h-[68vh] flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                referrerPolicy="no-referrer"
                className="w-full max-h-[68vh] object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + SHAHMIR_PHOTOS.length) % SHAHMIR_PHOTOS.length
                  )
                }
                aria-label="Previous photo"
                className="w-11 h-11 rounded-full bg-[#FFE4EF] text-[#E75480] flex items-center justify-center hover:bg-[#FFC0D9] transition-colors cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="text-center">
                <p className="font-cursive text-2xl sm:text-3xl font-bold text-[#E75480]">
                  {activePhoto.caption}
                </p>
                <p className="text-xs text-[#8A3A57] mt-0.5 tabular-nums">
                  {activeIndex + 1} / {SHAHMIR_PHOTOS.length} · {activePhoto.dateNote}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % SHAHMIR_PHOTOS.length)
                }
                aria-label="Next photo"
                className="w-11 h-11 rounded-full bg-[#FFE4EF] text-[#E75480] flex items-center justify-center hover:bg-[#FFC0D9] transition-colors cursor-pointer shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const LoveNoteJar: React.FC = () => {
  const [noteIndex, setNoteIndex] = useState(0);
  const [flipKey, setFlipKey] = useState(0);

  const handleNextNote = () => {
    musicEngine.playSparkleChime();
    setNoteIndex((prev) => (prev + 1) % LOVE_REASONS.length);
    setFlipKey((k) => k + 1);
  };

  return (
    <div className="rounded-[30px] bg-white/90 backdrop-blur-sm border-2 border-[#FFC0D9] shadow-[0_18px_44px_rgba(231,84,128,0.16)] p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8A3A57]">
            Jar of Hearts
          </span>
          <span className="text-xs font-semibold text-[#E75480] tabular-nums">
            Reason {noteIndex + 1} of {LOVE_REASONS.length}
          </span>
        </div>

        <h3 className="font-cursive text-3xl sm:text-4xl font-bold text-[#E75480]">
          Why You&apos;re So Special 💌
        </h3>

        <div
          key={flipKey}
          className="mt-5 min-h-[120px] rounded-2xl bg-gradient-to-br from-[#FFF5F9] to-[#FFE4EF] border border-[#FFC0D9] p-5 flex items-center justify-center text-center animate-word-reveal"
        >
          <p className="text-base sm:text-lg font-medium text-[#5C1D35] leading-relaxed">
            &ldquo;{LOVE_REASONS[noteIndex]}&rdquo;
          </p>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={handleNextNote}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#FF69A6] to-[#E75480] text-white font-semibold text-sm sm:text-base shadow-[0_10px_24px_rgba(231,84,128,0.3)] hover:scale-105 active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
        >
          <Sparkles className="w-4 h-4" />
          <span>Draw Another Love Note 💗</span>
        </button>
      </div>
    </div>
  );
};

export const BirthdayCoupons: React.FC = () => {
  const [claimed, setClaimed] = useState<string[]>([]);

  const toggleClaim = (id: string) => {
    if (!claimed.includes(id)) {
      musicEngine.playBalloonPop();
      setClaimed((prev) => [...prev, id]);
    }
  };

  return (
    <div className="rounded-[30px] bg-white/90 backdrop-blur-sm border-2 border-[#FFC0D9] shadow-[0_18px_44px_rgba(231,84,128,0.16)] p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8A3A57]">
            Birthday Gift Vouchers
          </span>
          <span className="text-xs font-semibold text-[#E75480] tabular-nums">
            {claimed.length} / {LOVE_COUPONS.length} Claimed
          </span>
        </div>

        <h3 className="font-cursive text-3xl sm:text-4xl font-bold text-[#E75480]">
          Your Love Coupons 🎀
        </h3>
        <p className="text-xs sm:text-sm text-[#7A2E4B] mt-1">
          Tap any voucher to claim your birthday treats
        </p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {LOVE_COUPONS.map((coupon) => {
            const isClaimed = claimed.includes(coupon.id);
            return (
              <button
                key={coupon.id}
                type="button"
                onClick={() => toggleClaim(coupon.id)}
                className={`relative text-left rounded-2xl p-4 border-2 border-dashed transition-all duration-200 cursor-pointer ${
                  isClaimed
                    ? 'bg-[#FFE4EF] border-[#FF69A6] shadow-inner'
                    : 'bg-[#FFF9FB] border-[#FFC0D9] hover:border-[#FF69A6] hover:-translate-y-0.5 shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[#E75480] font-bold text-sm">
                    {isClaimed ? (
                      <Gift className="w-4 h-4 shrink-0 text-[#FF69A6]" />
                    ) : (
                      <Ticket className="w-4 h-4 shrink-0" />
                    )}
                    <span>{coupon.title}</span>
                  </div>
                </div>
                <p className="mt-1.5 text-xs text-[#7A2E4B] leading-snug">
                  {coupon.detail}
                </p>
                <p
                  className={`mt-2.5 text-[11px] font-bold uppercase tracking-wider ${
                    isClaimed ? 'text-[#FF69A6]' : 'text-[#8A3A57]'
                  }`}
                >
                  {isClaimed ? 'Claimed With Love 💗' : 'Tap to Claim →'}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
