import React from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { Language } from '../types/menu';

interface FooterProps {
  lang: Language;
  onToggleLanguage: (nextLang: Language) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onToggleLanguage }) => {
  const isAr = lang === 'ar';

  return (
    <footer className="border-t border-white/10 bg-[#0A0A0A] pb-20 pt-12 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="text-xl font-extrabold text-white">
              <span>فرمجلي</span>
              <span className="mx-2 text-white/30" aria-hidden="true">|</span>
              <span className="font-latin text-[#FFD15C]">Fromageli</span>
            </div>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#E0E0E0]/75">
              {isAr
                ? 'أصل الكسرة المحشية وساندويتش الثلاث أجبان في باب الزوار، الجزائر العاصمة.'
                : 'La maison de la Kesra Farcie et des sandwichs Trois Fromages à Bab Ezzouar, Alger.'}
            </p>
          </div>

          {/* Navigation & Contact */}
          <div className="space-y-2 text-sm text-[#E0E0E0]/85">
            <p className="font-bold text-white">
              {isAr ? 'العنوان والاتصال' : 'Adresse & Contact'}
            </p>
            <p>
              {isAr
                ? `${RESTAURANT_INFO.addressAr} | ${RESTAURANT_INFO.addressFr}`
                : `${RESTAURANT_INFO.addressFr} | ${RESTAURANT_INFO.addressAr}`}
            </p>
            <p className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${RESTAURANT_INFO.whatsappNumber}`}
                dir="ltr"
                className="font-mono-nums font-semibold text-[#FFD15C] hover:underline"
              >
                {RESTAURANT_INFO.displayPhone}
              </a>
              <span className="text-white/25" aria-hidden="true">·</span>
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#E0E0E0] underline-offset-4 hover:text-[#FFD15C] hover:underline"
              >
                {isAr ? 'احصل على الاتجاهات' : 'Itinéraire Google Maps'}
              </a>
            </p>
          </div>

          {/* Social Media Links + Language Mirror */}
          <div className="flex flex-col justify-between gap-4 md:items-end">
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-[#E0E0E0]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FFD15C]"
              >
                Instagram
              </a>
              <span className="text-white/20" aria-hidden="true">·</span>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FFD15C]"
              >
                Facebook
              </a>
              <span className="text-white/20" aria-hidden="true">·</span>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FFD15C]"
              >
                TikTok
              </a>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#E0E0E0]/70">
              <button
                type="button"
                onClick={() => onToggleLanguage(isAr ? 'fr' : 'ar')}
                className="underline transition-colors hover:text-[#FFD15C]"
              >
                {isAr ? 'Version Française' : 'النسخة العربية'}
              </button>
              <span aria-hidden="true">·</span>
              <span>© {new Date().getFullYear()} Fromageli Alger</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
