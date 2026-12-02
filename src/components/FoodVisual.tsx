import React, { useState } from 'react';
import { Flame } from 'lucide-react';
import { Language, MenuItem } from '../types/menu';

interface FoodVisualProps {
  item: MenuItem;
  lang: Language;
}

export const FoodVisual: React.FC<FoodVisualProps> = ({ item, lang }) => {
  const [imgError, setImgError] = useState(false);
  const isAr = lang === 'ar';

  if (item.visualType === 'combo-duo') {
    return (
      /* بدل بصورة حقيقية */
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1F1A12] via-[#151515] to-[#0D0D0D] p-6">
        <div className="flex w-full max-w-[230px] flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-3">
            <span className="font-mono-nums flex h-12 w-12 items-center justify-center rounded-xl border border-[#F5B014]/45 bg-[#0F0F0F] text-base font-extrabold text-[#FFD15C]">
              1×
            </span>
            <span className="text-lg font-bold text-[#F5B014]">+</span>
            <span className="font-mono-nums flex h-12 w-12 items-center justify-center rounded-xl border border-[#F5B014]/45 bg-[#0F0F0F] text-base font-extrabold text-[#FFD15C]">
              1×
            </span>
          </div>
          <p className="text-xs font-bold tracking-wide text-white">
            {isAr ? 'كسرة لحم + ساندويتش 3 أجبان' : 'Kesra Viande + Sandwich 3 Fromages'}
          </p>
          <p className="text-[11px] text-[#E0E0E0]/75">
            {isAr ? '2 صوص فرماج منزلي · 2 مشروب بارد' : '2 Sauces Maison · 2 Boissons'}
          </p>
        </div>
      </div>
    );
  }

  if (item.visualType === 'combo-famille') {
    return (
      /* بدل بصورة حقيقية */
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#231B0E] via-[#141414] to-[#0B0B0B] p-6">
        <div className="flex w-full max-w-[240px] flex-col items-center gap-3 text-center">
          <div className="grid grid-cols-3 gap-2">
            <span className="font-mono-nums flex h-10 w-14 items-center justify-center rounded-lg border border-[#F5B014]/40 bg-[#0F0F0F] text-xs font-extrabold text-[#FFD15C]">
              3× {isAr ? 'كسرة' : 'Kesra'}
            </span>
            <span className="font-mono-nums flex h-10 w-14 items-center justify-center rounded-lg border border-[#F5B014]/40 bg-[#0F0F0F] text-xs font-extrabold text-[#FFD15C]">
              1× 3F
            </span>
            <span className="font-mono-nums flex h-10 w-14 items-center justify-center rounded-lg border border-[#F5B014]/40 bg-[#0F0F0F] text-xs font-extrabold text-[#FFD15C]">
              4× {isAr ? 'مشروب' : '33cl'}
            </span>
          </div>
          <p className="text-xs font-bold tracking-wide text-white">
            {isAr ? 'وليمة فرمجلي العائلية المتكاملة' : 'Coffret Famille Complet Fromageli'}
          </p>
          <p className="text-[11px] text-[#FFD15C]/85">
            {isAr ? 'مع 2 بطاطا غارقة بالفرماج وتوصيل مجاني' : 'Avec 2 Frites Cheddar & Livraison Offerte'}
          </p>
        </div>
      </div>
    );
  }

  if (item.image && !imgError) {
    return (
      /* بدل بصورة حقيقية */
      <img
        src={item.image}
        alt={item.name[lang]}
        loading="lazy"
        decoding="async"
        width={640}
        height={480}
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
