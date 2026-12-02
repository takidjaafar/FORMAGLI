import React from 'react';
import { Language, MenuItem } from '../types/menu';
import { FoodVisual } from './FoodVisual';

interface CombosSectionProps {
  lang: Language;
  comboOffers: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
}

export const CombosSection: React.FC<CombosSectionProps> = ({
  lang,
  comboOffers,
  onAddToCart,
}) => {
  const isAr = lang === 'ar';
  const currency = isAr ? 'دج' : 'DZD';

  return (
    <section
      id="combos"
      className="border-y border-white/10 bg-[#141414] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#F5B014]">
              {isAr ? 'بوكسات وعروض التوفير' : 'OFFRES & FORMULES'}
            </p>
            <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {isAr ? 'عروض فرمجلي المتكاملة' : 'Nos Combos Gourmands'}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#E0E0E0]/85">
            {isAr
              ? 'وجبات مجمعة مع البطاطا المقلية بصوص الأجبان الثلاثة والمشروبات الباردة بأفضل قيمة في باب الزوار.'
              : 'Formules complètes avec frites sauce 3 fromages et boissons fraîches au meilleur prix à Bab Ezzouar, Alger.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {comboOffers.map((combo) => {
            const isAvailable = combo.available !== false;
            return (
              <article
                key={combo.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5B014]/55"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F0F0F]">
                  <FoodVisual item={combo} lang={lang} />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="font-latin truncate text-[#E0E0E0]/70">
                      {isAr ? combo.name.fr : combo.name.ar}
                    </span>
                    {combo.tag?.ar || combo.tag?.fr ? (
                      <span className="shrink-0 text-[#FFD15C]">{combo.tag[lang]}</span>
                    ) : null}
                  </div>

                  <h3 className="mt-1.5 text-lg font-bold text-white">{combo.name[lang]}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#E0E0E0]/90">
                    {combo.description[lang]}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="font-mono-nums text-lg font-bold text-[#FFD15C]">
                      {combo.priceDzd}{' '}
                      <span className="text-xs font-semibold text-[#E0E0E0]">{currency}</span>
                    </div>

                    {isAvailable ? (
                      <button
                        type="button"
                        onClick={() => onAddToCart(combo)}
                        className="inline-flex shrink-0 items-center whitespace-nowrap rounded-lg bg-[#F5B014] px-4 py-2 text-sm font-bold text-[#0F0F0F] transition-colors hover:bg-[#FFD15C] active:scale-[0.98]"
                      >
                        {isAr ? '+ أضف للطلب' : '+ Commander'}
                      </button>
                    ) : (
                      <span className="rounded-lg border border-white/10 bg-[#0F0F0F] px-3 py-1.5 text-xs font-bold text-[#E0E0E0]/60">
                        {isAr ? 'غير متوفر' : 'Indisponible'}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
