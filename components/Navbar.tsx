'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, Search, X } from 'lucide-react';
import { TaniBerasLogo } from './TaniBerasLogo';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenOrderModal: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'Produk', href: '#produk' },
  { label: 'Pertanian', href: '#pertanian' },
  { label: 'Artikel', href: '#artikel' },
  { label: 'Kontak', href: '#kontak' },
] as const;

export function Navbar({ onOpenSearch, onOpenOrderModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled ? 'pt-3 px-4 sm:px-6' : 'pt-4 sm:pt-6 px-4 sm:px-6'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`flex items-center justify-between gap-4 lg:gap-8 rounded-full px-4 sm:px-6 py-2.5 transition-all duration-200 ${
            scrolled
              ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-[#171D18]/10 border border-[#171D18]/8'
              : 'bg-white/92 backdrop-blur-md shadow-md shadow-black/10'
          }`}
        >
          {/* Zone 1: Brand Mark */}
          <a
            href="#home"
            aria-label="Beranda TaniBeras"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] rounded-full shrink-0"
          >
            <TaniBerasLogo variant="dark" />
          </a>

          {/* Zone 2: Single-line Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#171D18]/80"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#173D2B] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#4D8B43] after:transition-all hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Search + Primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Cari produk dan artikel"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#171D18]/80 hover:text-[#173D2B] hover:bg-[#F6F5EF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43]"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenOrderModal}
              className="hidden sm:inline-flex items-center gap-2.5 pl-4 pr-2 py-2 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D2B]"
            >
              <span>Pesan Sekarang</span>
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-[#173D2B]">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#171D18] hover:bg-[#F6F5EF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <nav
            aria-label="Navigasi seluler"
            className="lg:hidden mt-2 rounded-2xl bg-white/98 backdrop-blur-md border border-[#171D18]/10 shadow-xl p-4"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-[#171D18] hover:bg-[#F6F5EF] hover:text-[#173D2B] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOrderModal();
                }}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-sm font-semibold transition-colors"
              >
                <span>Pesan Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
