'use client';

import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { RICE_PRODUCTS, type RiceProduct } from '@/data/products';
import { ARTICLES } from '@/data/content';
import { formatRupiah } from '@/lib/catalog';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderProduct: (product: RiceProduct) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onOrderProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  const { matchedProducts, matchedArticles } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedProducts: RICE_PRODUCTS,
        matchedArticles: ARTICLES.slice(0, 3),
      };
    }

    return {
      matchedProducts: RICE_PRODUCTS.filter((p) =>
        `${p.name} ${p.qualityLabel} ${p.variety} ${p.category} ${p.textureNote}`
          .toLowerCase()
          .includes(q)
      ),
      matchedArticles: ARTICLES.filter((a) =>
        `${a.title} ${a.category} ${a.excerpt}`.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian cepat produk dan artikel"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 pt-20"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-[#171D18]/10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#171D18]/10">
          <Search className="w-5 h-5 text-[#4D8B43] shrink-0" aria-hidden="true" />
          <label htmlFor="global-search-input" id="global-search-label" className="sr-only">
            Cari produk beras dan artikel pertanian
          </label>
          <input
            id="global-search-input"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari Beras Medium, Beras Super, atau artikel..."
            className="w-full text-sm sm:text-base text-[#171D18] placeholder:text-[#171D18]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-[#F6F5EF] text-[#171D18]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#171D18]/55">
              Produk Beras Wilayah Malang ({matchedProducts.length})
            </p>
            {matchedProducts.length === 0 ? (
              <p className="mt-2 text-sm text-[#171D18]/60">
                Tidak ada produk yang cocok dengan pencarian Anda.
              </p>
            ) : (
              <div className="mt-2.5 divide-y divide-[#171D18]/8">
                {matchedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#171D18]">
                        {product.name}{' '}
                        <span className="text-xs font-normal text-[#4D8B43]">
                          · {product.qualityLabel}
                        </span>
                      </p>
                      <p className="text-xs text-[#171D18]/60">
                        {businessConfig.priceTypeLabels[product.priceType]}:{' '}
                        <span className="font-mono font-semibold text-[#173D2B]">
                          {formatRupiah(product.pricePerKg)}/kg
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOrderProduct(product);
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                    >
                      Tanya Harga
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="text-xs font-semibold text-[#171D18]/55">
              Artikel Pertanian ({matchedArticles.length})
            </p>
            {matchedArticles.length === 0 ? (
              <p className="mt-2 text-sm text-[#171D18]/60">
                Tidak ada artikel yang cocok.
              </p>
            ) : (
              <div className="mt-2.5 space-y-2">
                {matchedArticles.map((article) => (
                  <a
                    key={article.id}
                    href="#artikel"
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-[#F6F5EF] transition-colors"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#171D18]">
                        {article.title}
                      </p>
                      <p className="text-xs text-[#171D18]/55">
                        {article.category} · {article.date}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#4D8B43] shrink-0" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
