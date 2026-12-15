import React from 'react';
import { BiText, LangMode } from '../types/curriculum';

interface BiRenderProps {
  text: BiText;
  lang: LangMode;
  className?: string;
  idClassName?: string;
  inline?: boolean;
}

export const Bi: React.FC<BiRenderProps> = ({
  text,
  lang,
  className = '',
  idClassName = 'text-[0.92em] opacity-80 italic mt-0.5',
  inline = false,
}) => {
  if (lang === 'en') {
    return <span className={className}>{text.en}</span>;
  }
  if (lang === 'id') {
    return <span className={className}>{text.id}</span>;
  }
  if (inline) {
    return (
      <span className={className}>
        <span>{text.en}</span>
        <span className="mx-1.5 opacity-45">•</span>
        <span className="opacity-85 italic">{text.id}</span>
      </span>
    );
  }
  return (
    <span className={`block ${className}`}>
      <span className="block">{text.en}</span>
      <span className={`block ${idClassName}`}>{text.id}</span>
    </span>
  );
};

export const WashiTape: React.FC<{
  className?: string;
  color?: 'cream' | 'orange' | 'blue' | 'green' | 'yellow';
}> = ({ className = '', color = 'cream' }) => {
  const colorMap = {
    cream: 'bg-[#F3E6C3]/90 border-[#B89D64]/35',
    orange: 'bg-[#F49A52]/80 border-[#C85A18]/35',
    blue: 'bg-[#8FC2DB]/85 border-[#2A628F]/35',
    green: 'bg-[#8AC26B]/85 border-[#2C6B29]/35',
    yellow: 'bg-[#FCE068]/88 border-[#BA8B10]/35',
  };
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-6 w-24 shadow-sm border-x-2 border-dashed ${colorMap[color]} ${className}`}
      style={{
        clipPath: 'polygon(3% 0%, 97% 2%, 100% 50%, 97% 98%, 2% 96%, 0% 48%)',
      }}
    />
  );
};

export const HandDrawnSun: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    <g className="animate-spin-slow origin-center">
      {Array.from({ length: 12 }).map((_, i) => (
        <path
          key={i}
          d="M60 6 L66 26 L54 26 Z"
          fill={i % 2 === 0 ? '#F7CB3D' : '#EE7B24'}
          stroke="#1F2933"
          strokeWidth="2.5"
          strokeLinejoin="round"
          transform={`rotate(${i * 30} 60 60)`}
        />
      ))}
    </g>
    <circle cx="60" cy="60" r="26" fill="#FCE068" stroke="#1F2933" strokeWidth="3" />
    <circle cx="60" cy="60" r="20" fill="#F7CB3D" opacity="0.7" />
    {/* Cute friendly upper-primary sun face */}
    <circle cx="52" cy="56" r="2.7" fill="#1F2933" />
    <circle cx="68" cy="56" r="2.7" fill="#1F2933" />
    <circle cx="46" cy="62" r="3.2" fill="#EE7B24" opacity="0.45" />
    <circle cx="74" cy="62" r="3.2" fill="#EE7B24" opacity="0.45" />
    <path d="M53 65 Q60 72 67 65" fill="none" stroke="#1F2933" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const MountainHorizonBackdrop: React.FC = () => (
  <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none" aria-hidden="true">
    <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="w-full h-36 sm:h-48">
      {/* Warm Terracotta-Orange Paper Mountains */}
      <path
        d="M0,180 L110,92 L220,140 L370,58 L510,128 L660,72 L810,136 L980,48 L1130,120 L1290,64 L1440,125 L1440,240 L0,240 Z"
        fill="#EA7A26"
        opacity="0.92"
      />
      <path
        d="M0,195 L160,120 L310,165 L470,96 L640,158 L820,105 L1020,162 L1200,98 L1440,156 L1440,240 L0,240 Z"
        fill="#D65D1F"
        opacity="0.5"
      />
      {/* Lush Rolling Meadow Green Hills */}
      <path
        d="M0,178 Q180,124 380,166 T800,156 T1200,168 T1440,148 L1440,240 L0,240 Z"
        fill="#57963A"
      />
      <path
        d="M0,205 Q240,162 520,198 T1060,185 T1440,202 L1440,240 L0,240 Z"
        fill="#347032"
      />
    </svg>
  </div>
);

export const SwirlingWaveCorner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 180 220" className={className} aria-hidden="true">
    <path
      d="M0,0 C75,15 110,55 92,102 C78,136 125,155 152,130 C175,108 148,74 126,88 C110,98 118,120 132,116 C142,113 138,100 130,104 C126,106 128,110 131,109 C110,130 105,175 145,220 L0,220 Z"
      fill="#224E7A"
    />
    <path
      d="M0,28 C58,42 84,74 68,112 C56,142 96,166 124,148 C144,134 134,104 114,112 C100,118 106,134 118,130 C92,154 78,185 104,220 L0,220 Z"
      fill="#3871A6"
      opacity="0.72"
    />
    <path
      d="M12,56 Q62,74 52,114 T96,170"
      fill="none"
      stroke="#A8D4EA"
      strokeWidth="3.5"
      strokeDasharray="8 6"
      strokeLinecap="round"
    />
  </svg>
);

export const TornDivider: React.FC<{ topColor?: string; bottomColor?: string }> = ({
  topColor = 'transparent',
  bottomColor = '#FAF5E8',
}) => (
  <div className="w-full overflow-hidden leading-none -mt-1" style={{ background: topColor }} aria-hidden="true">
    <svg viewBox="0 0 1440 44" preserveAspectRatio="none" className="w-full h-7 sm:h-9 block">
      <path
        d="M0,24 L45,14 L95,28 L155,10 L215,24 L275,12 L345,27 L410,9 L485,25 L550,13 L620,28 L690,11 L760,26 L835,10 L905,27 L980,14 L1050,28 L1125,11 L1195,25 L1270,12 L1340,26 L1400,14 L1440,22 L1440,44 L0,44 Z"
        fill={bottomColor}
      />
    </svg>
  </div>
);
