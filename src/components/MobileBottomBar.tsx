import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Language } from '../types/menu';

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

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-[#0F0F0F]/95 px-4 py-2 backdrop-blur-md md:hidden">
      <button
        type="button"
        onClick={onOpenCart}
        className="gold-glow-btn flex h-10 w-full items-center justify-between rounded-xl bg-[#F5B014] px-4 text-sm font-extrabold text-[#0F0F0F] transition-colors hover:bg-[#FFD15C]"
      >
        <span className="flex items-center gap-2">
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>
            {itemCount > 0
              ? isAr
                ? `عرض السلة (${itemCount})`
                : `Voir le panier (${itemCount})`
              : isAr
                ? 'اطلب الآن عبر واتساب'
                : 'Commander sur WhatsApp'}
          </span>
        </span>
        <span className="font-mono-nums font-bold">
          {subtotalDzd > 0 ? `${subtotalDzd} ${currency}` : isAr ? 'المنيو' : 'Menu'}
        </span>
      </button>
    </div>
  );
};
