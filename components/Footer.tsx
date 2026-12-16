import React from 'react';
import { MessageCircle } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { RICE_CATEGORIES } from '@/data/products';
import { siteConfig } from '@/data/site-config';
import { buildWhatsAppUrl } from '@/lib/order';
import { TaniBerasLogo } from './TaniBerasLogo';

export function Footer() {
  const waUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    businessConfig.whatsapp.orderButtonGreeting
  );
  const waAdminUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    businessConfig.whatsapp.adminGreetingMessage
  );

  return (
    <footer className="bg-[#173D2B] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Summary */}
          <div className="lg:col-span-4">
            <TaniBerasLogo variant="light" />
            <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-sm">
              Platform penyediaan beras berkualitas dari pertanian pilihan untuk
              memenuhi kebutuhan masyarakat Kota Malang dan Kabupaten Malang.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4D8B43] hover:bg-[#5ca150] text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tanya Harga via WhatsApp</span>
              </a>
            </div>
            <div className="mt-5 flex items-center gap-4 text-xs text-white/70">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8BC34A] transition-colors underline underline-offset-4"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Navigasi</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#home" className="hover:text-[#8BC34A] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#tentang-kami" className="hover:text-[#8BC34A] transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#produk" className="hover:text-[#8BC34A] transition-colors">
                  Produk Beras
                </a>
              </li>
              <li>
                <a href="#pertanian" className="hover:text-[#8BC34A] transition-colors">
                  Pertanian
                </a>
              </li>
              <li>
                <a href="#layanan-malang" className="hover:text-[#8BC34A] transition-colors">
                  Area Malang
                </a>
              </li>
              <li>
                <a href="#artikel" className="hover:text-[#8BC34A] transition-colors">
                  Artikel
                </a>
              </li>
              <li>
                <a href="#kontak" className="hover:text-[#8BC34A] transition-colors">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Kategori Beras</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {RICE_CATEGORIES.map((category) => (
                <li key={category}>
                  <a
                    href="#produk"
                    className="hover:text-[#8BC34A] transition-colors"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info (WhatsApp-only, Malang Service Area, Zero Email) */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">
              Kontak &amp; Area Layanan
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href={waAdminUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8BC34A] transition-colors font-mono tabular-nums font-semibold text-white"
                >
                  WhatsApp: {businessConfig.whatsapp.displayNumber}
                </a>
              </li>
              <li>{businessConfig.serviceArea.shortLocation}</li>
              <li className="text-xs text-white/70">
                Melayani: {businessConfig.serviceArea.coverageAreas.join(' & ')}
              </li>
              <li>{businessConfig.operatingHours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>&copy; {new Date().getFullYear()} TaniBeras.com. Seluruh hak cipta dilindungi.</p>
          <p>Melayani Khusus Wilayah Kota &amp; Kabupaten Malang</p>
        </div>
      </div>
    </footer>
  );
}
