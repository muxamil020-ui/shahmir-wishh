import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { StageOpeningCalendar } from './components/StageOpeningCalendar';
import { StageBirthdayPopup } from './components/StageBirthdayPopup';
import { StageBalloons } from './components/StageBalloons';
import { StageFinalWish } from './components/StageFinalWish';
import { musicEngine } from './utils/romanticMusic';

type SurpriseStage = 'calendar' | 'popup' | 'balloons' | 'final';

export default function App() {
  const [stage, setStage] = useState<SurpriseStage>('calendar');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [audioStarted, setAudioStarted] = useState<boolean>(false);
  const [journeyKey, setJourneyKey] = useState<number>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stage, journeyKey]);

  useEffect(() => {
    return () => {
      musicEngine.dispose();
    };
  }, []);

  const startMusicIfNeeded = () => {
    if (!audioStarted && !isMuted) {
      const started = musicEngine.start();
      if (started) {
        setAudioStarted(true);
      }
    }
  };

  const handleToggleSound = () => {
    if (!audioStarted) {
      musicEngine.setMuted(false);
      musicEngine.start();
      setAudioStarted(true);
      setIsMuted(false);
      return;
    }

    const nextMuted = !isMuted;
    musicEngine.setMuted(nextMuted);
    setIsMuted(nextMuted);
  };

  const handleReplay = () => {
    musicEngine.playSparkleChime();
    setJourneyKey((k) => k + 1);
    setStage('calendar');
  };

  const soundLabel = !audioStarted
    ? 'Play Music'
    : isMuted
      ? 'Unmute'
      : 'Music On';

  return (
    <main
      onPointerDown={startMusicIfNeeded}
      className="relative min-h-screen w-full bg-[#FFE4EF] text-[#5C1D35] selection:bg-[#FF69A6] selection:text-white overflow-x-hidden"
    >
      {/* Floating Music Mute / Unmute Control (Single-line, >= 44px touch target) */}
      <div className="fixed top-4 right-4 z-50">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleToggleSound();
          }}
          aria-label={isMuted || !audioStarted ? 'Unmute romantic music' : 'Mute romantic music'}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-white/90 backdrop-blur-md border border-[#FFC0D9] text-[#E75480] font-semibold text-xs sm:text-sm shadow-[0_8px_24px_rgba(231,84,128,0.18)] hover:bg-white hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap"
        >
          {isMuted || !audioStarted ? (
            <VolumeX className="w-4 h-4 shrink-0" />
          ) : (
            <Volume2 className="w-4 h-4 shrink-0 animate-pulse" />
          )}
          <span>{soundLabel}</span>
        </button>
      </div>

      {/* Continuous Romantic Ambient Layer */}
      <AmbientBackdrop
        showPetalsAndButterflies={stage === 'final'}
        intenseSparkles={stage === 'balloons' || stage === 'final'}
      />

      {/* Interactive 4-Stage Birthday Journey */}
      <div key={journeyKey} className="relative z-10">
        {stage === 'calendar' && (
          <StageOpeningCalendar
            onFirstInteract={startMusicIfNeeded}
            onComplete={() => setStage('popup')}
          />
        )}

        {stage === 'popup' && (
          <StageBirthdayPopup onComplete={() => setStage('balloons')} />
        )}

        {stage === 'balloons' && (
          <StageBalloons onComplete={() => setStage('final')} />
        )}

        {stage === 'final' && <StageFinalWish onReplay={handleReplay} />}
      </div>
    </main>
  );
}
