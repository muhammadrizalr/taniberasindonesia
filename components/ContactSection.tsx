'use client';

import React from 'react';
import { Clock, MapPin, MessageCircle, Phone, PhoneCall } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { buildWhatsAppUrl } from '@/lib/order';

interface ContactSectionProps {
  onOpenOrderModal: () => void;
}

export function ContactSection({ onOpenOrderModal }: ContactSectionProps) {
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
      id="kontak"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 bg-white border-t border-[#171D18]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Conversion Banner */}
        <div className="rounded-2xl bg-[#173D2B] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#8BC34A]">
              Pemesanan &amp; Konsultasi Harga · Wilayah Malang
            </p>
            <h2
              id="contact-heading"
              className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-balance"
            >
              Ready to Order Quality Rice?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
              Hubungi admin TaniBeras melalui WhatsApp untuk menanyakan harga
              terbaru, ketersediaan stok, dan jadwal pengantaran di Kota Malang
              maupun Kabupaten Malang.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={waInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#4D8B43] hover:bg-[#5ca150] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Tanya Harga via WhatsApp</span>
            </a>

            <a
              href={waAdminUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>Hubungi Admin</span>
            </a>
          </div>
        </div>

        {/* Clean WhatsApp-Primary Business Info (No Email, No Fictitious Office Address) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#F6F5EF] p-6 border border-[#171D18]/10 flex items-start gap-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white text-[#173D2B] border border-[#171D18]/10 shrink-0">
              <Phone className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium text-[#171D18]/60">
                WhatsApp Resmi TaniBeras
              </p>
              <a
                href={waAdminUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-lg font-bold text-[#173D2B] hover:text-[#4D8B43] font-mono tabular-nums transition-colors"
              >
                {businessConfig.whatsapp.displayNumber}
              </a>
              <p className="mt-1 text-xs text-[#171D18]/65">
                Saluran resmi informasi harga, stok, &amp; pemesanan.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F6F5EF] p-6 border border-[#171D18]/10 flex items-start gap-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white text-[#173D2B] border border-[#171D18]/10 shrink-0">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium text-[#171D18]/60">
                Area Layanan Resmi
              </p>
              <p className="mt-1 text-base font-bold text-[#171D18]">
                {businessConfig.serviceArea.shortLocation}
              </p>
              <p className="mt-1 text-xs text-[#171D18]/65">
                Mencakup Kota Malang &amp; Kabupaten Malang.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F6F5EF] p-6 border border-[#171D18]/10 flex items-start gap-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white text-[#173D2B] border border-[#171D18]/10 shrink-0">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium text-[#171D18]/60">
                Jam Layanan Admin
              </p>
              <p className="mt-1 text-base font-bold text-[#171D18]">
                {businessConfig.operatingHours}
              </p>
              <button
                type="button"
                onClick={onOpenOrderModal}
                className="mt-1.5 text-xs font-semibold text-[#4D8B43] hover:text-[#173D2B] underline underline-offset-4 transition-colors"
              >
                Buka Formulir Pesanan Cepat
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
