'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import {
  getPriceTypeLabel,
  PACKAGING_WEIGHTS_KG,
  RICE_PRODUCTS,
  type RiceProduct,
} from '@/data/products';
import { calculatePackagePrice, formatRupiah } from '@/lib/catalog';
import {
  buildWhatsAppInquiryMessage,
  buildWhatsAppUrl,
  calculateOrderTotal,
  validateInquiryForm,
  type MalangRegion,
  type OrderValidationResult,
} from '@/lib/order';

interface WhatsAppOrderModalProps {
  isOpen: boolean;
  initialProduct: RiceProduct | null;
  initialWeightKg?: number;
  initialQuantity?: number;
  onClose: () => void;
}

export function WhatsAppOrderModal({
  isOpen,
  initialProduct,
  initialWeightKg = 5,
  initialQuantity = 1,
  onClose,
}: WhatsAppOrderModalProps) {
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialProduct?.id ?? RICE_PRODUCTS[0]!.id
  );
  const [weightKg, setWeightKg] = useState<number>(initialWeightKg);
  const [quantityBags, setQuantityBags] = useState<number>(initialQuantity);
  const [region, setRegion] = useState<MalangRegion>('Kota Malang');
  const [customerName, setCustomerName] = useState('');
  const [customerWhatsapp, setCustomerWhatsapp] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<OrderValidationResult['errors']>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const waAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const activeProduct = useMemo(
    () =>
      RICE_PRODUCTS.find((item) => item.id === selectedProductId) ??
      RICE_PRODUCTS[0]!,
    [selectedProductId]
  );

  const perBagPrice = calculatePackagePrice(activeProduct.pricePerKg, weightKg);
  const estimatedTotal = calculateOrderTotal(
    activeProduct.pricePerKg,
    weightKg,
    quantityBags
  );
  const priceTypeLabel = getPriceTypeLabel(activeProduct.priceType);

  const formattedMessage = useMemo(
    () =>
      buildWhatsAppInquiryMessage({
        productName: activeProduct.name,
        weightKg,
        quantityBags,
        pricePerKg: activeProduct.pricePerKg,
        priceType: activeProduct.priceType,
        region,
        customerName,
        customerWhatsapp,
        deliveryAddress,
        notes,
      }),
    [
      activeProduct,
      weightKg,
      quantityBags,
      region,
      customerName,
      customerWhatsapp,
      deliveryAddress,
      notes,
    ]
  );

  const quickWhatsAppUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        businessConfig.whatsapp.internationalNumber,
        buildWhatsAppInquiryMessage({
          productName: activeProduct.name,
          weightKg,
          quantityBags,
          pricePerKg: activeProduct.pricePerKg,
          priceType: activeProduct.priceType,
          region,
        })
      ),
    [activeProduct, weightKg, quantityBags, region]
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm({
      customerName,
      customerWhatsapp,
      deliveryAddress,
      quantityBags,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const url = buildWhatsAppUrl(
      businessConfig.whatsapp.internationalNumber,
      formattedMessage
    );
    setSubmittedUrl(url);

    requestAnimationFrame(() => {
      waAnchorRef.current?.click();
    });
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#171D18]/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#171D18]/10 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#4D8B43]">
              TaniBeras · Khusus Wilayah Malang
            </p>
            <h2
              id="order-modal-title"
              className="text-lg sm:text-xl font-bold text-[#171D18]"
            >
              Tanya Harga &amp; Pesan via WhatsApp
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir pemesanan"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F6F5EF] text-[#171D18] hover:bg-[#EAE8DF] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Product, Packaging, Region & Malang Delivery Details */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <label
                  htmlFor="order-product"
                  className="block text-xs font-semibold text-[#171D18] mb-1.5"
                >
                  Pilih Produk Beras
                </label>
                <select
                  id="order-product"
                  value={selectedProductId}
                  onChange={(e) => {
                    setSelectedProductId(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  className="w-full rounded-xl border border-[#171D18]/15 bg-[#F6F5EF]/50 px-3.5 py-2.5 text-sm text-[#171D18] focus:outline-none focus:ring-2 focus:ring-[#4D8B43]"
                >
                  {RICE_PRODUCTS.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} ({formatRupiah(product.pricePerKg)}/kg)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-semibold text-[#171D18] mb-1.5">
                    Pilih Kemasan
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {PACKAGING_WEIGHTS_KG.map((weight) => {
                      const active = weightKg === weight;
                      return (
                        <button
                          key={weight}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setWeightKg(weight);
                            setSubmittedUrl(null);
                          }}
                          className={`py-2.5 rounded-xl border text-xs font-semibold font-mono tabular-nums transition-colors ${
                            active
                              ? 'bg-[#173D2B] border-[#173D2B] text-white'
                              : 'bg-white border-[#171D18]/15 text-[#171D18] hover:bg-[#F6F5EF]'
                          }`}
                        >
                          {weight} Kg
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-quantity"
                    className="block text-xs font-semibold text-[#171D18] mb-1.5"
                  >
                    Jumlah (Karung)
                  </label>
                  <div className="flex items-center rounded-xl border border-[#171D18]/15 bg-white">
                    <button
                      type="button"
                      onClick={() => {
                        setQuantityBags((q) => Math.max(1, q - 1));
                        setSubmittedUrl(null);
                      }}
                      aria-label="Kurangi jumlah"
                      className="p-2.5 text-[#171D18] hover:bg-[#F6F5EF] rounded-l-xl transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      id="order-quantity"
                      type="number"
                      min={1}
                      value={quantityBags}
                      onChange={(e) => {
                        const parsed = parseInt(e.target.value, 10);
                        setQuantityBags(
                          Number.isNaN(parsed) || parsed < 1 ? 1 : parsed
                        );
                        setSubmittedUrl(null);
                      }}
                      className="w-full text-center text-sm font-bold font-mono tabular-nums text-[#171D18] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setQuantityBags((q) => q + 1);
                        setSubmittedUrl(null);
                      }}
                      aria-label="Tambah jumlah"
                      className="p-2.5 text-[#171D18] hover:bg-[#F6F5EF] rounded-r-xl transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Wilayah Pengiriman Terbatas Malang Only */}
              <div>
                <label
                  htmlFor="order-region"
                  className="block text-xs font-semibold text-[#171D18] mb-1.5"
                >
                  Wilayah Pengiriman (Khusus Malang)
                </label>
                <div className="relative">
                  <MapPin
                    className="w-4 h-4 text-[#4D8B43] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    id="order-region"
                    value={region}
                    onChange={(e) => {
                      setRegion(e.target.value as MalangRegion);
                      setSubmittedUrl(null);
                    }}
                    className="w-full rounded-xl border border-[#171D18]/15 bg-white pl-10 pr-3.5 py-2.5 text-sm font-medium text-[#171D18] focus:outline-none focus:ring-2 focus:ring-[#4D8B43]"
                  >
                    <option value="Kota Malang">Kota Malang</option>
                    <option value="Kabupaten Malang">Kabupaten Malang</option>
                  </select>
                </div>
                <p className="mt-1 text-[11px] text-[#171D18]/60">
                  {businessConfig.serviceArea.deliveryNotice}
                </p>
              </div>

              <div>
                <label
                  htmlFor="order-name"
                  className="block text-xs font-semibold text-[#171D18] mb-1.5"
                >
                  Nama Pelanggan <span className="text-red-600">*</span>
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full rounded-xl border border-[#171D18]/15 px-3.5 py-2.5 text-sm text-[#171D18] placeholder:text-[#171D18]/40 focus:outline-none focus:ring-2 focus:ring-[#4D8B43]"
                />
                {errors.customerName && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-phone"
                  className="block text-xs font-semibold text-[#171D18] mb-1.5"
                >
                  Nomor WhatsApp <span className="text-red-600">*</span>
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={customerWhatsapp}
                  onChange={(e) => {
                    setCustomerWhatsapp(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  placeholder="Contoh: 085190861712"
                  className="w-full rounded-xl border border-[#171D18]/15 px-3.5 py-2.5 text-sm font-mono text-[#171D18] placeholder:font-sans placeholder:text-[#171D18]/40 focus:outline-none focus:ring-2 focus:ring-[#4D8B43]"
                />
                {errors.customerWhatsapp && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.customerWhatsapp}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-address"
                  className="block text-xs font-semibold text-[#171D18] mb-1.5"
                >
                  Alamat Pengiriman (Malang) <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="order-address"
                  required
                  rows={2}
                  value={deliveryAddress}
                  onChange={(e) => {
                    setDeliveryAddress(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  placeholder="Kelurahan, kecamatan, area tujuan di Kota/Kabupaten Malang"
                  className="w-full rounded-xl border border-[#171D18]/15 px-3.5 py-2.5 text-sm text-[#171D18] placeholder:text-[#171D18]/40 focus:outline-none focus:ring-2 focus:ring-[#4D8B43]"
                />
                {errors.deliveryAddress && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.deliveryAddress}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-notes"
                  className="block text-xs font-semibold text-[#171D18] mb-1.5"
                >
                  Catatan Tambahan (Opsional)
                </label>
                <input
                  id="order-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  placeholder="Misal: tanya stok pengiriman hari ini"
                  className="w-full rounded-xl border border-[#171D18]/15 px-3.5 py-2.5 text-sm text-[#171D18] placeholder:text-[#171D18]/40 focus:outline-none focus:ring-2 focus:ring-[#4D8B43]"
                />
              </div>
            </div>

            {/* Right Column: Calculation Summary & WhatsApp Preview */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#F6F5EF] p-5 border border-[#171D18]/10">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#173D2B]">
                    Ringkasan Estimasi
                  </h3>
                  <span className="text-[11px] font-medium text-[#4D8B43]">
                    {priceTypeLabel}
                  </span>
                </div>

                <dl className="mt-4 space-y-2.5 text-xs sm:text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#171D18]/65">Produk</dt>
                    <dd className="font-semibold text-[#171D18] text-right">
                      {activeProduct.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#171D18]/65">Acuan per Kg</dt>
                    <dd className="font-mono text-[#171D18] tabular-nums">
                      {formatRupiah(activeProduct.pricePerKg)}/kg
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#171D18]/65">
                      Kemasan ({weightKg} Kg)
                    </dt>
                    <dd className="font-mono font-semibold text-[#171D18] tabular-nums">
                      {formatRupiah(perBagPrice)}/karung
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#171D18]/65">Jumlah</dt>
                    <dd className="font-mono font-semibold text-[#171D18] tabular-nums">
                      {quantityBags} Karung
                    </dd>
                  </div>
                  <div className="pt-2.5 border-t border-[#171D18]/12 flex justify-between gap-2 items-baseline">
                    <dt className="font-semibold text-[#171D18]">
                      Estimasi Total
                    </dt>
                    <dd className="text-lg font-bold text-[#173D2B] font-mono tabular-nums">
                      {formatRupiah(estimatedTotal)}
                    </dd>
                  </div>
                </dl>

                <p className="mt-2.5 text-[11px] text-[#171D18]/60 leading-relaxed">
                  {businessConfig.priceDisclaimer}
                </p>

                <div className="mt-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-[#171D18]/70">
                      Pratinjau Pesan WhatsApp
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#4D8B43] hover:text-[#173D2B]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin Pesan</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap rounded-xl bg-white border border-[#171D18]/10 p-3 text-[11px] leading-relaxed text-[#171D18]/80 font-sans max-h-40 overflow-y-auto">
                    {formattedMessage}
                  </pre>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D2B]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Tanya Harga via WhatsApp</span>
                </button>

                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#173D2B]/25 bg-white hover:bg-[#EAE8DF] text-[#173D2B] text-xs font-semibold transition-colors"
                >
                  <span>Hubungi Admin Langsung ({businessConfig.whatsapp.displayNumber})</span>
                </a>

                {submittedUrl && (
                  <div
                    role="status"
                    className="rounded-xl bg-[#4D8B43]/12 border border-[#4D8B43]/30 p-3 text-xs text-[#173D2B]"
                  >
                    <div className="flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-[#4D8B43]" />
                      <span>Pesan WhatsApp siap dikirim!</span>
                    </div>
                    <a
                      ref={waAnchorRef}
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-[#173D2B] underline underline-offset-4 hover:text-[#4D8B43]"
                    >
                      <span>Buka WhatsApp Sekarang</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
