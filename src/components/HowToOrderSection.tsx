import React from 'react';
import { HOW_TO_ORDER_STEPS } from '../data/restaurantData';
import { Language } from '../types/menu';

interface HowToOrderSectionProps {
  lang: Language;
}

export const HowToOrderSection: React.FC<HowToOrderSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  return (
    <section
      id="how-to-order"
      className="border-t border-white/10 bg-[#0F0F0F] py-14 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-bold tracking-wider text-[#F5B014]">
            {isAr ? 'طريقة الطلب السريع' : 'COMMANDE EN 3 ÉTAPES'}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {isAr ? 'كيفاش تطلب من فرمجلي؟' : 'Comment commander chez Fromageli ?'}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {HOW_TO_ORDER_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 transition-colors duration-150 hover:border-[#F5B014]/45"
            >
              <span className="font-mono-nums text-2xl font-extrabold text-[#F5B014]">
                {item.step}.
              </span>
              <h3 className="mt-3 text-lg font-bold text-white">{item.title[lang]}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E0E0E0]/85">
                {item.description[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
