import { DELIVERY_CONFIG } from '../data/restaurantData';
import {
  CartItem,
  CartTotals,
  CustomerOrderForm,
  FulfillmentType,
  Language,
  MenuCategory,
  MenuItem,
  OrderValidationErrors,
} from '../types/menu';

export const DELIVERY_FEE_DZD = DELIVERY_CONFIG.deliveryFeeDzd;
export const FREE_DELIVERY_THRESHOLD_DZD = DELIVERY_CONFIG.freeDeliveryThresholdDzd;
export const MIN_ORDER_DZD = DELIVERY_CONFIG.minOrderDzd;

export function getRestaurantOpenStatus(
  now: Date = new Date(),
  openHours?: { openHourSatThu?: number; openHourFri?: number }
): {
  isOpen: boolean;
  nextOpenText: { ar: string; fr: string };
} {
  const day = now.getDay(); // 0 = Sun, 5 = Fri, 6 = Sat
  const hour = now.getHours();
  const isFriday = day === 5;
  const satThuHour = openHours?.openHourSatThu ?? 0;
  const friHour = openHours?.openHourFri ?? 0;
  const openHour = isFriday ? friHour : satThuHour;
  const formattedHour = `${String(openHour).padStart(2, '0')}:00`;

  // Open from openHour:00 until 00:00 (23:59); 0 means open 24/7
  const isOpen = hour >= openHour && hour < 24;

  const nextOpenText = isFriday
    ? { ar: `يفتح الجمعة الساعة ${formattedHour}`, fr: `Ouvre vendredi à ${formattedHour}` }
    : { ar: `يفتح اليوم الساعة ${formattedHour}`, fr: `Ouvre à ${formattedHour}` };

  return { isOpen, nextOpenText };
}

export function filterMenuItems(items: MenuItem[], category: MenuCategory): MenuItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function addToCart(cart: CartItem[], item: MenuItem): CartItem[] {
  const existingIndex = cart.findIndex((entry) => entry.item.id === item.id);
  if (existingIndex === -1) {
    return [...cart, { item, quantity: 1, note: '' }];
  }
  return cart.map((entry, idx) =>
    idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry
  );
}

export function updateCartQuantity(cart: CartItem[], itemId: string, delta: number): CartItem[] {
  return cart
    .map((entry) =>
      entry.item.id === itemId ? { ...entry, quantity: entry.quantity + delta } : entry
    )
    .filter((entry) => entry.quantity > 0);
}

export function updateCartNote(cart: CartItem[], itemId: string, note: string): CartItem[] {
  return cart.map((entry) => (entry.item.id === itemId ? { ...entry, note } : entry));
}

export function removeFromCart(cart: CartItem[], itemId: string): CartItem[] {
  return cart.filter((entry) => entry.item.id !== itemId);
}

export function calculateCartTotals(
  cart: CartItem[],
  fulfillmentType: FulfillmentType,
  deliveryOverrides?: {
    deliveryFeeDzd?: number;
    freeDeliveryThresholdDzd?: number;
    minOrderDzd?: number;
  }
): CartTotals {
  const fee = deliveryOverrides?.deliveryFeeDzd ?? DELIVERY_FEE_DZD;
  const freeThreshold =
    deliveryOverrides?.freeDeliveryThresholdDzd ?? FREE_DELIVERY_THRESHOLD_DZD;
  const minOrder = deliveryOverrides?.minOrderDzd ?? MIN_ORDER_DZD;

  const itemCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotalDzd = cart.reduce((sum, entry) => sum + entry.item.priceDzd * entry.quantity, 0);

  let deliveryFeeDzd = 0;
  if (fulfillmentType === 'delivery' && subtotalDzd > 0 && subtotalDzd < freeThreshold) {
    deliveryFeeDzd = fee;
  }

  const belowMinimumOrder =
    fulfillmentType === 'delivery' && subtotalDzd > 0 && subtotalDzd < minOrder;

  return {
    itemCount,
    subtotalDzd,
    deliveryFeeDzd,
    totalDzd: subtotalDzd + deliveryFeeDzd,
    freeDeliveryThresholdDzd: freeThreshold,
    minOrderDzd: minOrder,
    belowMinimumOrder,
  };
}

export function validateOrderForm(
  form: CustomerOrderForm,
  lang: Language
): OrderValidationErrors {
  const errors: OrderValidationErrors = {};
  const trimmedName = form.customerName.trim();
  const cleanPhone = form.phone.replace(/[\s\-().]/g, '');
  const trimmedAddress = form.address.trim();

  if (trimmedName.length < 2) {
    errors.customerName =
      lang === 'ar' ? 'يرجى إدخال الاسم الكامل' : 'Veuillez entrer votre nom complet';
  }

  if (!/^(?:\+?213|0)?[567]\d{8}$/.test(cleanPhone) && !/^\d{9,13}$/.test(cleanPhone)) {
    errors.phone =
      lang === 'ar'
        ? 'يرجى إدخال رقم هاتف جزائري صحيح (مثال: 0672690470)'
        : 'Numéro de téléphone invalide (ex: 0672690470)';
  }

  if (form.fulfillmentType === 'delivery' && trimmedAddress.length < 5) {
    errors.address =
      lang === 'ar'
        ? 'يرجى إدخال عنوان التوصيل في باب الزوار أو الجزائر العاصمة بالتفصيل'
        : 'Veuillez préciser votre adresse de livraison à Bab Ezzouar / Alger';
  }

  return errors;
}

export function formatWhatsAppReceipt(
  cart: CartItem[],
  form: CustomerOrderForm,
  totals: CartTotals,
  lang: Language
): string {
  const currency = lang === 'ar' ? 'دج' : 'DZD';
  const header =
    lang === 'ar'
      ? '🧀 *طلب جديد — مطعم فرمجلي (Fromageli)*'
      : '🧀 *Nouvelle Commande — Fromageli (Bab Ezzouar)*';

  const lines: string[] = [header, '--------------------------------'];

  for (const entry of cart) {
    const itemName = entry.item.name[lang];
    const lineTotal = entry.item.priceDzd * entry.quantity;
    lines.push(`• ${entry.quantity}× ${itemName} — ${lineTotal} ${currency}`);
    if (entry.note.trim()) {
      const noteLabel = lang === 'ar' ? 'ملاحظة' : 'Note';
      lines.push(`  _${noteLabel}: ${entry.note.trim()}_`);
    }
  }

  lines.push('--------------------------------');

  const fulfillmentLabel =
    form.fulfillmentType === 'delivery'
      ? lang === 'ar'
        ? 'توصيل للمنزل (باب الزوار، الجزائر)'
        : 'Livraison à domicile (Bab Ezzouar, Alger)'
      : lang === 'ar'
        ? 'استلام من المحل (مجاني)'
        : 'Retrait sur place (Gratuit)';

  if (lang === 'ar') {
    lines.push(`المجموع الفرعي: ${totals.subtotalDzd} ${currency}`);
    if (form.fulfillmentType === 'delivery') {
      lines.push(
        `رسوم التوصيل: ${totals.deliveryFeeDzd === 0 ? 'مجاني' : `${totals.deliveryFeeDzd} ${currency}`}`
      );
    }
    lines.push(`*الإجمالي للدفع: ${totals.totalDzd} ${currency}*`);
    lines.push('');
    lines.push(`طريقة الاستلام: ${fulfillmentLabel}`);
    lines.push(`الاسم: ${form.customerName.trim()}`);
    lines.push(`الهاتف: ${form.phone.trim()}`);
    if (form.fulfillmentType === 'delivery') {
      lines.push(`العنوان: ${form.address.trim()}`);
    }
  } else {
    lines.push(`Sous-total : ${totals.subtotalDzd} ${currency}`);
    if (form.fulfillmentType === 'delivery') {
      lines.push(
        `Livraison : ${totals.deliveryFeeDzd === 0 ? 'Gratuite' : `${totals.deliveryFeeDzd} ${currency}`}`
      );
    }
    lines.push(`*Total à payer : ${totals.totalDzd} ${currency}*`);
    lines.push('');
    lines.push(`Mode : ${fulfillmentLabel}`);
    lines.push(`Client : ${form.customerName.trim()}`);
    lines.push(`Téléphone : ${form.phone.trim()}`);
    if (form.fulfillmentType === 'delivery') {
      lines.push(`Adresse : ${form.address.trim()}`);
    }
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneNumber: string, message?: string): string {
  const sanitizedPhone = phoneNumber.replace(/\D/g, '');
  if (!message) {
    return `https://wa.me/${sanitizedPhone}`;
  }
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}
