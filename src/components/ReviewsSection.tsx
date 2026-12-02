import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { CUSTOMER_REVIEWS, RESTAURANT_INFO } from '../data/restaurantData';
import { Language } from '../types/menu';

interface ReviewsSectionProps {
  lang: Language;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const hasGoogleReviewsUrl = Boolean(RESTAURANT_INFO.googleReviewsUrl.trim());

  return (
    <section
      id="reviews"
      className="border-t border-white/10 bg-[#141414] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#F5B014]">
              {isAr ? 'آراء زبائننا في الجزائر العاصمة' : 'AVIS DE NOS CLIENTS À ALGER'}
            </p>
            <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {isAr ? 'تجارب بطعم الفرماج الذائب' : 'Ils ont goûté, ils recommandent'}
            </h2>
          </div>

          {hasGoogleReviewsUrl && (
            <a
              href={RESTAURANT_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#F5B014]/60 bg-[#1A1A1A] px-4 py-2.5 text-xs font-bold text-[#FFD15C] transition-colors hover:border-[#FFD15C] hover:bg-[#F5B014]/15"
            >
              <span>{isAr ? 'شوف كل التقييمات على قوقل' : 'Voir tous les avis Google'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 transition-colors duration-200 hover:border-[#F5B014]/45"
            >
              <div>
                <div
                  role="img"
                  className="flex items-center gap-1 text-[#F5B014]"
                  aria-label={isAr ? `${review.rating} من 5 نجوم` : `${review.rating} sur 5 étoiles`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#F5B014] text-[#F5B014]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-[#E0E0E0] sm:text-base">
                  “{review.quote[lang]}”
                </blockquote>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-sm font-bold text-white">{review.author[lang]}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#E0E0E0]/75">
                  <span>{review.neighborhood[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#FFD15C]">{review.orderedItem[lang]}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
