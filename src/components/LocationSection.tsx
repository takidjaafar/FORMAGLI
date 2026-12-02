import React, { useEffect, useRef, useState } from 'react';
import { Clock, ExternalLink, MapPin, Navigation, Phone, Truck } from 'lucide-react';
import { DELIVERY_CONFIG, RESTAURANT_INFO } from '../data/restaurantData';
import { Language } from '../types/menu';

interface LocationSectionProps {
  lang: Language;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const currency = isAr ? 'دج' : 'DZD';
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || shouldLoadMap) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '350px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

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
                <a
                  href={RESTAURANT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#E0E0E0]/85 underline-offset-4 hover:text-[#FFD15C] hover:underline"
                >
                  {isAr ? RESTAURANT_INFO.addressAr : RESTAURANT_INFO.addressFr}
                </a>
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
          <div ref={mapContainerRef} className="relative h-80 w-full flex-1 bg-[#111111] sm:h-96">
            {shouldLoadMap ? (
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
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-[#E0E0E0]/75">
                <MapPin className="h-8 w-8 text-[#F5B014]" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'باب الزوار، الجزائر العاصمة (36.717250, 3.192056)'
                    : 'Bab Ezzouar, Alger (36.717250, 3.192056)'}
                </span>
              </div>
            )}
          </div>

          {/* Exact GPS & Clickable Address Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#141414] px-5 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#E0E0E0]">
              <span className="font-bold text-[#FFD15C]">
                {isAr ? 'فرمجلي | Fromageli' : 'Fromageli | فرمجلي'}
              </span>
              <span className="text-white/30" aria-hidden="true">·</span>
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-[#FFD15C] hover:underline"
              >
                {isAr
                  ? `${RESTAURANT_INFO.addressAr} | ${RESTAURANT_INFO.addressFr}`
                  : `${RESTAURANT_INFO.addressFr} | ${RESTAURANT_INFO.addressAr}`}
              </a>
            </div>
            <span dir="ltr" className="font-mono-nums text-[#FFD15C]/90">
              {RESTAURANT_INFO.coordinatesDisplay}
            </span>
          </div>
        </div>

        {/* Opening Hours, Delivery Details & Direct Contact Panel */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2.5 text-[#F5B014]">
              <Clock className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-bold tracking-wider">
                {isAr ? 'أوقات العمل' : 'HORAIRES D’OUVERTURE'}
              </span>
            </div>

            <h3 className="mt-2 text-2xl font-extrabold text-white">
              {isAr ? 'نستقبلكم طيلة أيام الأسبوع' : 'Ouvert 7 jours sur 7'}
            </h3>

            {/* Hours Table */}
            <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {RESTAURANT_INFO.hours.map((slot, index) => (
                <div
                  key={index}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                >
                  <dt className="font-bold text-white">{slot.days[lang]}</dt>
                  <dd dir="ltr" className="font-mono-nums font-semibold text-[#FFD15C]">
                    {slot.time[lang]}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Clear Delivery Info Block */}
            <div id="delivery" className="mt-6 rounded-xl border border-white/10 bg-[#141414] p-4">
              <div className="flex items-center gap-2 text-[#F5B014]">
                <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h4 className="text-sm font-extrabold text-white">
                  {isAr ? 'تفاصيل التوصيل والاستلام' : 'Livraison & Retrait'}
                </h4>
              </div>

              <dl className="mt-3 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#E0E0E0]/80">
                    {isAr ? 'سعر التوصيل' : 'Frais de livraison'}
                  </dt>
                  <dd className="font-mono-nums font-bold text-[#FFD15C]">
                    {DELIVERY_CONFIG.deliveryFeeDzd} {currency}
                    <span className="font-sans font-normal text-[#E0E0E0]/75">
                      {' '}
                      {isAr
                        ? `(مجاني فوق ${DELIVERY_CONFIG.freeDeliveryThresholdDzd} دج)`
                        : `(gratuit dès ${DELIVERY_CONFIG.freeDeliveryThresholdDzd} DZD)`}
                    </span>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#E0E0E0]/80">
                    {isAr ? 'الاستلام من المحل' : 'Retrait sur place'}
                  </dt>
                  <dd className="font-bold text-emerald-400">
                    {isAr ? 'مجاني' : 'Gratuit'}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#E0E0E0]/80">
                    {isAr ? 'الحد الأدنى للطلب' : 'Minimum de commande'}
                  </dt>
                  <dd className="font-mono-nums font-bold text-white">
                    {DELIVERY_CONFIG.minOrderDzd} {currency}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#E0E0E0]/80">
                    {isAr ? 'وقت التوصيل المتوقع' : 'Délai estimé'}
                  </dt>
                  <dd className="font-bold text-white">
                    {DELIVERY_CONFIG.estimatedTime[lang]}
                  </dd>
                </div>

                <div className="border-t border-white/10 pt-2.5">
                  <dt className="font-semibold text-[#FFD15C]">
                    {isAr ? 'مناطق التوصيل' : 'Zones desservies'}
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#E0E0E0]/90">
                    {DELIVERY_CONFIG.zones[lang]}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <a
            href={`tel:+${RESTAURANT_INFO.whatsappNumber}`}
            className="flex items-center justify-between rounded-xl border border-white/15 bg-[#0F0F0F] px-4 py-3.5 transition-colors hover:border-[#F5B014]/60"
          >
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[#F5B014]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#E0E0E0]">
                {isAr ? 'اتصل بنا مباشرة' : 'Appelez-nous'}
              </span>
            </div>
            <span dir="ltr" className="font-mono-nums text-sm font-bold text-[#FFD15C]">
              {RESTAURANT_INFO.displayPhone}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
