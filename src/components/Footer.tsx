import React from 'react';
import { Lock, MessageCircle } from 'lucide-react';
import { Language, SiteConfig } from '../types/menu';
import { buildWhatsAppUrl } from '../utils/orderLogic';

interface FooterProps {
  lang: Language;
  siteConfig: SiteConfig;
  onToggleLanguage: (nextLang: Language) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  siteConfig,
  onToggleLanguage,
  onOpenAdmin,
}) => {
  const isAr = lang === 'ar';
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    isAr
      ? `السلام عليكم، أريد الطلب من مطعم ${siteConfig.brandAr}`
      : `Bonjour, je souhaite commander chez ${siteConfig.brandFr}`
  );

  const is247 =
    (siteConfig.openHourSatThu === 0 && siteConfig.openHourFri === 0) ||
    siteConfig.hoursSatThuTime.includes('24/7');

  const hoursRows = [
    {
      days: isAr ? 'مفتوح كل وقت' : 'Ouvert 7j/7',
      time: is247 ? '24/7' : siteConfig.hoursSatThuTime,
    },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#0A0A0A] pb-20 pt-12 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="text-xl font-extrabold text-white">
              <span>{siteConfig.brandAr}</span>
              <span className="mx-2 text-white/30" aria-hidden="true">|</span>
              <span className="font-latin text-[#FFD15C]">{siteConfig.brandFr}</span>
            </div>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#E0E0E0]/75">
              {isAr
                ? `أصل الكسرة المحشية وساندويتش الثلاث أجبان في ${siteConfig.addressAr}.`
                : `La maison de la Kesra Farcie et des sandwichs Trois Fromages à ${siteConfig.addressFr}.`}
            </p>
          </div>

          {/* Address & Phone */}
          <div className="space-y-2 text-sm text-[#E0E0E0]/85">
            <p className="font-bold text-white">
              {isAr ? 'العنوان والاتصال' : 'Adresse & Contact'}
            </p>
            <p>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-[#FFD15C] hover:underline"
              >
                {isAr
                  ? `${siteConfig.addressAr} | ${siteConfig.addressFr}`
                  : `${siteConfig.addressFr} | ${siteConfig.addressAr}`}
              </a>
            </p>
            <p>
              <a
                href={`tel:+${siteConfig.whatsappNumber}`}
                dir="ltr"
                className="font-mono-nums font-semibold text-[#FFD15C] hover:underline"
              >
                {siteConfig.displayPhone}
              </a>
            </p>
          </div>

          {/* Opening Hours */}
          <div className="space-y-2 text-sm text-[#E0E0E0]/85">
            <p className="font-bold text-white">
              {isAr ? 'ساعات العمل' : 'Horaires d’ouverture'}
            </p>
            <ul className="space-y-1 text-xs">
              {hoursRows.map((slot, i) => (
                <li key={i} className="flex items-center justify-between gap-2 md:justify-start">
                  <span className="font-semibold text-white">{slot.days}:</span>
                  <span dir="ltr" className="font-mono-nums text-[#FFD15C]">
                    {slot.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links, WhatsApp Button & Language Mirror */}
          <div className="flex flex-col justify-between gap-4 md:items-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-[#0F0F0F] transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? 'اطلب عبر واتساب' : 'Commander sur WhatsApp'}</span>
            </a>

            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-[#E0E0E0]">
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FFD15C]"
                >
                  Instagram
                </a>
              )}
              {siteConfig.social.instagram && siteConfig.social.facebook && (
                <span className="text-white/20" aria-hidden="true">·</span>
              )}
              {siteConfig.social.facebook && (
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FFD15C]"
                >
                  Facebook
                </a>
              )}
              {(siteConfig.social.instagram || siteConfig.social.facebook) &&
                siteConfig.social.tiktok && (
                  <span className="text-white/20" aria-hidden="true">·</span>
                )}
              {siteConfig.social.tiktok && (
                <a
                  href={siteConfig.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FFD15C]"
                >
                  TikTok
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#E0E0E0]/70">
              <button
                type="button"
                onClick={() => onToggleLanguage(isAr ? 'fr' : 'ar')}
                className="underline transition-colors hover:text-[#FFD15C]"
              >
                {isAr ? 'Version Française' : 'النسخة العربية'}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                data-testid="footer-admin-link"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1 transition-colors hover:text-[#FFD15C]"
              >
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>{isAr ? 'الإدارة' : 'Admin'}</span>
              </button>
              <span aria-hidden="true">·</span>
              <span>© {new Date().getFullYear()} {siteConfig.brandFr} Alger</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
