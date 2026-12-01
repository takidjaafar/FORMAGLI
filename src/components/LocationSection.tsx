import React from 'react';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { Language } from '../types/menu';

interface LocationSectionProps {
  lang: Language;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  return (
    <section
      id="location"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Embedded Google Map Card for Bab Ezzouar, Alger */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A] lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-5 w-5 shrink-0 text-[#F5B014]" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-white sm:text-lg">
                  {isAr ? 'موقعنا في باب الزوار، الجزائر العاصمة' : 'Notre Restaurant à Bab Ezzouar, Alger'}
                </h2>
                <p className="text-xs text-[#E0E0E0]/80">
                  {isAr ? RESTAURANT_INFO.addressAr : RESTAURANT_INFO.addressFr}
                </p>
              </div>
            </div>

            <a
              href={RESTAURANT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#F5B014] px-4 py-2 text-xs font-bold text-[#0F0F0F] transition-colors hover:bg-[#FFD15C]"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isAr ? 'افتح في خرائط قوقل' : 'Ouvrir dans Google Maps'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Embedded Google Maps Iframe centered on 36.717250, 3.192056 */}
          <div className="relative h-80 w-full flex-1 bg-[#111111] sm:h-96">
            <iframe
              title={
                isAr
                  ? 'خريطة موقع مطعم فرمجلي في باب الزوار، الجزائر العاصمة'
                  : 'Carte Google Maps de Fromageli à Bab Ezzouar, Alger'
              }
              src={RESTAURANT_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>

          {/* Exact GPS & Address Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#141414] px-5 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#E0E0E0]">
              <span className="font-bold text-[#FFD15C]">
                {isAr ? 'فرمجلي | Fromageli' : 'Fromageli | فرمجلي'}
              </span>
              <span className="text-white/30" aria-hidden="true">·</span>
              <span>
                {isAr
                  ? `${RESTAURANT_INFO.addressAr} | ${RESTAURANT_INFO.addressFr}`
                  : `${RESTAURANT_INFO.addressFr} | ${RESTAURANT_INFO.addressAr}`}
              </span>
            </div>
            <span dir="ltr" className="font-mono-nums text-[#FFD15C]/90">
              {RESTAURANT_INFO.coordinatesDisplay}
            </span>
          </div>
        </div>

        {/* Opening Hours & Direct Contact Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2.5 text-[#F5B014]">
              <Clock className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-bold tracking-wider">
                {isAr ? 'أوقات العمل والتوصيل' : 'HORAIRES D’OUVERTURE'}
              </span>
            </div>

            <h3 className="mt-2 text-2xl font-extrabold text-white">
              {isAr ? 'نستقبلكم طيلة أيام الأسبوع' : 'Ouvert 7 jours sur 7 à Bab Ezzouar'}
            </h3>

            <p className="mt-2 text-sm text-[#E0E0E0]/85">
              {isAr
                ? 'استمتع بوجبتك ساخنة داخل المحل في باب الزوار، استلمها بنفسك، أو اطلب التوصيل السريع داخل أحياء الجزائر العاصمة.'
                : 'Sur place à Bab Ezzouar, à emporter ou en livraison rapide dans les quartiers d’Alger.'}
            </p>

            {/* Hours Table */}
            <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {RESTAURANT_INFO.hours.map((slot, index) => (
                <div
                  key={index}
                  className="flex flex-wrap items-center justify-between gap-2 py-4 text-sm"
                >
                  <dt className="font-bold text-white">{slot.days[lang]}</dt>
                  <dd className="font-mono-nums font-semibold text-[#FFD15C]">
                    {slot.time[lang]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8 space-y-4">
            <a
              href={`tel:${RESTAURANT_INFO.whatsappNumber}`}
              className="flex items-center justify-between rounded-xl border border-white/15 bg-[#0F0F0F] px-4 py-3.5 transition-colors hover:border-[#F5B014]/60"
            >
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#F5B014]" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#E0E0E0]">
                  {isAr ? 'الخط المباشر للطلبات' : 'Ligne directe commandes'}
                </span>
              </div>
              <span dir="ltr" className="font-mono-nums text-sm font-bold text-[#FFD15C]">
                {RESTAURANT_INFO.displayPhone}
              </span>
            </a>

            <p className="text-xs leading-relaxed text-[#E0E0E0]/70">
              {isAr
                ? 'التوصيل مجاني في باب الزوار والجزائر العاصمة للطلبات التي تتجاوز 2500 دج.'
                : 'Livraison offerte à Bab Ezzouar & Alger dès 2 500 DZD de commande.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
