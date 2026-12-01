import React from 'react';
import { WHY_PILLARS } from '../data/restaurantData';
import { Language } from '../types/menu';

interface WhyFromageliProps {
  lang: Language;
}

export const WhyFromageli: React.FC<WhyFromageliProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  return (
    <section
      id="why-fromageli"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-bold tracking-wider text-[#F5B014]">
          {isAr ? 'تجربة فرمجلي الخاصة' : 'L’EXPÉRIENCE FROMAGELI'}
        </p>
        <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {isAr ? 'لماذا يختار عشاق الفرماج فرمجلي؟' : 'Pourquoi choisir Fromageli ?'}
        </h2>
      </div>

      {/* 3-Column Bento Grid with Editorial Numbering */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
        {WHY_PILLARS.map((pillar, index) => {
          const spanClass =
            index === 0
              ? 'md:col-span-12 lg:col-span-5'
              : index === 1
                ? 'md:col-span-6 lg:col-span-4'
                : 'md:col-span-6 lg:col-span-3';

          return (
            <div
              key={pillar.number}
              className={`${spanClass} flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 transition-colors duration-200 hover:border-[#F5B014]/45 sm:p-7`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono-nums text-2xl font-extrabold text-[#F5B014]">
                    {pillar.number}.
                  </span>
                  <span className="text-xs font-semibold text-[#FFD15C]/85">
                    {pillar.metric[lang]}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold leading-snug text-white">
                  {pillar.title[lang]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E0E0E0]/90 sm:text-base">
                  {pillar.body[lang]}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
