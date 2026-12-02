import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/restaurantData';
import { CartItem, Language, MenuCategory, MenuItem } from '../types/menu';
import { filterMenuItems } from '../utils/orderLogic';
import { FoodVisual } from './FoodVisual';

interface MenuSectionProps {
  lang: Language;
  menuItems: MenuItem[];
  activeCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  lang,
  menuItems,
  activeCategory,
  onSelectCategory,
  cart,
  onAddToCart,
  onUpdateQuantity,
}) => {
  const isAr = lang === 'ar';
  const visibleItems = filterMenuItems(menuItems, activeCategory);
  const currency = isAr ? 'دج' : 'DZD';

  const getCartQuantity = (itemId: string): number => {
    const found = cart.find((c) => c.item.id === itemId);
    return found ? found.quantity : 0;
  };

  return (
    <section id="menu" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      {/* Section Header + Category Tabs */}
      <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#F5B014]">
            {isAr ? 'قائمة الطعام الطازجة' : 'LA CARTE DU JOUR'}
          </p>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {isAr ? 'منيو فرمجلي التفاعلي' : 'Notre Menu Gourmand'}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#E0E0E0] sm:text-base">
            {isAr
              ? 'اختر بين الكسرة المحشية المقرمشة أو ساندويتشات الثلاث أجبان، واضف لمساتك الخاصة مباشرة في السلة.'
              : 'Choisissez entre nos Kesras farcies croustillantes ou nos sandwichs Trois Fromages et personnalisez votre commande.'}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label={isAr ? 'تصنيفات المنيو' : 'Catégories du menu'}
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#1A1A1A] p-1.5"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`menu-tab-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="menu-tabpanel"
                onClick={() => onSelectCategory(cat.id)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold transition-colors duration-150 sm:text-sm ${
                  isActive
                    ? 'bg-[#F5B014] text-[#0F0F0F]'
                    : 'text-[#E0E0E0] hover:bg-white/5 hover:text-white'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Cards Grid */}
      <div
        id="menu-tabpanel"
        role="tabpanel"
        aria-labelledby={`menu-tab-${activeCategory}`}
        data-testid="menu-grid"
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
      >
        {visibleItems.map((item) => {
          const qtyInCart = getCartQuantity(item.id);
          const secondaryName = isAr ? item.name.fr : item.name.ar;
          const isAvailable = item.available !== false;

          return (
            <article
              key={item.id}
              data-testid={`menu-card-${item.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5B014]/55"
            >
              {/* Dish Image (4:3 uniform aspect ratio) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                <FoodVisual item={item} lang={lang} />
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                {/* Quiet single-line metadata kicker (zero pill spam) */}
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#FFD15C]/90">
                  <span className="truncate font-latin text-[#E0E0E0]/70">{secondaryName}</span>
                  {item.tag?.ar || item.tag?.fr ? (
                    <span className="shrink-0 text-[#FFD15C]">{item.tag[lang]}</span>
                  ) : null}
                </div>

                <h3 className="mt-1.5 text-lg font-bold leading-snug text-white">
                  {item.name[lang]}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#E0E0E0]/90">
                  {item.description[lang]}
                </p>

                {/* Price + Add Control Baseline */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="font-mono-nums text-lg font-bold text-[#FFD15C]">
                    {item.priceDzd}{' '}
                    <span className="text-xs font-semibold text-[#E0E0E0]">{currency}</span>
                  </div>

                  {!isAvailable ? (
                    <span className="rounded-lg border border-white/10 bg-[#0F0F0F] px-3 py-1.5 text-xs font-bold text-[#E0E0E0]/60">
                      {isAr ? 'غير متوفر حالياً' : 'Indisponible'}
                    </span>
                  ) : qtyInCart === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#F5B014] px-4 py-2 text-sm font-bold text-[#0F0F0F] transition-colors duration-150 hover:bg-[#FFD15C] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD15C]"
                    >
                      <span>{isAr ? '+ أضف للطلب' : '+ Ajouter'}</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-lg border border-[#F5B014]/60 bg-[#0F0F0F] p-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        aria-label={
                          isAr
                            ? `إنقاص كمية ${item.name.ar}`
                            : `Diminuer la quantité de ${item.name.fr}`
                        }
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-mono-nums min-w-5 text-center text-sm font-bold text-[#FFD15C]">
                        {qtyInCart}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        aria-label={
                          isAr
                            ? `زيادة كمية ${item.name.ar}`
                            : `Augmenter la quantité de ${item.name.fr}`
                        }
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#F5B014] text-[#0F0F0F] transition-colors hover:bg-[#FFD15C]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
