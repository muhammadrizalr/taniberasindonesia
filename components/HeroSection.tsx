'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Building2,
  Play,
  ShieldCheck,
  Sprout,
  Star,
  Truck,
  Users,
  X,
} from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { siteConfig } from '@/data/site-config';
import { buildWhatsAppUrl } from '@/lib/order';

interface HeroSectionProps {
  onOpenOrderModal: () => void;
}

const PARTNER_ICONS = [Users, Sprout, Building2, ShieldCheck, Truck, Award];

export function HeroSection({ onOpenOrderModal }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [storyOpen, setStoryOpen] = useState(false);

  const marqueeItems = [...siteConfig.partners, ...siteConfig.partners];
  const waDirectUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    businessConfig.whatsapp.adminGreetingMessage
  );

  return (
    <section
      id="home"
      className="relative min-h-[700px] lg:min-h-[760px] flex flex-col justify-between overflow-hidden bg-[#173D2B]"
    >
      {/* Full-bleed aerial paddy photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-paddy.jpg"
          alt="Pemandangan udara hamparan persawahan hijau Indonesia saat matahari pagi"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F241A]/88 via-[#173D2B]/65 to-[#173D2B]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F241A]/85 via-transparent to-[#0F241A]/45"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Column: Headline, Subheadline, CTAs, Quality Strip */}
          <div className="lg:col-span-7 text-white">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.25rem,4.5vw,3.85rem)] font-bold leading-[1.08] tracking-tight text-balance max-w-2xl"
            >
              From Our Fields to Your Table
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-base sm:text-lg text-white/88 leading-relaxed max-w-xl"
            >
              Menghadirkan beras berkualitas dari hasil pertanian pilihan untuk
              keluarga dan pelaku usaha di Kota Malang &amp; Kabupaten Malang.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#produk"
                className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#4D8B43] hover:bg-[#5ca150] text-white text-sm font-semibold whitespace-nowrap shrink-0 shadow-lg shadow-black/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
              >
                <span>Jelajahi Produk</span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[#173D2B]">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href={waDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/35 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Hubungi Kami</span>
              </a>
            </motion.div>

            {/* Rating, Farmers, Harvest Volume & Quality Summary */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/90"
            >
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold font-mono tabular-nums text-white">
                  {siteConfig.heroStats.rating}
                </span>
                <Star className="w-4 h-4 fill-[#8BC34A] text-[#8BC34A]" aria-hidden="true" />
                <span className="text-white/75 text-xs sm:text-sm">
                  {siteConfig.heroStats.reviewCount}
                </span>
              </div>
              <span aria-hidden="true" className="hidden sm:inline text-white/30">
                ·
              </span>
              <div className="text-xs sm:text-sm font-medium text-white/90">
                {siteConfig.heroStats.partnerFarmers}
              </div>
              <span aria-hidden="true" className="hidden sm:inline text-white/30">
                ·
              </span>
              <div className="text-xs sm:text-sm font-medium text-white/90">
                {siteConfig.heroStats.harvestQuality}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Floating Farmer & Quality Cards matching reference */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            {/* Floating Card 1: Farmer Photo */}
            <div className="animate-float-slow relative rounded-2xl overflow-hidden min-h-[210px] sm:min-h-[225px] bg-[#173D2B] shadow-2xl border border-white/15 group">
              <Image
                src="/images/farmer-field.jpg"
                alt="Petani mitra TaniBeras memeriksa bulir padi di sawah"
                fill
                sizes="(max-width: 640px) 100vw, 240px"
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
              />
              <button
                type="button"
                onClick={() => setStoryOpen(true)}
                aria-label="Lihat cerita kualitas panen petani mitra"
                className="absolute inset-0 flex flex-col items-center justify-center p-4 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/90 text-[#173D2B] shadow-lg transition-transform duration-200 group-hover:scale-110">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
                <span className="mt-auto text-xs font-medium text-white/95 text-left w-full">
                  Cerita Panen Petani Mitra
                </span>
              </button>
            </div>

            {/* Floating Card 2: Harvest Quality Info */}
            <div className="animate-float-delayed rounded-2xl p-5 bg-[#173D2B]/75 backdrop-blur-md border border-white/18 text-white shadow-2xl flex flex-col justify-between min-h-[210px] sm:min-h-[225px]">
              <div className="flex items-start gap-3">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 text-[#173D2B] shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold leading-snug text-white">
                    Standar Beras Pilihan
                  </p>
                  <p className="text-xs text-white/75 mt-0.5">
                    {siteConfig.heroStats.harvestSummary}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-white/85">
                Gabah disortir ketat dengan kadar air terjaga &lt; 14%, tanpa
                pemutih, menghasilkan nasi pulen alami dan bersih.
              </p>

              <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs">
                <span className="text-[#8BC34A] font-medium">
                  Mutu Terjaga · Siap Kirim
                </span>
                <button
                  type="button"
                  onClick={onOpenOrderModal}
                  className="text-white hover:text-[#8BC34A] font-semibold underline underline-offset-4 transition-colors"
                >
                  Pesan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trusted Partners Marquee Strip */}
      <div className="relative z-10 bg-[#132F22]/88 backdrop-blur-md border-t border-white/12 py-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-2 flex items-center justify-between text-[11px] text-white/65">
          <span>Jaringan Ekosistem Agrikultur Terintegrasi</span>
          <span>Mitra Placeholder yang Dapat Disesuaikan</span>
        </div>
        <div className="relative flex overflow-hidden">
          <div className="flex items-center gap-10 sm:gap-14 animate-marquee whitespace-nowrap pr-10 sm:pr-14">
            {marqueeItems.map((partner, index) => {
              const Icon = PARTNER_ICONS[index % PARTNER_ICONS.length] ?? Sprout;
              return (
                <div
                  key={`${partner.id}-${index}`}
                  className="inline-flex items-center gap-2.5 text-white/80 hover:text-white transition-colors shrink-0"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/10 text-[#8BC34A]">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-semibold tracking-tight">
                    {partner.name}
                  </span>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span className="text-xs text-white/60">{partner.role}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Farmer Field Quality Story Modal */}
      {storyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="field-story-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          onClick={() => setStoryOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#171D18]/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-[#173D2B]">
              <Image
                src="/images/farmer-field.jpg"
                alt="Petani mitra memeriksa mutu bulir padi sebelum panen"
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setStoryOpen(false)}
                aria-label="Tutup cerita lapangan"
                className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-xs font-medium text-[#4D8B43]">
                Kemitraan Lapangan · TaniBeras
              </p>
              <h2
                id="field-story-title"
                className="mt-1 text-xl font-bold text-[#171D18]"
              >
                Dari Lahan Petani Mitra ke Dapur Keluarga
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#171D18]/75">
                Setiap musim tanam, tim agronomi TaniBeras mendampingi kelompok
                tani mulai dari pemilihan benih bersertifikat, pengairan
                teratur, hingga panen serentak. Gabah segera diproses di
                fasilitas penggilingan modern sehingga kesegaran dan aroma
                beras tetap terjaga saat tiba di rumah Anda.
              </p>
              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setStoryOpen(false)}
                  className="px-4 py-2 rounded-full text-sm font-medium text-[#171D18]/75 hover:bg-[#F6F5EF] transition-colors"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStoryOpen(false);
                    onOpenOrderModal();
                  }}
                  className="px-5 py-2 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-sm font-semibold transition-colors"
                >
                  Pesan Beras Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
