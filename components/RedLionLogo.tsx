import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export const RedLionLogoIcon: React.FC<LogoProps> = ({ className = '', size = 120 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`group cursor-pointer select-none transition-transform duration-300 hover:scale-105 ${className}`}
    >
      <defs>
        {/* Silver Metallic Gradient for Triangle */}
        <linearGradient id="silver-metal" x1="40" y1="40" x2="160" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#D1D5DB" />
          <stop offset="70%" stopColor="#6B7280" />
          <stop offset="100%" stopColor="#374151" />
        </linearGradient>

        {/* Vibrant Crimson Red Gradient for Lion Head */}
        <linearGradient id="vibrant-red" x1="50" y1="50" x2="150" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="50%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>

        {/* Outer Glow for Circuits on Hover */}
        <filter id="red-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* 1. Styled Silver Metallic Triangle (Downward Pointing) */}
      <polygon
        points="30,45 170,45 100,165"
        stroke="url(#silver-metal)"
        strokeWidth="10"
        strokeLinejoin="round"
        fill="none"
        className="transition-all duration-500 group-hover:stroke-white"
      />
      {/* Inner Accent Line for Triangle */}
      <polygon
        points="42,52 158,52 100,152"
        stroke="url(#silver-metal)"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="none"
        opacity="0.5"
      />

      {/* 2. Lion Head Face - Solid High-Tech Crimson Red Silhouette (Left Facing) */}
      {/* Hand-crafted geometric, aggressive tech-lion face */}
      <path
        d="M 100 55 
           L 95 65 
           L 78 72 
           L 75 80 
           L 62 82 
           L 58 92 
           L 65 96 
           L 54 105 
           L 60 114 
           L 70 110 
           L 68 118 
           L 74 124 
           L 84 120 
           L 88 128 
           L 95 125 
           L 92 136 
           L 98 132 
           L 100 120 
           L 106 128 
           L 112 120 
           L 110 90 
           L 105 78 
           Z"
        fill="url(#vibrant-red)"
        className="transition-all duration-300 group-hover:brightness-110"
      />

      {/* Lion Eye Detail (Glowing Cutout) */}
      <polygon points="72,85 78,87 75,91" fill="#FFFFFF" className="animate-pulse" />

      {/* 3. High-Tech Electronic Circuit Mane (Right Side) */}
      {/* Flowing circuit traces that connect to the triangle and nodes */}
      <g stroke="url(#vibrant-red)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="transition-all duration-300 group-hover:filter[url(#red-glow)]">
        {/* Track 1: Top Mane Circuit */}
        <path d="M 100 60 L 120 60 L 135 45 L 150 45" />
        <circle cx="150" cy="45" r="4.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Track 2: Upper Mid Mane Circuit */}
        <path d="M 106 72 L 128 72 L 140 84 L 155 84" />
        <circle cx="155" cy="84" r="4.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Track 3: Middle Mane Circuit */}
        <path d="M 108 85 L 132 85 L 148 101 L 160 101" />
        <circle cx="160" cy="101" r="4.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Track 4: Lower Mid Mane Circuit */}
        <path d="M 110 98 L 126 98 L 138 110 L 152 110" />
        <circle cx="152" cy="110" r="4.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Track 5: Lower Mane Circuit */}
        <path d="M 106 112 L 122 112 L 132 122 L 142 122" />
        <circle cx="142" cy="122" r="4.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Track 6: Bottom Neck Circuit */}
        <path d="M 98 126 L 112 126 L 122 136 L 130 136" />
        <circle cx="130" cy="136" r="4.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
      </g>

      {/* Decorative Nodes on Face */}
      <circle cx="92" cy="80" r="2.5" fill="#FFFFFF" opacity="0.8" />
      <circle cx="96" cy="98" r="2.5" fill="#FFFFFF" opacity="0.8" />
      <circle cx="86" cy="108" r="2.5" fill="#FFFFFF" opacity="0.8" />
    </svg>
  );
};

export const RedLionLogoFull: React.FC<LogoProps & { variant?: 'horizontal' | 'vertical' }> = ({
  className = '',
  size = 64,
  variant = 'horizontal'
}) => {
  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center text-center gap-4 ${className}`}>
        <RedLionLogoIcon size={size * 1.8} />
        <div className="flex flex-col items-center">
          <div className="flex items-center font-black tracking-tighter leading-none text-2xl sm:text-3xl">
            <span className="text-red-600">RED</span>
            <span className="text-gray-300 ml-1.5">LION</span>
          </div>
          <span className="text-xs font-bold tracking-[0.25em] text-gray-400 mt-1 uppercase">
            TECH SOLUTIONS, LLC
          </span>
          <span className="text-[8px] font-medium tracking-[0.15em] text-gray-500 mt-2 uppercase border-t border-white/5 pt-1.5 max-w-[220px]">
            Maximum Efficiency. Intelligent Operations.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <RedLionLogoIcon size={size} />
      <div className="flex flex-col leading-none">
        <div className="flex items-center font-black tracking-tighter text-xl sm:text-2xl">
          <span className="text-red-600">RED</span>
          <span className="text-gray-200 ml-1">LION</span>
        </div>
        <span className="text-[9px] font-bold tracking-[0.3em] text-gray-400 mt-0.5 uppercase">
          TECH SOLUTIONS, LLC
        </span>
        <span className="text-[7px] font-medium tracking-[0.1em] text-gray-500 mt-1 uppercase hidden sm:inline-block">
          Maximum Efficiency. Intelligent Operations.
        </span>
      </div>
    </div>
  );
};
