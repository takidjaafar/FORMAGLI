import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MENU_ITEMS } from '../data/restaurantData';
import {
  addToCart,
  buildWhatsAppUrl,
  calculateCartTotals,
  filterMenuItems,
  formatWhatsAppReceipt,
  getRestaurantOpenStatus,
  removeFromCart,
  updateCartNote,
  updateCartQuantity,
  validateOrderForm,
} from './orderLogic';
import {
  emailToAdminId,
  getDefaultSiteConfig,
  isOwnerEmail,
  mergeRemoteSiteConfig,
  sanitizeSiteConfigForFirestore,
  validateAdminInviteEmail,
} from './siteConfigLogic';

test('getRestaurantOpenStatus defaults to 24/7 and honors custom admin hours', () => {
  // Default 24/7 schedule is open at all hours including late night & Friday morning
  const lateNight = new Date('2026-05-02T03:15:00');
  const satMorning = new Date('2026-05-02T10:30:00');
  const friEarly = new Date('2026-05-01T13:30:00');
  assert.equal(getRestaurantOpenStatus(lateNight).isOpen, true);
  assert.equal(getRestaurantOpenStatus(satMorning).isOpen, true);
  assert.equal(getRestaurantOpenStatus(friEarly).isOpen, true);

  // Custom opening hours override from Admin Dashboard
  assert.equal(
    getRestaurantOpenStatus(satMorning, { openHourSatThu: 11, openHourFri: 14 }).isOpen,
    false
  );
  assert.equal(
    getRestaurantOpenStatus(friEarly, { openHourSatThu: 11, openHourFri: 14 }).isOpen,
    false
  );
  const satOpen = new Date('2026-05-02T11:05:00');
  const friOpen = new Date('2026-05-01T14:15:00');
  assert.equal(
    getRestaurantOpenStatus(satOpen, { openHourSatThu: 11, openHourFri: 14 }).isOpen,
    true
  );
  assert.equal(
    getRestaurantOpenStatus(friOpen, { openHourSatThu: 11, openHourFri: 14 }).isOpen,
    true
  );
});

test('filterMenuItems returns all items for all and filters specific categories', () => {
  assert.equal(filterMenuItems(MENU_ITEMS, 'all').length, MENU_ITEMS.length);
  assert.equal(
    filterMenuItems(MENU_ITEMS, 'kesra').every((item) => item.category === 'kesra'),
    true
  );
  assert.equal(
    filterMenuItems(MENU_ITEMS, 'sandwich').every((item) => item.category === 'sandwich'),
    true
  );
  assert.equal(
    filterMenuItems(MENU_ITEMS, 'extras').every((item) => item.category === 'extras'),
    true
  );
});

test('every menu item has a unique non-duplicated image path', () => {
  const imagePaths = MENU_ITEMS.map((item) => item.image).filter(Boolean);
  assert.equal(imagePaths.length, MENU_ITEMS.length);
  const uniquePaths = new Set(imagePaths);
  assert.equal(uniquePaths.size, MENU_ITEMS.length);
});

test('cart operations add, increment, decrement, note, and remove cleanly', () => {
  const kesra = MENU_ITEMS[0];
  let cart = addToCart([], kesra);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addToCart(cart, kesra);
  assert.equal(cart[0].quantity, 2);

  cart = updateCartNote(cart, kesra.id, 'بدون بصل');
  assert.equal(cart[0].note, 'بدون بصل');

  cart = updateCartQuantity(cart, kesra.id, -1);
  assert.equal(cart[0].quantity, 1);

  cart = updateCartQuantity(cart, kesra.id, -1);
  assert.equal(cart.length, 0);

  cart = addToCart(cart, kesra);
  cart = removeFromCart(cart, kesra.id);
  assert.equal(cart.length, 0);
});

test('calculateCartTotals computes pickup vs delivery fees, minimum order, and free threshold', () => {
  const drink = MENU_ITEMS.find((item) => item.id === 'boisson-fraiche')!;
  const kesra = MENU_ITEMS[0];

  // Single drink (120 DZD) on delivery triggers belowMinimumOrder warning
  const lowTotals = calculateCartTotals([{ item: drink, quantity: 1, note: '' }], 'delivery');
  assert.equal(lowTotals.belowMinimumOrder, true);
  assert.equal(lowTotals.minOrderDzd, 600);
  assert.equal(lowTotals.deliveryFeeDzd, 200);

  // Single kesra (650 DZD) meets min order and adds 200 DZD delivery
  const deliveryTotals = calculateCartTotals([{ item: kesra, quantity: 1, note: '' }], 'delivery');
  assert.equal(deliveryTotals.belowMinimumOrder, false);
  assert.equal(deliveryTotals.deliveryFeeDzd, 200);
  assert.equal(deliveryTotals.totalDzd, 850);

  // 4 kesras (2600 DZD) qualify for free delivery (>= 2500 DZD)
  const freeDeliveryTotals = calculateCartTotals(
    [{ item: kesra, quantity: 4, note: '' }],
    'delivery'
  );
  assert.equal(freeDeliveryTotals.deliveryFeeDzd, 0);
  assert.equal(freeDeliveryTotals.totalDzd, 2600);

  // Pickup is always free and never blocked by delivery min order
  const pickupTotals = calculateCartTotals([{ item: drink, quantity: 1, note: '' }], 'pickup');
  assert.equal(pickupTotals.deliveryFeeDzd, 0);
  assert.equal(pickupTotals.belowMinimumOrder, false);

  // Custom delivery config override from Admin Dashboard
  const customTotals = calculateCartTotals([{ item: kesra, quantity: 1, note: '' }], 'delivery', {
    deliveryFeeDzd: 300,
    freeDeliveryThresholdDzd: 3000,
    minOrderDzd: 700,
  });
  assert.equal(customTotals.deliveryFeeDzd, 300);
  assert.equal(customTotals.belowMinimumOrder, true);
});

test('validateOrderForm enforces name, phone, and address on delivery', () => {
  const invalidErrors = validateOrderForm(
    {
      customerName: 'A',
      phone: '123',
      address: '',
      fulfillmentType: 'delivery',
    },
    'ar'
  );
  assert.ok(invalidErrors.customerName);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.address);

  const validPickupErrors = validateOrderForm(
    {
      customerName: 'أمين بوزيدي',
      phone: '0672 69 04 70',
      address: '',
      fulfillmentType: 'pickup',
    },
    'ar'
  );
  assert.equal(Object.keys(validPickupErrors).length, 0);
});

test('formatWhatsAppReceipt & buildWhatsAppUrl generate valid itemized WhatsApp payload', () => {
  const kesra = MENU_ITEMS[0];
  const cart = [{ item: kesra, quantity: 2, note: 'زيادة فرماج' }];
  const form = {
    customerName: 'سارة منصوري',
    phone: '0672 69 04 70',
    address: 'باب الزوار، حي الصومام',
    fulfillmentType: 'delivery' as const,
  };
  const totals = calculateCartTotals(cart, form.fulfillmentType);
  const receipt = formatWhatsAppReceipt(cart, form, totals, 'ar');

  assert.match(receipt, /2× كسرة لحم مفروم و 3 أجبان/);
  assert.match(receipt, /زيادة فرماج/);
  assert.match(receipt, /1500 دج/);
  assert.match(receipt, /سارة منصوري/);

  const url = buildWhatsAppUrl('213672690470', receipt);
  assert.equal(url.startsWith('https://wa.me/213672690470?text='), true);
});

test('siteConfigLogic helpers sanitize payloads, map admin IDs, and recognize bootstrapped owner', () => {
  assert.equal(isOwnerEmail('252534162312@univ-constantine3.dz'), true);
  assert.equal(isOwnerEmail('  252534162312@UNIV-CONSTANTINE3.DZ '), true);
  assert.equal(isOwnerEmail('random@gmail.com'), false);

  assert.equal(emailToAdminId('Staff.One+Dz@Gmail.com'), 'staff_one_dz_gmail_com');
  assert.match(emailToAdminId('user@domain.dz'), /^[a-zA-Z0-9_-]+$/);

  assert.equal(validateAdminInviteEmail('bad-email') !== null, true);
  assert.equal(validateAdminInviteEmail('manager@gmail.com'), null);

  const defaults = getDefaultSiteConfig();
  const merged = mergeRemoteSiteConfig({ brandAr: 'فرمجلي برو' });
  assert.equal(merged.brandAr, 'فرمجلي برو');
  assert.equal(merged.menuItems.length, defaults.menuItems.length);

  // Verify blueprint key alignment and payload clamping
  const blueprint = JSON.parse(fs.readFileSync('firebase-blueprint.json', 'utf8'));
  const sanitized = sanitizeSiteConfigForFirestore(
    {
      ...defaults,
      brandAr: 'X'.repeat(200),
      whatsappNumber: '+213 672-69-04-70',
      openHourSatThu: 99,
      delivery: { ...defaults.delivery, deliveryFeeDzd: -50 },
    },
    'uid-owner-1',
    '252534162312@univ-constantine3.dz'
  );

  assert.equal(sanitized.brandAr.length, 60);
  assert.equal(sanitized.whatsappNumber, '213672690470');
  assert.equal(sanitized.openHourSatThu, 23);
  assert.equal(sanitized.delivery.deliveryFeeDzd, 0);

  const requiredKeys: string[] = blueprint.entities.SiteConfig.required;
  for (const key of requiredKeys) {
    if (key === 'updatedAt') continue; // injected via serverTimestamp() in service
    assert.equal(Object.prototype.hasOwnProperty.call(sanitized, key), true, `Missing key ${key}`);
  }
});
