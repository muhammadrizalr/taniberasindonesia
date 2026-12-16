'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, X } from 'lucide-react';
import { ARTICLES, type ArticleItem } from '@/data/content';

export function ArticlesSection() {
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(
    null
  );

  return (
    <section id="artikel" aria-labelledby="articles-heading" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#4D8B43]">
              Wawasan Pertanian &amp; Pangan
            </p>
            <h2
              id="articles-heading"
              className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#171D18] text-balance"
            >
              Berita &amp; Artikel Pilihan
            </h2>
          </div>
          <p className="text-sm text-[#171D18]/65 max-w-md">
            Panduan memilih beras berkualitas, teknologi panen modern, hingga
            praktik pertanian berkelanjutan di Indonesia.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group rounded-2xl bg-white border border-[#171D18]/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] bg-[#F6F5EF] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#171D18]/60">
                  <span className="font-semibold text-[#4D8B43]">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold text-[#171D18] leading-snug group-hover:text-[#173D2B] transition-colors">
                  {article.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#171D18]/70 leading-relaxed flex-1">
                  {article.excerpt}
                </p>

                <div className="mt-5 pt-4 border-t border-[#171D18]/8">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    aria-label={`Baca selengkapnya: ${article.title}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173D2B] hover:text-[#4D8B43] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] rounded"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <article
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-[#171D18]/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#173D2B]">
              <Image
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Tutup artikel"
                className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#171D18]/60">
                <span className="font-semibold text-[#4D8B43]">
                  {selectedArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <h3
                id="article-modal-title"
                className="mt-2 text-2xl font-bold text-[#171D18] leading-snug"
              >
                {selectedArticle.title}
              </h3>

              <div className="mt-5 space-y-4 text-sm sm:text-base text-[#171D18]/80 leading-relaxed">
                {selectedArticle.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-8 pt-4 border-t border-[#171D18]/10 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2 rounded-full bg-[#173D2B] text-white text-sm font-semibold hover:bg-[#1f513a] transition-colors"
                >
                  Kembali ke Daftar Artikel
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
