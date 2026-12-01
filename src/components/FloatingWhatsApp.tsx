import React from 'react';
import { MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { Language } from '../types/menu';
import { buildWhatsAppUrl } from '../utils/orderLogic';

interface FloatingWhatsAppProps {
  lang: Language;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const defaultMessage = isAr
    ? 'السلام عليكم، أريد الاستفسار أو الطلب من مطعم فرمجلي (Fromageli).'
    : 'Bonjour, je souhaite commander chez Fromageli.';
  const href = buildWhatsAppUrl(RESTAURANT_INFO.whatsappNumber, defaultMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isAr ? 'تواصل عبر واتساب' : 'Contacter sur WhatsApp'}
      className="fixed bottom-16 left-4 z-30 hidden items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366] px-4 py-3 text-xs font-extrabold text-[#0F0F0F] shadow-xl transition-transform duration-150 hover:scale-105 md:bottom-6 md:left-6 md:inline-flex"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
    </a>
  );
};
