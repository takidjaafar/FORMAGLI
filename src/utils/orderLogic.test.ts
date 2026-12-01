import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/restaurantData';
import {
  addToCart,
  buildWhatsAppUrl,
  calculateCartTotals,
  DELIVERY_FEE_DZD,
  filterMenuItems,
  formatWhatsAppReceipt,
  getRestaurantOpenStatus,
  MIN_ORDER_DZD,
  removeFromCart,
  updateCartNote,
  updateCartQuantity,
  validateOrderForm,
} from './orderLogic';

test('getRestaurantOpenStatus reflects Sat-Thu 11:00-00:00 and Fri 14:00-00:00 schedule', () => {
  // Monday at 10:30 -> closed
  assert.equal(getRestaurantOpenStatus(new Date(2026, 11, 7, 10, 30)).isOpen, false);
  // Monday at 11:00 -> open
  assert.equal(getRestaurantOpenStatus(new Date(2026, 11, 7, 11, 0)).isOpen, true);
  // Friday at 13:30 -> closed
  assert.equal(getRestaurantOpenStatus(new Date(2026, 11, 4, 13, 30)).isOpen, false);
  // Friday at 14:15 -> open
  assert.equal(getRestaurantOpenStatus(new Date(2026, 11, 4, 14, 15)).isOpen, true);
});

test('filterMenuItems returns all items for all and filters specific categories', () => {
  const all = filterMenuItems(MENU_ITEMS, 'all');
  assert.equal(all.length, MENU_ITEMS.length);

  const kesras = filterMenuItems(MENU_ITEMS, 'kesra');
  assert.ok(kesras.length >= 3);
  assert.ok(kesras.every((i) => i.category === 'kesra'));

  const sandwiches = filterMenuItems(MENU_ITEMS, 'sandwich');
  assert.ok(sandwiches.length >= 2);
  assert.ok(sandwiches.every((i) => i.category === 'sandwich'));
});

test('every menu item has a unique non-duplicated image path', () => {
  const images = MENU_ITEMS.map((item) => item.image).filter(Boolean);
  const uniqueImages = new Set(images);
  assert.equal(images.length, MENU_ITEMS.length);
  assert.equal(uniqueImages.size, images.length);
});

test('cart operations add, increment, decrement, note, and remove cleanly', () => {
  const item = MENU_ITEMS[0];
  let cart = addToCart([], item);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addToCart(cart, item);
  assert.equal(cart[0].quantity, 2);

  cart = updateCartNote(cart, item.id, 'زيادة فرماج');
  assert.equal(cart[0].note, 'زيادة فرماج');

  cart = updateCartQuantity(cart, item.id, -1);
  assert.equal(cart[0].quantity, 1);

  cart = updateCartQuantity(cart, item.id, -1);
  assert.equal(cart.length, 0);

  cart = addToCart([], item);
  cart = removeFromCart(cart, item.id);
  assert.equal(cart.length, 0);
});

test('calculateCartTotals computes pickup vs delivery fees, minimum order, and free threshold', () => {
  const kesra = MENU_ITEMS[0]; // 650 DZD (>= 600 min)
  const drink = MENU_ITEMS.find((i) => i.id === 'boisson-fraiche')!; // 120 DZD (< 600 min)

  const belowMinDelivery = calculateCartTotals(addToCart([], drink), 'delivery');
  assert.equal(belowMinDelivery.minOrderDzd, MIN_ORDER_DZD);
  assert.equal(belowMinDelivery.belowMinimumOrder, true);

  const belowMinPickup = calculateCartTotals(addToCart([], drink), 'pickup');
  assert.equal(belowMinPickup.belowMinimumOrder, false);

  const cart = addToCart([], kesra);
  const pickupTotals = calculateCartTotals(cart, 'pickup');
  assert.equal(pickupTotals.subtotalDzd, 650);
  assert.equal(pickupTotals.deliveryFeeDzd, 0);
  assert.equal(pickupTotals.totalDzd, 650);

  const deliveryTotals = calculateCartTotals(cart, 'delivery');
  assert.equal(deliveryTotals.deliveryFeeDzd, DELIVERY_FEE_DZD);
  assert.equal(deliveryTotals.totalDzd, 650 + DELIVERY_FEE_DZD);
  assert.equal(deliveryTotals.belowMinimumOrder, false);

  // 4 x 650 = 2600 >= 2500 free delivery threshold
  const largeCart = [{ item: kesra, quantity: 4, note: '' }];
  const freeDeliveryTotals = calculateCartTotals(largeCart, 'delivery');
  assert.equal(freeDeliveryTotals.subtotalDzd, 2600);
  assert.equal(freeDeliveryTotals.deliveryFeeDzd, 0);
  assert.equal(freeDeliveryTotals.totalDzd, 2600);
});

test('validateOrderForm enforces name, phone, and address on delivery', () => {
  const invalidDelivery = validateOrderForm(
    {
      customerName: 'A',
      phone: '123',
      address: '',
      fulfillmentType: 'delivery',
    },
    'ar'
  );
  assert.ok(invalidDelivery.customerName);
  assert.ok(invalidDelivery.phone);
  assert.ok(invalidDelivery.address);

  const validPickup = validateOrderForm(
    {
      customerName: 'أمين بوزيدي',
      phone: '0672690470',
      address: '',
      fulfillmentType: 'pickup',
    },
    'ar'
  );
  assert.deepEqual(validPickup, {});

  const validDelivery = validateOrderForm(
    {
      customerName: 'Sara Makhloufi',
      phone: '+213672690470',
      address: 'Bab Ezzouar, Alger (16042)',
      fulfillmentType: 'delivery',
    },
    'fr'
  );
  assert.deepEqual(validDelivery, {});
});

test('formatWhatsAppReceipt & buildWhatsAppUrl generate valid itemized WhatsApp payload', () => {
  const item = MENU_ITEMS[0];
  const cart = [{ item, quantity: 2, note: 'بدون بصل' }];
  const form = {
    customerName: 'ياسين',
    phone: '0672690470',
    address: 'باب الزوار، الجزائر العاصمة',
    fulfillmentType: 'delivery' as const,
  };
  const totals = calculateCartTotals(cart, form.fulfillmentType);

  const arReceipt = formatWhatsAppReceipt(cart, form, totals, 'ar');
  assert.match(arReceipt, /2× كسرة لحم مفروم و 3 أجبان/);
  assert.match(arReceipt, /بدون بصل/);
  assert.match(arReceipt, /1500 دج/);

  const frReceipt = formatWhatsAppReceipt(cart, form, totals, 'fr');
  assert.match(frReceipt, /2× Kesra Viande Hachée & 3 Fromages/);
  assert.match(frReceipt, /1500 DZD/);

  const url = buildWhatsAppUrl('+213 672 69 04 70', arReceipt);
  assert.ok(url.startsWith('https://wa.me/213672690470?text='));
});
