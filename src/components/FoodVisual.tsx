import React, { useState } from 'react';
import { Flame } from 'lucide-react';
import { Language, MenuItem } from '../types/menu';

interface FoodVisualProps {
  item: MenuItem;
  lang: Language;
}

export const FoodVisual: React.FC<FoodVisualProps> = ({ item, lang }) => {
  const [imgError, setImgError] = useState(false);

  if (item.visualType === 'drink-citron') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B2214] via-[#171717] to-[#0F0F0F]">
        <svg viewBox="0 0 240 180" className="h-40 w-52" aria-hidden="true">
          <defs>
            <linearGradient id="citronGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE066" />
              <stop offset="100%" stopColor="#D4A017" />
            </linearGradient>
          </defs>
          <circle cx="120" cy="95" r="58" fill="rgba(245, 176, 20, 0.09)" />
          <path
            d="M84 44H156L146 148C145.3 153.5 140.6 157.5 135 157.5H105C99.4 157.5 94.7 153.5 94 148L84 44Z"
            fill="#1F1F1F"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2.5"
          />
          <path
            d="M89 66H151L143.5 144C143 148.4 139.2 151.8 134.8 151.8H105.2C100.8 151.8 97 148.4 96.5 144L89 66Z"
            fill="url(#citronGrad)"
            opacity="0.88"
          />
          <rect x="102" y="76" width="16" height="16" rx="3" fill="rgba(255,255,255,0.35)" transform="rotate(-12 110 84)" />
          <rect x="122" y="88" width="15" height="15" rx="3" fill="rgba(255,255,255,0.3)" transform="rotate(14 129 95)" />
          <path d="M132 58C136 42 148 34 154 34C152 46 144 56 132 58Z" fill="#4ADE80" opacity="0.85" />
          <path d="M114 26L121 136" stroke="#FFD15C" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        <span className="font-latin absolute bottom-3 left-3 text-[11px] font-semibold tracking-wider text-[#FFD15C]/80">
          CITRONNADE MENTHE
        </span>
      </div>
    );
  }

  if (item.visualType === 'drink-soda') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#231912] via-[#171717] to-[#0F0F0F]">
        <svg viewBox="0 0 240 180" className="h-40 w-52" aria-hidden="true">
          <circle cx="120" cy="95" r="56" fill="rgba(245, 176, 20, 0.08)" />
          <rect
            x="92"
            y="36"
            width="56"
            height="114"
            rx="10"
            fill="#1D1D1D"
            stroke="rgba(245, 176, 20, 0.55)"
            strokeWidth="2.5"
          />
          <rect x="96" y="42" width="48" height="6" rx="3" fill="#D4D4D8" opacity="0.5" />
          <rect x="93" y="68" width="54" height="44" fill="#F5B014" opacity="0.92" />
          <text
            x="120"
            y="95"
            textAnchor="middle"
            fill="#0F0F0F"
            fontSize="13"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            33cl
          </text>
          <circle cx="76" cy="60" r="3" fill="#FFD15C" opacity="0.55" />
          <circle cx="166" cy="72" r="4" fill="#FFD15C" opacity="0.45" />
          <circle cx="160" cy="48" r="2.5" fill="#FFD15C" opacity="0.65" />
        </svg>
        <span className="font-latin absolute bottom-3 left-3 text-[11px] font-semibold tracking-wider text-[#FFD15C]/80">
          FRESH 33CL
        </span>
      </div>
    );
  }

  if (item.image && !imgError) {
    return (
      <img
        src={item.image}
        alt={item.name[lang]}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    );
  }

  // Zero-Broken-Image fallback container
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#231D14] to-[#141414] p-4 text-center">
      <Flame className="h-8 w-8 text-[#F5B014]" aria-hidden="true" />
      <span className="text-sm font-bold text-[#FFD15C]">{item.name[lang]}</span>
    </div>
  );
};
