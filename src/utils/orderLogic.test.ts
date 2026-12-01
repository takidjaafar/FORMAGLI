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
  removeFromCart,
  updateCartNote,
  updateCartQuantity,
  validateOrderForm,
} from './orderLogic';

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

test('calculateCartTotals computes pickup vs delivery fees and free delivery threshold', () => {
  const kesra = MENU_ITEMS[0]; // 650 DZD
  const cart = addToCart([], kesra);

  const pickupTotals = calculateCartTotals(cart, 'pickup');
  assert.equal(pickupTotals.subtotalDzd, 650);
  assert.equal(pickupTotals.deliveryFeeDzd, 0);
  assert.equal(pickupTotals.totalDzd, 650);

  const deliveryTotals = calculateCartTotals(cart, 'delivery');
  assert.equal(deliveryTotals.deliveryFeeDzd, DELIVERY_FEE_DZD);
  assert.equal(deliveryTotals.totalDzd, 650 + DELIVERY_FEE_DZD);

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
      phone: '0550123456',
      address: '',
      fulfillmentType: 'pickup',
    },
    'ar'
  );
  assert.deepEqual(validPickup, {});

  const validDelivery = validateOrderForm(
    {
      customerName: 'Sara Makhloufi',
      phone: '+213661234567',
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
    phone: '0770112233',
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

  const url = buildWhatsAppUrl('+213 550 12 34 56', arReceipt);
  assert.ok(url.startsWith('https://wa.me/213550123456?text='));
});
