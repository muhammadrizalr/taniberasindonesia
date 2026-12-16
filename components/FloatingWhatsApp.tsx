'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { buildWhatsAppUrl } from '@/lib/order';

interface FloatingWhatsAppProps {
  onOpenOrderModal: () => void;
}

export function FloatingWhatsApp({ onOpenOrderModal }: FloatingWhatsAppProps) {
  const waDirectUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    businessConfig.whatsapp.adminGreetingMessage
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex items-center gap-2">
      <button
        type="button"
        onClick={onOpenOrderModal}
        aria-label="Buka kalkulator harga & pesanan Malang"
        className="hidden sm:inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white text-[#173D2B] border border-[#171D18]/12 shadow-lg hover:bg-[#F6F5EF] text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43]"
      >
        <span>Tanya Harga</span>
      </button>

      <a
        href={waDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat langsung melalui WhatsApp TaniBeras 085190861712"
        className="inline-flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white shadow-xl shadow-[#173D2B]/25 text-sm font-semibold transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D2B]"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
