'use client';

import React from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Info,
  MapPin,
  MessageCircle,
  Truck,
} from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { buildWhatsAppUrl } from '@/lib/order';

interface ServingMalangSectionProps {
  onOpenOrderModal: () => void;
}

export function ServingMalangSection({
  onOpenOrderModal,
}: ServingMalangSectionProps) {
  const waInquiryUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    businessConfig.whatsapp.orderButtonGreeting
  );
  const waAdminUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    businessConfig.whatsapp.adminGreetingMessage
  );

  return (
    <section
      id="layanan-malang"
      aria-labelledby="serving-malang-heading"
      className="py-20 sm:py-24 bg-[#F6F5EF] border-t border-[#171D18]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Malang Delivery & Coverage Info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#173D2B] text-[#8BC34A] text-xs font-semibold tracking-wide">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{businessConfig.serviceArea.badgeLabel}</span>
              </span>

              <h2
                id="serving-malang-heading"
                className="mt-4 text-2xl sm:text-4xl font-bold tracking-tight text-[#171D18] text-balance"
              >
                Serving Malang Area
              </h2>

              <p className="mt-3 text-sm sm:text-base text-[#171D18]/75 leading-relaxed">
                TaniBeras hadir untuk memenuhi kebutuhan beras berkualitas bagi
                masyarakat Malang. Kami berfokus memberikan pelayanan pemesanan
                dan distribusi di wilayah Malang.
              </p>

              {/* Coverage Breakdown: Kota Malang & Kabupaten Malang */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-4 border border-[#171D18]/10">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#173D2B]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#4D8B43] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Kota Malang</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#171D18]/70 leading-relaxed">
                    {businessConfig.serviceArea.malangDistrictHighlights.kotaMalang.join(
                      ', '
                    )}
                    .
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4 border border-[#171D18]/10">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#173D2B]">
                    <Truck
                      className="w-4 h-4 text-[#4D8B43] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Kabupaten Malang</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#171D18]/70 leading-relaxed">
                    {businessConfig.serviceArea.malangDistrictHighlights.kabupatenMalang.join(
                      ', '
                    )}
                    , &amp; sekitarnya.
                  </p>
                </div>
              </div>

              {/* Mandatory Malang-only Delivery Notice */}
              <div className="mt-5 rounded-2xl bg-[#173D2B]/6 border border-[#173D2B]/15 p-4 flex items-start gap-3">
                <Info
                  className="w-4 h-4 text-[#173D2B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-[13px] text-[#171D18]/80 leading-relaxed font-medium">
                  {businessConfig.serviceArea.deliveryNotice}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={waInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D2B]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Tanya Harga via WhatsApp</span>
              </a>

              <a
                href={waAdminUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#173D2B]/25 bg-white hover:bg-[#EAE8DF] text-[#173D2B] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Hubungi Admin</span>
              </a>

              <button
                type="button"
                onClick={onOpenOrderModal}
                className="text-xs font-semibold text-[#173D2B] hover:text-[#4D8B43] underline underline-offset-4 transition-colors"
              >
                Formulir Cek Harga &amp; Area
              </button>
            </div>
          </div>

          {/* Right Column: Modern Visual Google Map of Malang Coverage Area */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl overflow-hidden bg-white border border-[#171D18]/10 shadow-sm">
            <div className="px-5 py-3.5 bg-[#173D2B] text-white flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                <MapPin className="w-4 h-4 text-[#8BC34A]" aria-hidden="true" />
                <span>Cakupan Area Pengiriman: Kota &amp; Kabupaten Malang</span>
              </div>
              <span className="text-[11px] text-white/75">
                Peta wilayah layanan (bukan alamat kantor fisik)
              </span>
            </div>

            <div className="relative flex-1 min-h-[320px] sm:min-h-[380px]">
              <iframe
                title="Peta Cakupan Area Layanan TaniBeras Wilayah Malang, Jawa Timur"
                src={businessConfig.serviceArea.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[320px] sm:min-h-[380px] border-0"
              />
            </div>

            <div className="px-5 py-3 bg-white border-t border-[#171D18]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#171D18]/75">
              <span>{businessConfig.serviceArea.shortLocation}</span>
              <a
                href={businessConfig.serviceArea.mapsViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#173D2B] hover:text-[#4D8B43] transition-colors"
              >
                <span>Lihat Wilayah Malang di Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
