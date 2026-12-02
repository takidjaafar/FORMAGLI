import {
  COMBO_OFFERS,
  CUSTOMER_REVIEWS,
  DELIVERY_CONFIG,
  MENU_ITEMS,
  RESTAURANT_INFO,
} from '../data/restaurantData';
import {
  MenuItem,
  OWNER_EMAIL,
  Review,
  SITE_CONFIG_LIMITS,
  SiteConfig,
} from '../types/menu';

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function emailToAdminId(email: string): string {
  return normalizeEmail(email).replace(/[^a-z0-9]/g, '_').slice(0, 128);
}

export function isOwnerEmail(email?: string | null): boolean {
  if (!email) return false;
  return normalizeEmail(email) === OWNER_EMAIL;
}

export function validateAdminInviteEmail(email: string): string | null {
  const normalized = normalizeEmail(email);
  if (normalized.length < 5 || normalized.length > SITE_CONFIG_LIMITS.adminEmailMax) {
    return 'يرجى إدخال بريد إلكتروني صحيح (بين 5 و 160 حرفاً)';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    return 'صيغة البريد الإلكتروني غير صحيحة (مثال: admin@gmail.com)';
  }
  return null;
}

export function getDefaultSiteConfig(): SiteConfig {
  return {
    brandAr: RESTAURANT_INFO.brandAr,
    brandFr: RESTAURANT_INFO.brandFr,
    whatsappNumber: RESTAURANT_INFO.whatsappNumber,
    displayPhone: RESTAURANT_INFO.displayPhone,
    addressAr: RESTAURANT_INFO.addressAr,
    addressFr: RESTAURANT_INFO.addressFr,
    coordinatesDisplay: RESTAURANT_INFO.coordinatesDisplay,
    googleMapsUrl: RESTAURANT_INFO.googleMapsUrl,
    googleMapsEmbedUrl: RESTAURANT_INFO.googleMapsEmbedUrl,
    googleReviewsUrl: RESTAURANT_INFO.googleReviewsUrl,
    heroImage: RESTAURANT_INFO.heroImage,
    heroTitleAr: 'كسرة محشية على أصولها..',
    heroTitleHighlightAr: 'غارقة في الفرماج!',
    heroTitleFr: 'L’authentique Kesra Farcie..',
    heroTitleHighlightFr: 'noyée dans le fromage !',
    heroSubtitleAr: 'كسرة على أصولها، فرماج يذوب، توصيل سريع في باب الزوار.',
    heroSubtitleFr: 'Kesra authentique, fromage fondant, livraison rapide à Bab Ezzouar.',
    openHourSatThu: 11,
    openHourFri: 14,
    hoursSatThuTime: RESTAURANT_INFO.hours[0].time.ar,
    hoursFriTime: RESTAURANT_INFO.hours[1].time.ar,
    social: {
      instagram: RESTAURANT_INFO.social.instagram,
      facebook: RESTAURANT_INFO.social.facebook,
      tiktok: RESTAURANT_INFO.social.tiktok,
    },
    delivery: {
      deliveryFeeDzd: DELIVERY_CONFIG.deliveryFeeDzd,
      freeDeliveryThresholdDzd: DELIVERY_CONFIG.freeDeliveryThresholdDzd,
      minOrderDzd: DELIVERY_CONFIG.minOrderDzd,
      estimatedTimeAr: DELIVERY_CONFIG.estimatedTime.ar,
      estimatedTimeFr: DELIVERY_CONFIG.estimatedTime.fr,
      zonesAr: DELIVERY_CONFIG.zones.ar,
      zonesFr: DELIVERY_CONFIG.zones.fr,
    },
    menuItems: MENU_ITEMS.map((item) => ({
      ...item,
      name: { ...item.name },
      description: { ...item.description },
      ...(item.tag ? { tag: { ...item.tag } } : {}),
      available: item.available !== false,
    })),
    comboOffers: COMBO_OFFERS.map((combo) => ({
      ...combo,
      name: { ...combo.name },
      description: { ...combo.description },
      ...(combo.tag ? { tag: { ...combo.tag } } : {}),
      available: combo.available !== false,
    })),
    reviews: CUSTOMER_REVIEWS.map((review) => ({
      ...review,
      author: { ...review.author },
      neighborhood: { ...review.neighborhood },
      quote: { ...review.quote },
      orderedItem: { ...review.orderedItem },
    })),
  };
}

export function mergeRemoteSiteConfig(
  remote: Partial<SiteConfig> | null | undefined
): SiteConfig {
  const defaults = getDefaultSiteConfig();
  if (!remote) return defaults;

  return {
    ...defaults,
    ...remote,
    social: {
      ...defaults.social,
      ...(remote.social ?? {}),
    },
    delivery: {
      ...defaults.delivery,
      ...(remote.delivery ?? {}),
    },
    menuItems:
      Array.isArray(remote.menuItems) && remote.menuItems.length > 0
        ? remote.menuItems
        : defaults.menuItems,
    comboOffers:
      Array.isArray(remote.comboOffers) && remote.comboOffers.length > 0
        ? remote.comboOffers
        : defaults.comboOffers,
    reviews:
      Array.isArray(remote.reviews) && remote.reviews.length > 0
        ? remote.reviews
        : defaults.reviews,
  };
}

function clampString(val: string, max: number, fallback: string): string {
  const trimmed = val.trim();
  if (!trimmed) return fallback.slice(0, max);
  return trimmed.slice(0, max);
}

function clampNumber(val: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(val)) return fallback;
  return Math.min(max, Math.max(min, Math.round(val)));
}

function sanitizeMenuItem(item: MenuItem, index: number): MenuItem {
  const safeId =
    item.id
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 80) || `item-${index + 1}`;
  const cleanTagAr = item.tag?.ar?.trim().slice(0, 40) ?? '';
  const cleanTagFr = item.tag?.fr?.trim().slice(0, 40) ?? '';
  const cleanImage = item.image?.trim().slice(0, SITE_CONFIG_LIMITS.embedUrlMax) ?? '';

  return {
    id: safeId,
    category: item.category,
    name: {
      ar: clampString(item.name.ar, 120, 'صنف جديد'),
      fr: clampString(item.name.fr, 120, 'Nouvel article'),
    },
    description: {
      ar: clampString(item.description.ar, 320, 'وصف الطبق'),
      fr: clampString(item.description.fr, 320, 'Description du plat'),
    },
    priceDzd: clampNumber(item.priceDzd, 0, 100000, 500),
    ...(cleanImage ? { image: cleanImage } : {}),
    ...(item.visualType ? { visualType: item.visualType } : {}),
    ...(cleanTagAr || cleanTagFr
      ? { tag: { ar: cleanTagAr || cleanTagFr, fr: cleanTagFr || cleanTagAr } }
      : {}),
    isSignature: Boolean(item.isSignature),
    available: item.available !== false,
  };
}

function sanitizeReview(review: Review, index: number): Review {
  const safeId =
    review.id
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 80) || `rev-${index + 1}`;

  return {
    id: safeId,
    author: {
      ar: clampString(review.author.ar, 60, 'زبون فرمجلي'),
      fr: clampString(review.author.fr, 60, 'Client Fromageli'),
    },
    neighborhood: {
      ar: clampString(review.neighborhood.ar, 80, 'باب الزوار، الجزائر العاصمة'),
      fr: clampString(review.neighborhood.fr, 80, 'Bab Ezzouar, Alger'),
    },
    rating: clampNumber(review.rating, 1, 5, 5),
    quote: {
      ar: clampString(review.quote.ar, 300, 'خدمة ممتازة وطعم رائع.'),
      fr: clampString(review.quote.fr, 300, 'Excellent service et goût authentique.'),
    },
    orderedItem: {
      ar: clampString(review.orderedItem.ar, 100, 'كسرة محشية'),
      fr: clampString(review.orderedItem.fr, 100, 'Kesra Farcie'),
    },
  };
}

export function sanitizeSiteConfigForFirestore(
  config: SiteConfig,
  uid: string,
  email: string
): Omit<SiteConfig, never> & { updatedByUid: string; updatedByEmail: string } {
  const defaults = getDefaultSiteConfig();
  const digitsOnlyWhatsapp = config.whatsappNumber.replace(/\D/g, '').slice(0, SITE_CONFIG_LIMITS.whatsappMax);

  return {
    brandAr: clampString(config.brandAr, SITE_CONFIG_LIMITS.brandMax, defaults.brandAr),
    brandFr: clampString(config.brandFr, SITE_CONFIG_LIMITS.brandMax, defaults.brandFr),
    whatsappNumber:
      digitsOnlyWhatsapp.length >= 8 ? digitsOnlyWhatsapp : defaults.whatsappNumber,
    displayPhone: clampString(
      config.displayPhone,
      SITE_CONFIG_LIMITS.displayPhoneMax,
      defaults.displayPhone
    ),
    addressAr: clampString(config.addressAr, SITE_CONFIG_LIMITS.addressMax, defaults.addressAr),
    addressFr: clampString(config.addressFr, SITE_CONFIG_LIMITS.addressMax, defaults.addressFr),
    coordinatesDisplay: clampString(
      config.coordinatesDisplay,
      SITE_CONFIG_LIMITS.coordinatesMax,
      defaults.coordinatesDisplay
    ),
    googleMapsUrl: clampString(
      config.googleMapsUrl,
      SITE_CONFIG_LIMITS.urlMax,
      defaults.googleMapsUrl
    ),
    googleMapsEmbedUrl: clampString(
      config.googleMapsEmbedUrl,
      SITE_CONFIG_LIMITS.embedUrlMax,
      defaults.googleMapsEmbedUrl
    ),
    googleReviewsUrl: config.googleReviewsUrl.trim().slice(0, SITE_CONFIG_LIMITS.urlMax),
    heroImage: clampString(
      config.heroImage,
      SITE_CONFIG_LIMITS.embedUrlMax,
      defaults.heroImage
    ),
    heroTitleAr: clampString(
      config.heroTitleAr,
      SITE_CONFIG_LIMITS.heroTitleMax,
      defaults.heroTitleAr
    ),
    heroTitleHighlightAr: clampString(
      config.heroTitleHighlightAr,
      SITE_CONFIG_LIMITS.heroHighlightMax,
      defaults.heroTitleHighlightAr
    ),
    heroTitleFr: clampString(
      config.heroTitleFr,
      SITE_CONFIG_LIMITS.heroTitleMax,
      defaults.heroTitleFr
    ),
    heroTitleHighlightFr: clampString(
      config.heroTitleHighlightFr,
      SITE_CONFIG_LIMITS.heroHighlightMax,
      defaults.heroTitleHighlightFr
    ),
    heroSubtitleAr: clampString(
      config.heroSubtitleAr,
      SITE_CONFIG_LIMITS.heroSubtitleMax,
      defaults.heroSubtitleAr
    ),
    heroSubtitleFr: clampString(
      config.heroSubtitleFr,
      SITE_CONFIG_LIMITS.heroSubtitleMax,
      defaults.heroSubtitleFr
    ),
    openHourSatThu: clampNumber(config.openHourSatThu, 0, 23, 11),
    openHourFri: clampNumber(config.openHourFri, 0, 23, 14),
    hoursSatThuTime: clampString(
      config.hoursSatThuTime,
      SITE_CONFIG_LIMITS.hoursTimeMax,
      defaults.hoursSatThuTime
    ),
    hoursFriTime: clampString(
      config.hoursFriTime,
      SITE_CONFIG_LIMITS.hoursTimeMax,
      defaults.hoursFriTime
    ),
    social: {
      instagram: config.social.instagram.trim().slice(0, SITE_CONFIG_LIMITS.socialUrlMax),
      facebook: config.social.facebook.trim().slice(0, SITE_CONFIG_LIMITS.socialUrlMax),
      tiktok: config.social.tiktok.trim().slice(0, SITE_CONFIG_LIMITS.socialUrlMax),
    },
    delivery: {
      deliveryFeeDzd: clampNumber(config.delivery.deliveryFeeDzd, 0, 10000, 200),
      freeDeliveryThresholdDzd: clampNumber(
        config.delivery.freeDeliveryThresholdDzd,
        0,
        50000,
        2500
      ),
      minOrderDzd: clampNumber(config.delivery.minOrderDzd, 0, 20000, 600),
      estimatedTimeAr: clampString(
        config.delivery.estimatedTimeAr,
        SITE_CONFIG_LIMITS.estimatedTimeMax,
        defaults.delivery.estimatedTimeAr
      ),
      estimatedTimeFr: clampString(
        config.delivery.estimatedTimeFr,
        SITE_CONFIG_LIMITS.estimatedTimeMax,
        defaults.delivery.estimatedTimeFr
      ),
      zonesAr: clampString(
        config.delivery.zonesAr,
        SITE_CONFIG_LIMITS.zonesMax,
        defaults.delivery.zonesAr
      ),
      zonesFr: clampString(
        config.delivery.zonesFr,
        SITE_CONFIG_LIMITS.zonesMax,
        defaults.delivery.zonesFr
      ),
    },
    menuItems: config.menuItems
      .slice(0, SITE_CONFIG_LIMITS.menuItemsMax)
      .map(sanitizeMenuItem),
    comboOffers: config.comboOffers
      .slice(0, SITE_CONFIG_LIMITS.comboOffersMax)
      .map(sanitizeMenuItem),
    reviews: config.reviews
      .slice(0, SITE_CONFIG_LIMITS.reviewsMax)
      .map(sanitizeReview),
    updatedByUid: uid.slice(0, 128),
    updatedByEmail: normalizeEmail(email).slice(0, SITE_CONFIG_LIMITS.adminEmailMax),
  };
}
