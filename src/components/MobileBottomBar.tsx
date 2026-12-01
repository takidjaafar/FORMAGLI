import React from 'react';
import { MessageCircle, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { Language } from '../types/menu';
import { buildWhatsAppUrl } from '../utils/orderLogic';

interface MobileBottomBarProps {
  lang: Language;
  itemCount: number;
  subtotalDzd: number;
  onOpenCart: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  lang,
  itemCount,
  subtotalDzd,
  onOpenCart,
}) => {
  const isAr = lang === 'ar';
  const currency = isAr ? 'دج' : 'DZD';
  const whatsappHref = buildWhatsAppUrl(
    RESTAURANT_INFO.whatsappNumber,
    isAr ? 'السلام عليكم، أريد الطلب من فرمجلي' : 'Bonjour, je souhaite commander chez Fromageli'
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-[#0F0F0F]/95 px-3 py-1.5 backdrop-blur-md md:hidden">
      <div className="grid h-11 grid-cols-3 gap-2">
        <a
          href="#menu"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#1A1A1A] px-2 text-xs font-bold text-white transition-colors hover:border-[#F5B014]"
        >
          <UtensilsCrossed className="h-3.5 w-3.5 text-[#FFD15C]" aria-hidden="true" />
          <span>{isAr ? 'المنيو' : 'Menu'}</span>
        </a>

        <button
          type="button"
          onClick={onOpenCart}
          className="gold-glow-btn inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F5B014] px-2 text-xs font-extrabold text-[#0F0F0F] transition-colors hover:bg-[#FFD15C]"
        >
          <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {itemCount > 0
              ? `${isAr ? 'السلة' : 'Panier'} (${itemCount})`
              : isAr
                ? 'السلة'
                : 'Panier'}
          </span>
          {subtotalDzd > 0 && (
            <span className="font-mono-nums hidden text-[11px] sm:inline">
              {subtotalDzd} {currency}
            </span>
          )}
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-2 text-xs font-extrabold text-[#0F0F0F] transition-opacity hover:opacity-90"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
        </a>
      </div>
    </div>
  );
};
