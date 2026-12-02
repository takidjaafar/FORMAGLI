export type Language = 'ar' | 'fr';

export type MenuCategory = 'all' | 'kesra' | 'sandwich' | 'extras';

export type FulfillmentType = 'pickup' | 'delivery';

export type AdminRole = 'owner' | 'admin';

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
  available?: boolean;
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

export interface DeliverySettings {
  deliveryFeeDzd: number;
  freeDeliveryThresholdDzd: number;
  minOrderDzd: number;
  estimatedTimeAr: string;
  estimatedTimeFr: string;
  zonesAr: string;
  zonesFr: string;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  tiktok: string;
}

export interface SiteConfig {
  brandAr: string;
  brandFr: string;
  whatsappNumber: string;
  displayPhone: string;
  addressAr: string;
  addressFr: string;
  coordinatesDisplay: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  googleReviewsUrl: string;
  heroImage: string;
  heroTitleAr: string;
  heroTitleHighlightAr: string;
  heroTitleFr: string;
  heroTitleHighlightFr: string;
  heroSubtitleAr: string;
  heroSubtitleFr: string;
  openHourSatThu: number;
  openHourFri: number;
  hoursSatThuTime: string;
  hoursFriTime: string;
  social: SocialLinks;
  delivery: DeliverySettings;
  menuItems: MenuItem[];
  comboOffers: MenuItem[];
  reviews: Review[];
}

export interface AdminMember {
  id: string;
  email: string;
  displayName: string;
  role: AdminRole;
  active: boolean;
  addedByUid: string;
  addedByEmail: string;
}

export const OWNER_EMAIL = '252534162312@univ-constantine3.dz';

export const SITE_CONFIG_LIMITS = {
  brandMax: 60,
  whatsappMax: 20,
  displayPhoneMax: 30,
  addressMax: 140,
  coordinatesMax: 60,
  urlMax: 400,
  embedUrlMax: 500,
  heroTitleMax: 140,
  heroHighlightMax: 80,
  heroSubtitleMax: 220,
  hoursTimeMax: 40,
  socialUrlMax: 300,
  estimatedTimeMax: 60,
  zonesMax: 300,
  menuItemsMax: 60,
  comboOffersMax: 20,
  reviewsMax: 12,
  adminEmailMax: 160,
  adminDisplayNameMax: 80,
} as const;
