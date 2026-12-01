export type Language = 'ar' | 'fr';

export type MenuCategory = 'all' | 'kesra' | 'sandwich' | 'extras';

export type FulfillmentType = 'pickup' | 'delivery';

export interface BilingualText {
  ar: string;
  fr: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  name: BilingualText;
  description: BilingualText;
  priceDzd: number;
  image?: string;
  visualType?: 'combo-duo' | 'combo-famille';
  tag?: BilingualText;
  isSignature?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  note: string;
}

export interface CustomerOrderForm {
  customerName: string;
  phone: string;
  address: string;
  fulfillmentType: FulfillmentType;
}

export interface OrderValidationErrors {
  customerName?: string;
  phone?: string;
  address?: string;
}

export interface CartTotals {
  itemCount: number;
  subtotalDzd: number;
  deliveryFeeDzd: number;
  totalDzd: number;
  freeDeliveryThresholdDzd: number;
  minOrderDzd: number;
  belowMinimumOrder: boolean;
}

export interface Review {
  id: string;
  author: BilingualText;
  neighborhood: BilingualText;
  rating: number;
  quote: BilingualText;
  orderedItem: BilingualText;
}
