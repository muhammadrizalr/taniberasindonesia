import { businessConfig } from '@/businessConfig';
import type { PriceType } from '@/data/products';
import { calculatePackagePrice, formatRupiah } from './catalog';

export type MalangRegion = 'Kota Malang' | 'Kabupaten Malang';

export interface ProductInquiryInput {
  productName: string;
  weightKg: number;
  quantityBags: number;
  pricePerKg: number;
  priceType: PriceType;
  region?: MalangRegion;
  customerName?: string;
  customerWhatsapp?: string;
  deliveryAddress?: string;
  notes?: string;
}

export interface OrderValidationResult {
  valid: boolean;
  errors: Partial<
    Record<'customerName' | 'customerWhatsapp' | 'deliveryAddress' | 'quantityBags', string>
  >;
}

export function sanitizePhoneNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/[^\d]/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

export function calculateOrderTotal(
  pricePerKg: number,
  weightKg: number,
  quantityBags: number
): number {
  const perBag = calculatePackagePrice(pricePerKg, weightKg);
  const safeQty = Number.isFinite(quantityBags)
    ? Math.max(1, Math.floor(quantityBags))
    : 1;
  return perBag * safeQty;
}

export function validateInquiryForm(input: {
  customerName: string;
  customerWhatsapp: string;
  deliveryAddress: string;
  quantityBags: number;
}): OrderValidationResult {
  const errors: OrderValidationResult['errors'] = {};

  if (!input.customerName.trim() || input.customerName.trim().length < 2) {
    errors.customerName = 'Mohon isi nama lengkap Anda (minimal 2 karakter).';
  }

  const normalizedWa = sanitizePhoneNumber(input.customerWhatsapp);
  if (normalizedWa.length < 10 || normalizedWa.length > 15) {
    errors.customerWhatsapp =
      'Masukkan nomor WhatsApp aktif yang valid (contoh: 085190861712).';
  }

  if (!input.deliveryAddress.trim() || input.deliveryAddress.trim().length < 6) {
    errors.deliveryAddress =
      'Mohon lengkapi alamat pengiriman di wilayah Malang (kelurahan/kecamatan).';
  }

  if (!Number.isFinite(input.quantityBags) || input.quantityBags < 1) {
    errors.quantityBags = 'Jumlah pesanan minimal 1 karung.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppInquiryMessage(input: ProductInquiryInput): string {
  const safeWeight = Number.isFinite(input.weightKg) && input.weightKg > 0 ? input.weightKg : 5;
  const safeQty =
    Number.isFinite(input.quantityBags) && input.quantityBags > 0
      ? Math.floor(input.quantityBags)
      : 1;
  const perBagPrice = calculatePackagePrice(input.pricePerKg, safeWeight);
  const priceHeading =
    input.priceType === 'confirmed_selling_price'
      ? 'Harga Produk'
      : 'Estimasi Harga';

  const lines = [
    businessConfig.whatsappMessageTemplate.intro,
    '',
    `Produk: ${input.productName}`,
    `Berat: ${safeWeight} Kg`,
    `Jumlah: ${safeQty} Karung`,
    `${priceHeading}: ${formatRupiah(perBagPrice)}/karung`,
  ];

  if (input.region) {
    lines.push(`Wilayah Malang: ${input.region}`);
  }
  if (input.customerName?.trim()) {
    lines.push(`Nama: ${input.customerName.trim()}`);
  }
  if (input.customerWhatsapp?.trim()) {
    lines.push(`Nomor WhatsApp: ${input.customerWhatsapp.trim()}`);
  }
  if (input.deliveryAddress?.trim()) {
    lines.push(`Alamat Pengiriman: ${input.deliveryAddress.trim()}`);
  }
  if (input.notes?.trim()) {
    lines.push(`Catatan: ${input.notes.trim()}`);
  }

  lines.push('', businessConfig.whatsappMessageTemplate.closing);

  return lines.join('\n');
}

export function buildWhatsAppUrl(adminPhone: string, message: string): string {
  const cleanAdmin = sanitizePhoneNumber(adminPhone);
  return `https://wa.me/${cleanAdmin}?text=${encodeURIComponent(message)}`;
}
