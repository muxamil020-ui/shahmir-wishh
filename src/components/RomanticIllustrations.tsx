import React from 'react';

interface TeddyProps {
  className?: string;
  variant?: 'cream' | 'caramel';
  heartColor?: string;
}

export const CuteTeddySVG: React.FC<TeddyProps> = ({
  className = 'w-28 h-28',
  variant = 'cream',
  heartColor = '#FF69A6',
}) => {
  const furMain = variant === 'cream' ? '#F7E1D3' : '#E8C5B0';
  const furDark = variant === 'cream' ? '#E4C2AE' : '#D2A68D';
  const innerEar = '#FFC0D9';
  const snoutFill = '#FFF6F0';

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left & Right Ears */}
      <circle cx="48" cy="48" r="22" fill={furMain} stroke="#D496A7" strokeWidth="2" />
      <circle cx="48" cy="48" r="12" fill={innerEar} />
      <circle cx="132" cy="48" r="22" fill={furMain} stroke="#D496A7" strokeWidth="2" />
      <circle cx="132" cy="48" r="12" fill={innerEar} />

      {/* Body */}
      <ellipse cx="90" cy="130" rx="44" ry="38" fill={furMain} stroke="#D496A7" strokeWidth="2" />

      {/* Feet */}
      <ellipse cx="56" cy="156" rx="16" ry="12" fill={furDark} stroke="#D496A7" strokeWidth="1.5" />
      <ellipse cx="56" cy="156" rx="9" ry="6" fill={innerEar} />
      <ellipse cx="124" cy="156" rx="16" ry="12" fill={furDark} stroke="#D496A7" strokeWidth="1.5" />
      <ellipse cx="124" cy="156" rx="9" ry="6" fill={innerEar} />

      {/* Head */}
      <circle cx="90" cy="72" r="42" fill={furMain} stroke="#D496A7" strokeWidth="2" />

      {/* Rosy Cheeks */}
      <ellipse cx="64" cy="78" rx="8" ry="5" fill="#FF69A6" fillOpacity="0.35" />
      <ellipse cx="116" cy="78" rx="8" ry="5" fill="#FF69A6" fillOpacity="0.35" />

      {/* Eyes */}
      <circle cx="72" cy="66" r="4.5" fill="#4A1D2E" />
      <circle cx="73.5" cy="64.5" r="1.5" fill="#FFFFFF" />
      <circle cx="108" cy="66" r="4.5" fill="#4A1D2E" />
      <circle cx="109.5" cy="64.5" r="1.5" fill="#FFFFFF" />

      {/* Snout & Smile */}
      <ellipse cx="90" cy="82" rx="16" ry="13" fill={snoutFill} />
      <ellipse cx="90" cy="77" rx="6" ry="4.2" fill="#6D2C43" />
      <path
        d="M84 85C86.5 89 93.5 89 96 85"
        stroke="#6D2C43"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Little Pink Bow on Ear */}
      <path d="M120 30L132 36L124 44L120 30Z" fill="#FF69A6" />
      <path d="M142 30L130 36L138 44L142 30Z" fill="#FF69A6" />
      <circle cx="131" cy="37" r="3.5" fill="#E75480" />

      {/* Big Heart Held in Paws */}
      <path
        d="M90 148C90 148 56 127 56 105C56 93 66 86 76 86C83 86 88 90 90 95C92 90 97 86 104 86C114 86 124 93 124 105C124 127 90 148 90 148Z"
        fill={heartColor}
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
      {/* Heart Gloss */}
      <path
        d="M68 99C70 94 75 92 79 93"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* Paws Holding Heart */}
      <ellipse cx="56" cy="120" rx="12" ry="10" transform="rotate(-18 56 120)" fill={furDark} stroke="#D496A7" strokeWidth="1.5" />
      <ellipse cx="124" cy="120" rx="12" ry="10" transform="rotate(18 124 120)" fill={furDark} stroke="#D496A7" strokeWidth="1.5" />
    </svg>
  );
};

export const AnimatedFlowerSVG: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-12 h-12',
  color = '#FF69A6',
}) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <g transform="translate(40,40)">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-18"
          rx="10"
          ry="16"
          transform={`rotate(${angle})`}
          fill={color}
          fillOpacity="0.82"
          stroke="#FFFFFF"
          strokeWidth="1.2"
        />
      ))}
      <circle cx="0" cy="0" r="9" fill="#FFE4EF" stroke="#E75480" strokeWidth="1.5" />
      <circle cx="0" cy="0" r="4.5" fill="#FF69A6" />
    </g>
  </svg>
);

export const ButterflySVG: React.FC<{ className?: string; primary?: string; accent?: string }> = ({
  className = 'w-11 h-11',
  primary = '#FF69A6',
  accent = '#FFD6E7',
}) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <g className="animate-wing-flutter">
      {/* Left Wings */}
      <path
        d="M39 40C28 20 8 18 10 34C11 45 25 46 39 42Z"
        fill={primary}
        fillOpacity="0.88"
        stroke="#FFFFFF"
        strokeWidth="1.3"
      />
      <path
        d="M39 43C25 47 14 57 20 65C26 71 36 60 39 45Z"
        fill={accent}
        stroke={primary}
        strokeWidth="1.3"
      />
      {/* Right Wings */}
      <path
        d="M41 40C52 20 72 18 70 34C69 45 55 46 41 42Z"
        fill={primary}
        fillOpacity="0.88"
        stroke="#FFFFFF"
        strokeWidth="1.3"
      />
      <path
        d="M41 43C55 47 66 57 60 65C54 71 44 60 41 45Z"
        fill={accent}
        stroke={primary}
        strokeWidth="1.3"
      />
    </g>
    {/* Body & Antennae */}
    <rect x="38.5" y="30" width="3" height="24" rx="1.5" fill="#7C2D49" />
    <path d="M39.5 30C37 23 33 21 31 22" stroke="#7C2D49" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M40.5 30C43 23 47 21 49 22" stroke="#7C2D49" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const SparkleStarSVG: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-5 h-5',
  color = '#FFFFFF',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
      fill={color}
    />
  </svg>
);

export const CandleWithFlameSVG: React.FC<{
  className?: string;
  lit?: boolean;
  delay?: string;
  onClick?: () => void;
}> = ({ className = 'w-6 h-16', lit = true, delay = '0s', onClick }) => (
  <button
    type="button"
    onClick={onClick}
    title={lit ? 'Click to make a wish' : 'Click to relight candle'}
    className={`relative inline-flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 rounded-full ${className}`}
  >
    {/* Animated Flame */}
    <div
      className={`transition-all duration-300 ${
        lit ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'
      }`}
    >
      <svg
        viewBox="0 0 28 36"
        className="w-5 h-7 animate-candle-flicker drop-shadow-[0_0_8px_rgba(255,190,80,0.95)]"
        style={{ animationDelay: delay }}
      >
        {/* Outer golden glow */}
        <path
          d="M14 2C14 2 24 14 24 22C24 28.5 19.5 33 14 33C8.5 33 4 28.5 4 22C4 14 14 2 14 2Z"
          fill="#FFAD42"
          fillOpacity="0.88"
        />
        {/* Inner bright flame */}
        <path
          d="M14 9C14 9 20 17 20 22.5C20 26.5 17.3 29.5 14 29.5C10.7 29.5 8 26.5 8 22.5C8 17 14 9 14 9Z"
          fill="#FFF3B0"
        />
        {/* Pink-white core */}
        <ellipse cx="14" cy="24.5" rx="2.5" ry="3.5" fill="#FFFFFF" />
      </svg>
    </div>

    {/* Wick */}
    <div className="w-[2px] h-1.5 bg-[#5C1D35] -mt-1 rounded-full" />

    {/* Striped Rose-Pink Candle Stick */}
    <div className="w-2.5 h-8 rounded-sm bg-gradient-to-b from-white via-[#FFD6E7] to-[#FF69A6] border border-[#D496A7]/70 shadow-sm overflow-hidden relative">
      <div className="absolute inset-0 opacity-40 bg-[repeating-linear-gradient(135deg,#FF69A6,#FF69A6_3px,transparent_3px,transparent_7px)]" />
    </div>
  </button>
);
