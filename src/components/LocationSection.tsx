import React, { useState } from 'react';
import { Clock, ExternalLink, LocateFixed, MapPin, Minus, Phone, Plus } from 'lucide-react';
import { BATNA_LANDMARKS, RESTAURANT_INFO } from '../data/restaurantData';
import { BatnaLandmark, Language } from '../types/menu';

interface LocationSectionProps {
  lang: Language;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [zoom, setZoom] = useState(1);
  const [selectedLandmark, setSelectedLandmark] = useState<BatnaLandmark>(BATNA_LANDMARKS[0]);

  const handleZoomIn = () => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))));
  const handleRecenter = () => {
    setZoom(1);
    setSelectedLandmark(BATNA_LANDMARKS[0]);
  };

  return (
    <section
      id="location"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Interactive Batna Map Card */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A] lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-5 w-5 text-[#F5B014]" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-white sm:text-lg">
                  {isAr ? 'موقعنا في قلب باتنة' : 'Notre Restaurant à Batna'}
                </h2>
                <p className="text-xs text-[#E0E0E0]/75">
                  {isAr ? RESTAURANT_INFO.addressAr : RESTAURANT_INFO.addressFr}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleZoomOut}
                aria-label={isAr ? 'تصغير الخريطة' : 'Dézoomer la carte'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#0F0F0F] text-white transition-colors hover:border-[#F5B014]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleZoomIn}
                aria-label={isAr ? 'تكبير الخريطة' : 'Zoomer sur la carte'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#0F0F0F] text-white transition-colors hover:border-[#F5B014]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleRecenter}
                aria-label={isAr ? 'إعادة التمركز على فرمجلي' : 'Recentrer sur Fromageli'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#0F0F0F] text-[#FFD15C] transition-colors hover:border-[#F5B014]"
              >
                <LocateFixed className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Vector Street Map of Batna Center */}
          <div className="relative h-80 w-full flex-1 overflow-hidden bg-[#111111] sm:h-96">
            <div
              className="h-full w-full transition-transform duration-200 ease-out"
              style={{ transform: `scale(${zoom})`, transformOrigin: '52% 48%' }}
            >
              <svg
                viewBox="0 0 800 460"
                className="h-full w-full"
                role="img"
                aria-label={
                  isAr
                    ? 'خريطة تفاعلية لموقع مطعم فرمجلي في وسط مدينة باتنة'
                    : 'Carte interactive de Fromageli au centre-ville de Batna'
                }
              >
                <rect width="800" height="460" fill="#111111" />
                {/* Subtle city blocks */}
                <g fill="#191919" stroke="#242424" strokeWidth="1">
                  <rect x="60" y="45" width="140" height="90" rx="6" />
                  <rect x="235" y="45" width="165" height="90" rx="6" />
                  <rect x="435" y="45" width="150" height="90" rx="6" />
                  <rect x="615" y="45" width="130" height="90" rx="6" />
                  <rect x="60" y="170" width="140" height="110" rx="6" />
                  <rect x="235" y="170" width="165" height="110" rx="6" />
                  <rect x="435" y="170" width="150" height="110" rx="6" />
                  <rect x="615" y="170" width="130" height="110" rx="6" />
                  <rect x="60" y="315" width="140" height="95" rx="6" />
                  <rect x="235" y="315" width="165" height="95" rx="6" />
                  <rect x="435" y="315" width="150" height="95" rx="6" />
                  <rect x="615" y="315" width="130" height="95" rx="6" />
                </g>

                {/* Primary Batna Avenues */}
                <g stroke="#2C2C2C" strokeWidth="14" strokeLinecap="round">
                  <line x1="20" y1="152" x2="780" y2="152" />
                  <line x1="20" y1="298" x2="780" y2="298" />
                  <line x1="218" y1="20" x2="218" y2="440" />
                  <line x1="418" y1="20" x2="418" y2="440" />
                  <line x1="600" y1="20" x2="600" y2="440" />
                </g>
                {/* Highlighted Avenue de l'Indépendance */}
                <line
                  x1="20"
                  y1="220"
                  x2="780"
                  y2="220"
                  stroke="#F5B014"
                  strokeOpacity="0.32"
                  strokeWidth="6"
                  strokeDasharray="10 8"
                />
                <text
                  x="615"
                  y="206"
                  textAnchor="middle"
                  fill="#FFD15C"
                  fillOpacity="0.65"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Avenue de l’Indépendance · Batna
                </text>
              </svg>

              {/* Clickable Landmark Pins */}
              {BATNA_LANDMARKS.map((landmark) => {
                const isMain = landmark.id === 'fromageli';
                const isSelected = selectedLandmark.id === landmark.id;
                return (
                  <button
                    key={landmark.id}
                    type="button"
                    onClick={() => setSelectedLandmark(landmark)}
                    style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-[#FFD15C] ${
                      isMain
                        ? 'gold-glow-btn z-20 bg-[#F5B014] text-[#0F0F0F] hover:scale-105'
                        : isSelected
                          ? 'z-10 border border-[#FFD15C] bg-[#1A1A1A] text-[#FFD15C]'
                          : 'border border-white/20 bg-[#1A1A1A]/95 text-[#E0E0E0] hover:border-[#F5B014]/60'
                    }`}
                  >
                    <span>{isMain ? 'Fromageli | فرمجلي' : landmark.name[lang]}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Landmark Info Overlay */}
            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3">
              <div className="pointer-events-auto rounded-xl border border-white/15 bg-[#0F0F0F]/92 px-4 py-2.5 backdrop-blur-md">
                <p className="text-xs font-bold text-[#FFD15C]">{selectedLandmark.name[lang]}</p>
                <p className="text-xs text-[#E0E0E0]">{selectedLandmark.distance[lang]}</p>
              </div>

              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#F5B014] px-4 py-2.5 text-xs font-bold text-[#0F0F0F] transition-colors hover:bg-[#FFD15C]"
              >
                <span>{isAr ? 'افتح في خرائط قوقل' : 'Ouvrir dans Google Maps'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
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
              {isAr ? 'نستقبلكم طيلة أيام الأسبوع' : 'Ouvert 7 jours sur 7 à Batna'}
            </h3>

            <p className="mt-2 text-sm text-[#E0E0E0]/85">
              {isAr
                ? 'استمتع بوجبتك ساخنة داخل المحل، استلمها بنفسك، أو اطلب التوصيل السريع داخل أحياء مدينة باتنة.'
                : 'Sur place, à emporter ou en livraison rapide partout dans les quartiers de Batna.'}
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
                ? 'التوصيل مجاني داخل باتنة للطلبات التي تتجاوز 2500 دج.'
                : 'Livraison offerte à Batna dès 2 500 DZD de commande.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
