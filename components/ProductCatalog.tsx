'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import {
  ArrowUpDown,
  Info,
  MessageCircle,
  Minus,
  PhoneCall,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import {
  getPriceTypeLabel,
  PACKAGING_WEIGHTS_KG,
  RICE_CATEGORIES,
  RICE_PRODUCTS,
  type RiceCategory,
  type RiceProduct,
} from '@/data/products';
import {
  calculatePackagePrice,
  filterAndSortProducts,
  formatRupiah,
  type SortOption,
} from '@/lib/catalog';
import { buildWhatsAppInquiryMessage, buildWhatsAppUrl } from '@/lib/order';

interface ProductCatalogProps {
  onSelectProductForOrder: (
    product: RiceProduct,
    weightKg?: number,
    quantityBags?: number
  ) => void;
}

export function ProductCatalog({ onSelectProductForOrder }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<RiceCategory | 'Semua'>(
    'Semua'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('default');

  // Track chosen weight (5 kg / 10 kg) and quantity (karung) per product card
  const [selectedWeights, setSelectedWeights] = useState<Record<string, number>>({});
  const [selectedQuantities, setSelectedQuantities] = useState<Record<string, number>>(
    {}
  );

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(RICE_PRODUCTS, {
        category: selectedCategory,
        query: searchQuery,
        sort: sortOption,
      }),
    [selectedCategory, searchQuery, sortOption]
  );

  const adminChatUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    businessConfig.whatsapp.adminGreetingMessage
  );

  return (
    <section id="produk" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#4D8B43]">
              Katalog Beras Pilihan · Wilayah Malang
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#171D18] text-balance">
              Discover Our Premium Rice Collection
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#171D18]/70 leading-relaxed">
              Pilih kualitas beras dan ukuran kemasan 5 Kg atau 10 Kg untuk
              menghitung estimasi harga per karung secara otomatis dan menanyakan
              ketersediaan stok via WhatsApp.
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#171D18]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kualitas beras..."
                aria-label="Cari produk beras"
                className="w-full sm:w-56 pl-10 pr-8 py-2.5 rounded-full border border-[#171D18]/15 bg-[#F6F5EF]/60 text-sm text-[#171D18] placeholder:text-[#171D18]/45 focus:outline-none focus:ring-2 focus:ring-[#4D8B43] focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian katalog"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#171D18]/50 hover:text-[#171D18]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="relative inline-flex items-center">
              <ArrowUpDown
                className="w-4 h-4 text-[#171D18]/55 absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                aria-label="Urutkan harga produk"
                className="w-full sm:w-auto pl-9 pr-8 py-2.5 rounded-full border border-[#171D18]/15 bg-white text-sm font-medium text-[#171D18] focus:outline-none focus:ring-2 focus:ring-[#4D8B43] cursor-pointer"
              >
                <option value="default">Urutan Rekomendasi</option>
                <option value="price-asc">Harga/Kg: Terendah</option>
                <option value="price-desc">Harga/Kg: Tertinggi</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Segmented Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori beras"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'Semua'}
            onClick={() => setSelectedCategory('Semua')}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] ${
              selectedCategory === 'Semua'
                ? 'bg-[#173D2B] text-white'
                : 'bg-[#F6F5EF] text-[#171D18]/75 hover:text-[#171D18] hover:bg-[#EAE8DF]'
            }`}
          >
            Semua ({RICE_PRODUCTS.length})
          </button>

          {RICE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] ${
                selectedCategory === category
                  ? 'bg-[#173D2B] text-white'
                  : 'bg-[#F6F5EF] text-[#171D18]/75 hover:text-[#171D18] hover:bg-[#EAE8DF]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#171D18]/10 bg-[#F6F5EF] p-10 text-center">
            <p className="text-base font-semibold text-[#171D18]">
              Produk tidak ditemukan
            </p>
            <p className="mt-1.5 text-sm text-[#171D18]/65">
              Tidak ada varian beras yang cocok dengan kata kunci atau kategori
              yang dipilih.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
                setSortOption('default');
              }}
              className="mt-5 px-5 py-2.5 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-sm font-semibold transition-colors"
            >
              Reset Filter Katalog
            </button>
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          >
            {filteredProducts.map((product) => {
              const chosenWeightKg =
                selectedWeights[product.id] ?? PACKAGING_WEIGHTS_KG[0] ?? 5;
              const chosenQty = selectedQuantities[product.id] ?? 1;
              const packagePrice = calculatePackagePrice(
                product.pricePerKg,
                chosenWeightKg
              );
              const priceTypeLabel = getPriceTypeLabel(product.priceType);
              const inquiryMessage = buildWhatsAppInquiryMessage({
                productName: product.name,
                weightKg: chosenWeightKg,
                quantityBags: chosenQty,
                pricePerKg: product.pricePerKg,
                priceType: product.priceType,
              });
              const waProductUrl = buildWhatsAppUrl(
                businessConfig.whatsapp.internationalNumber,
                inquiryMessage
              );

              return (
                <article
                  key={product.id}
                  data-product-id={product.id}
                  className="group rounded-2xl bg-white border border-[#171D18]/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#171D18]/7"
                >
                  {/* 1. Foto Produk */}
                  <div className="relative aspect-[16/9] bg-[#F6F5EF] overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Product Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      {/* 3. Kategori Kualitas & 6. Label Estimasi Harga Pasar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 text-[#171D18]/65">
                          <span className="font-semibold text-[#4D8B43]">
                            {product.qualityLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{product.category}</span>
                        </div>
                        <span className="text-[11px] font-medium text-[#173D2B]/80">
                          {priceTypeLabel}
                          {product.priceType === 'market_estimate'
                            ? ' · Referensi Pasar Malang'
                            : ''}
                        </span>
                      </div>

                      {/* 2. Nama Beras */}
                      <h3 className="mt-2 text-xl font-bold text-[#171D18] leading-snug">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#171D18]/60">
                        {product.variety}
                      </p>

                      <p className="mt-3 text-sm text-[#171D18]/75 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* H. Product Price Design Block */}
                    <div className="rounded-2xl bg-[#F6F5EF] p-4 sm:p-5 border border-[#171D18]/8 space-y-4">
                      {/* 4. Harga Utama per Kilogram */}
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div>
                          <span className="block text-[11px] font-medium text-[#171D18]/60">
                            {priceTypeLabel} (per kilogram)
                          </span>
                          <div className="mt-0.5 flex items-baseline gap-1">
                            <span
                              data-testid={`price-per-kg-${product.id}`}
                              className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#173D2B] font-mono tabular-nums"
                            >
                              {formatRupiah(product.pricePerKg)}
                            </span>
                            <span className="text-sm font-semibold text-[#171D18]/65">
                              /kg
                            </span>
                          </div>
                        </div>

                        {/* 5. Selector Kemasan 5 Kg & 10 Kg */}
                        <div>
                          <span className="block text-[11px] font-medium text-[#171D18]/60 mb-1.5 sm:text-right">
                            Pilih Kemasan
                          </span>
                          <div
                            role="group"
                            aria-label={`Pilih berat kemasan ${product.name}`}
                            className="inline-flex items-center rounded-full bg-white p-1 border border-[#171D18]/12"
                          >
                            {PACKAGING_WEIGHTS_KG.map((weight) => {
                              const active = chosenWeightKg === weight;
                              return (
                                <button
                                  key={weight}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() =>
                                    setSelectedWeights((prev) => ({
                                      ...prev,
                                      [product.id]: weight,
                                    }))
                                  }
                                  className={`px-3.5 py-1 rounded-full text-xs font-semibold font-mono tabular-nums transition-colors ${
                                    active
                                      ? 'bg-[#173D2B] text-white'
                                      : 'text-[#171D18]/75 hover:text-[#171D2B]'
                                  }`}
                                >
                                  {weight} Kg
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Kalkulasi Harga Kemasan Otomatis + Jumlah Karung */}
                      <div className="pt-3 border-t border-[#171D18]/10 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="block text-[11px] text-[#171D18]/60">
                            Kalkulasi Kemasan {chosenWeightKg} Kg
                          </span>
                          <p
                            data-testid={`package-price-${product.id}`}
                            className="text-base sm:text-lg font-bold text-[#171D18] font-mono tabular-nums"
                          >
                            {formatRupiah(packagePrice)}
                            <span className="text-xs font-normal text-[#171D18]/65">
                              /karung
                            </span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs text-[#171D18]/65">Jumlah:</span>
                          <div className="inline-flex items-center rounded-full bg-white border border-[#171D18]/12">
                            <button
                              type="button"
                              aria-label={`Kurangi jumlah karung ${product.name}`}
                              onClick={() =>
                                setSelectedQuantities((prev) => ({
                                  ...prev,
                                  [product.id]: Math.max(1, chosenQty - 1),
                                }))
                              }
                              className="p-1.5 text-[#171D18] hover:bg-[#F6F5EF] rounded-l-full transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span
                              data-testid={`qty-${product.id}`}
                              className="px-2.5 text-xs font-bold font-mono tabular-nums text-[#171D18]"
                            >
                              {chosenQty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Tambah jumlah karung ${product.name}`}
                              onClick={() =>
                                setSelectedQuantities((prev) => ({
                                  ...prev,
                                  [product.id]: chosenQty + 1,
                                }))
                              }
                              className="p-1.5 text-[#171D18] hover:bg-[#F6F5EF] rounded-r-full transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* 7. Tombol Tanya Harga via WhatsApp + Hubungi Admin + Form */}
                      <div className="pt-1 flex flex-wrap items-center gap-2.5">
                        <a
                          href={waProductUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Tanya Harga ${product.name} ${chosenWeightKg} Kg via WhatsApp`}
                          className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D2B]"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Tanya Harga via WhatsApp</span>
                        </a>

                        <a
                          href={adminChatUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#173D2B]/25 bg-white hover:bg-[#EAE8DF] text-[#173D2B] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                        >
                          <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Hubungi Admin</span>
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            onSelectProductForOrder(
                              product,
                              chosenWeightKg,
                              chosenQty
                            )
                          }
                          aria-label={`Sesuaikan detail pengiriman ${product.name}`}
                          title="Isi rincian pengiriman wilayah Malang"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#171D18]/15 bg-white hover:bg-[#173D2B] hover:text-white text-[#173D2B] transition-colors shrink-0"
                        >
                          <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Mandatory Malang Market Reference Pricing Disclaimer */}
        <div className="mt-8 rounded-2xl bg-[#F6F5EF] border border-[#171D18]/10 px-5 py-4 flex items-start gap-3">
          <Info
            className="w-4 h-4 text-[#4D8B43] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1 text-xs sm:text-sm text-[#171D18]/80 leading-relaxed">
            <p className="font-medium text-[#171D18]">
              {businessConfig.priceDisclaimer}
            </p>
            <p className="text-[#171D18]/65">
              {businessConfig.serviceArea.deliveryNotice}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
