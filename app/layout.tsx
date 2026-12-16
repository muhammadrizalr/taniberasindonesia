import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { businessConfig } from '@/businessConfig';
import { RICE_PRODUCTS } from '@/data/products';
import { calculatePackagePrice } from '@/lib/catalog';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || 'https://taniberas.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'TaniBeras.com – Beras Berkualitas & Layanan Pengiriman Wilayah Malang',
  description:
    'TaniBeras menghadirkan beras Medium II, Medium I, Super II, dan Super I berkualitas untuk wilayah Kota Malang dan Kabupaten Malang dengan pemesanan langsung via WhatsApp.',
  keywords: [
    'TaniBeras',
    'Beras Malang',
    'Jual Beras Kota Malang',
    'Jual Beras Kabupaten Malang',
    'Beras Medium Malang',
    'Beras Super Malang',
    'Produk Pertanian Indonesia',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'TaniBeras.com – Beras Berkualitas Khusus Wilayah Malang',
    description:
      'Estimasi harga pasar beras Malang per kg dan kemasan 5 Kg / 10 Kg. Tanya harga dan pesan langsung melalui WhatsApp resmi 0851-9086-1712.',
    type: 'website',
    locale: 'id_ID',
    siteName: 'TaniBeras.com',
    url: siteUrl,
    images: [
      {
        url: '/images/hero-paddy.jpg',
        width: 1200,
        height: 675,
        alt: 'Hamparan persawahan hijau TaniBeras Indonesia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TaniBeras.com – From Our Fields to Your Table',
    description:
      'Menghadirkan beras berkualitas untuk masyarakat Kota Malang dan Kabupaten Malang langsung via WhatsApp.',
    images: ['/images/hero-paddy.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: businessConfig.businessName,
    url: siteUrl,
    description:
      'Platform bisnis pertanian modern yang melayani pemesanan dan distribusi beras berkualitas khusus wilayah Kota Malang dan Kabupaten Malang.',
    telephone: `+${businessConfig.whatsapp.internationalNumber}`,
    areaServed: [
      {
        '@type': 'City',
        name: 'Kota Malang',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Kabupaten Malang',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Malang',
      addressRegion: 'Jawa Timur',
      addressCountry: 'ID',
    },
    makesOffer: RICE_PRODUCTS.map((product) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Product',
        name: `${product.name} (Kemasan 5 Kg)`,
        description: product.description,
        category: product.category,
      },
      price: calculatePackagePrice(product.pricePerKg, 5),
      priceCurrency: 'IDR',
      availability: 'https://schema.org/InStock',
    })),
  };

  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-white text-[#171D18] antialiased selection:bg-[#4D8B43]/20 selection:text-[#173D2B]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
