import test from 'node:test';
import assert from 'node:assert/strict';
import { businessConfig } from '../businessConfig';
import { RICE_PRODUCTS, getPriceTypeLabel } from '../data/products';
import {
  calculatePackagePrice,
  filterAndSortProducts,
  formatRupiah,
} from './catalog';
import {
  buildWhatsAppInquiryMessage,
  buildWhatsAppUrl,
  calculateOrderTotal,
  sanitizePhoneNumber,
  validateInquiryForm,
} from './order';

test('businessConfig sets official Malang service area and WhatsApp 085190861712 without email', () => {
  assert.equal(businessConfig.whatsapp.localNumber, '085190861712');
  assert.equal(businessConfig.whatsapp.internationalNumber, '6285190861712');
  assert.equal(businessConfig.whatsapp.baseUrl, 'https://wa.me/6285190861712');
  assert.deepEqual(businessConfig.serviceArea.coverageAreas, [
    'Kota Malang',
    'Kabupaten Malang',
  ]);
  assert.equal('email' in businessConfig, false);
});

test('calculatePackagePrice multiplies pricePerKg by selected 5kg or 10kg weight', () => {
  assert.equal(calculatePackagePrice(16500, 5), 82500);
  assert.equal(calculatePackagePrice(16500, 10), 165000);
  assert.equal(calculatePackagePrice(16750, 5), 83750);
  assert.equal(calculatePackagePrice(16900, 5), 84500);
  assert.equal(calculatePackagePrice(17450, 5), 87250);
  assert.equal(calculatePackagePrice(17450, 10), 174500);
});

test('priceType labels differentiate market_estimate and confirmed_selling_price', () => {
  assert.equal(getPriceTypeLabel('market_estimate'), 'Estimasi Harga Pasar');
  assert.equal(getPriceTypeLabel('confirmed_selling_price'), 'Harga Produk');
});

test('filterAndSortProducts filters by Beras Medium / Beras Super and sorts by pricePerKg', () => {
  const medium = filterAndSortProducts(RICE_PRODUCTS, {
    category: 'Beras Medium',
    query: '',
    sort: 'default',
  });
  assert.equal(medium.length, 2);

  const superAsc = filterAndSortProducts(RICE_PRODUCTS, {
    category: 'Beras Super',
    query: '',
    sort: 'price-asc',
  });
  assert.equal(superAsc.length, 2);
  assert.ok(superAsc[0]!.pricePerKg <= superAsc[1]!.pricePerKg);
});

test('formatRupiah and sanitizePhoneNumber format Indonesian currency and 62 numbers cleanly', () => {
  assert.equal(formatRupiah(17450), 'Rp17.450');
  assert.equal(sanitizePhoneNumber('085190861712'), '6285190861712');
  assert.equal(sanitizePhoneNumber('0851-9086-1712'), '6285190861712');
});

test('validateInquiryForm validates Malang address and customer contact', () => {
  const invalid = validateInquiryForm({
    customerName: 'A',
    customerWhatsapp: '123',
    deliveryAddress: 'Mlg',
    quantityBags: 1,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.customerName);
  assert.ok(invalid.errors.customerWhatsapp);
  assert.ok(invalid.errors.deliveryAddress);

  const valid = validateInquiryForm({
    customerName: 'Budi Santoso',
    customerWhatsapp: '085190861712',
    deliveryAddress: 'Jl. Soekarno Hatta No. 12, Lowokwaru, Kota Malang',
    quantityBags: 2,
  });
  assert.equal(valid.valid, true);
});

test('buildWhatsAppInquiryMessage and buildWhatsAppUrl match Requirement C template', () => {
  const msg = buildWhatsAppInquiryMessage({
    productName: 'Beras Super I',
    weightKg: 5,
    quantityBags: 2,
    pricePerKg: 17450,
    priceType: 'market_estimate',
    region: 'Kota Malang',
  });

  assert.ok(msg.includes('Halo TaniBeras, saya ingin menanyakan harga produk.'));
  assert.ok(msg.includes('Produk: Beras Super I'));
  assert.ok(msg.includes('Berat: 5 Kg'));
  assert.ok(msg.includes('Jumlah: 2 Karung'));
  assert.ok(msg.includes('Estimasi Harga: Rp87.250/karung'));
  assert.ok(msg.includes('Apakah produk tersedia?'));
  assert.ok(
    msg.includes(
      'Mohon informasi harga terbaru dan biaya pengiriman untuk wilayah Malang.'
    )
  );

  const url = buildWhatsAppUrl(businessConfig.whatsapp.internationalNumber, msg);
  assert.ok(url.startsWith('https://wa.me/6285190861712?text='));
  assert.equal(calculateOrderTotal(17450, 5, 2), 174500);
});
