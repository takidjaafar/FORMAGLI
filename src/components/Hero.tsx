import React, { useEffect, useState } from 'react';
import { ArrowDownLeft, ArrowDownRight, Clock, Languages, MessageCircle } from 'lucide-react';
import { Language, SiteConfig } from '../types/menu';
import { getRestaurantOpenStatus } from '../utils/orderLogic';

interface HeroProps {
  lang: Language;
  siteConfig: SiteConfig;
  onToggleLanguage: (nextLang: Language) => void;
  onOpenWhatsAppCart: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  siteConfig,
  onToggleLanguage,
  onOpenWhatsAppCart,
}) => {
  const isAr = lang === 'ar';
  const [openStatus, setOpenStatus] = useState(() =>
    getRestaurantOpenStatus(new Date(), {
      openHourSatThu: siteConfig.openHourSatThu,
      openHourFri: siteConfig.openHourFri,
    })
  );

  useEffect(() => {
    const updateStatus = () =>
      setOpenStatus(
        getRestaurantOpenStatus(new Date(), {
          openHourSatThu: siteConfig.openHourSatThu,
          openHourFri: siteConfig.openHourFri,
        })
      );
    updateStatus();
    const interval = setInterval(updateStatus, 60000);
    return () => clearInterval(interval);
  }, [siteConfig.openHourSatThu, siteConfig.openHourFri]);

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[84vh] items-center overflow-hidden border-b border-white/10 bg-[#0F0F0F]"
    >
      {/* بدل بصورة حقيقية */}
      <img
        src={siteConfig.heroImage}
        alt={
          isAr
            ? 'كسرة محشية باللحم المفروم وصوص الثلاث أجبان الذائب من مطعم فرمجلي'
            : 'Kesra farcie croustillante à la viande hachée et sauce trois fromages fondante Fromageli'
        }
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={880}
        height={491}
        referrerPolicy="no-referrer"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Measured Contrast Scrim (>= 4.5:1 across text zones) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#0F0F0F]/55 md:bg-transparent"
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 ${
          isAr
            ? 'bg-gradient-to-l from-[#0F0F0F] via-[#0F0F0F]/82 to-[#0F0F0F]/35'
            : 'bg-gradient-to-r from-[#0F0F0F] via-[#0F0F0F]/82 to-[#0F0F0F]/35'
        }`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0F0F0F] via-transparent to-[#0F0F0F]/55"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        {/* Top Utility Strip inside Hero: Live Open/Closed Status + Location + Language Toggle */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium tracking-wide text-[#E0E0E0] sm:text-sm">
            <span
              data-testid="open-status-badge"
              className={`inline-flex items-center gap-1.5 font-bold ${
                openStatus.isOpen ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {openStatus.isOpen
                  ? siteConfig.openHourSatThu === 0 && siteConfig.openHourFri === 0
                    ? isAr
                      ? 'مفتوح 24/7'
                      : 'Ouvert 24/7'
                    : isAr
                      ? 'مفتوح الآن'
                      : 'Ouvert maintenant'
                  : isAr
                    ? `مغلق الآن · ${openStatus.nextOpenText.ar}`
                    : `Fermé · ${openStatus.nextOpenText.fr}`}
              </span>
            </span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>{isAr ? siteConfig.addressAr : siteConfig.addressFr}</span>
          </div>

          <div
            role="group"
            aria-label={isAr ? 'تبديل اللغة' : 'Changer de langue'}
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#1A1A1A]/90 p-1 backdrop-blur-sm"
          >
            <Languages className="mx-1.5 h-3.5 w-3.5 text-[#FFD15C]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onToggleLanguage('ar')}
              aria-pressed={lang === 'ar'}
              className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                lang === 'ar'
                  ? 'bg-[#F5B014] text-[#0F0F0F]'
                  : 'text-[#E0E0E0] hover:text-white'
              }`}
            >
              العربية
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('fr')}
              aria-pressed={lang === 'fr'}
              className={`font-latin whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                lang === 'fr'
                  ? 'bg-[#F5B014] text-[#0F0F0F]'
                  : 'text-[#E0E0E0] hover:text-white'
              }`}
            >
              Français
            </button>
          </div>
        </div>

        {/* Hero Copy Block */}
        <div className="max-w-2xl">
          <h1
            className="text-balance font-extrabold leading-[1.15] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)' }}
          >
            {isAr ? (
              <>
                {siteConfig.heroTitleAr}{' '}
                <span className="text-[#FFD15C]">{siteConfig.heroTitleHighlightAr}</span>
              </>
            ) : (
              <>
                {siteConfig.heroTitleFr}{' '}
                <span className="text-[#FFD15C]">{siteConfig.heroTitleHighlightFr}</span>
              </>
            )}
          </h1>

          {/* Concise single-line subtitle */}
          <p className="mt-5 text-base font-medium leading-relaxed text-[#E0E0E0] sm:text-lg">
            {isAr ? siteConfig.heroSubtitleAr : siteConfig.heroSubtitleFr}
          </p>

          {/* Dual CTAs Only */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="gold-glow-btn inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-[#F5B014] px-6 py-3.5 text-base font-bold text-[#0F0F0F] transition-transform duration-150 hover:bg-[#FFD15C] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD15C]"
            >
              <span>{isAr ? 'تصفح المنيو' : 'Découvrir le Menu'}</span>
              {isAr ? (
                <ArrowDownLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
            </a>

            <button
              type="button"
              onClick={onOpenWhatsAppCart}
              className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl border border-[#F5B014]/60 bg-[#1A1A1A]/75 px-6 py-3.5 text-base font-bold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#FFD15C] hover:bg-[#F5B014]/15 hover:text-[#FFD15C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD15C]"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#FFD15C]" aria-hidden="true" />
              <span>{isAr ? 'اطلب عبر واتساب' : 'Commander sur WhatsApp'}</span>
            </button>
          </div>

          {/* Unboxed Typographic Trust Markers */}
          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-6 text-sm font-medium text-[#E0E0E0]">
            <span>{isAr ? 'عجينة طازجة يومياً' : 'Pâte fraîche du jour'}</span>
            <span className="text-[#F5B014]" aria-hidden="true">•</span>
            <span>{isAr ? 'أجبان فاخرة 100%' : '100% vrais fromages'}</span>
            <span className="text-[#F5B014]" aria-hidden="true">•</span>
            <span>{isAr ? 'تحضير سريع عند الطلب' : 'Préparation minute'}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
