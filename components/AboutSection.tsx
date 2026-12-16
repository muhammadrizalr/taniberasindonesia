'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';
import { ABOUT_CONTENT } from '@/data/content';

interface AboutSectionProps {
  onOpenOrderModal: () => void;
}

export function AboutSection({ onOpenOrderModal }: AboutSectionProps) {
  return (
    <section
      id="tentang-kami"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 bg-[#F6F5EF] border-y border-[#171D18]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Agricultural & Farmer Photography */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 min-h-[380px]">
            <div className="sm:col-span-7 relative rounded-2xl overflow-hidden min-h-[280px] lg:h-full bg-[#173D2B]">
              <Image
                src="/images/farmer-field.jpg"
                alt="Petani mitra TaniBeras di hamparan sawah hijau subur"
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="sm:col-span-5 flex flex-col gap-4">
              <div className="relative rounded-2xl overflow-hidden flex-1 min-h-[170px] bg-[#173D2B]">
                <Image
                  src="/images/rice-milling.jpg"
                  alt="Pengolahan gabah modern menjadi beras bersih berkualitas"
                  fill
                  sizes="(max-width: 1024px) 100vw, 20vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="rounded-2xl bg-[#173D2B] text-white p-5 flex flex-col justify-between">
                <p className="text-xs text-[#8BC34A] font-medium">
                  Prinsip Kemitraan
                </p>
                <p className="mt-2 text-sm font-semibold leading-snug">
                  Menjaga harga panen adil bagi petani sekaligus mutu terjamin
                  bagi konsumen.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Brand Story & Commitments */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-[#4D8B43]">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#171D18] text-balance"
            >
              {ABOUT_CONTENT.title}
            </h2>

            <p className="mt-4 text-base font-medium text-[#173D2B] leading-relaxed">
              {ABOUT_CONTENT.lead}
            </p>

            <div className="mt-4 space-y-3 text-sm sm:text-base text-[#171D18]/72 leading-relaxed">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-6 space-y-2.5">
              {ABOUT_CONTENT.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#171D18]"
                >
                  <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#4D8B43]/15 text-[#4D8B43] shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenOrderModal}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#173D2B] hover:bg-[#1f513a] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43]"
              >
                <span>Konsultasi Kebutuhan Beras</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#produk"
                className="text-sm font-semibold text-[#173D2B] hover:text-[#4D8B43] underline underline-offset-4 transition-colors"
              >
                Lihat Koleksi Produk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
