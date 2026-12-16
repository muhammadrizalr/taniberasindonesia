import { businessConfig } from '@/businessConfig';

export interface PartnerItem {
  id: string;
  name: string;
  role: string;
}

export interface ImpactMetric {
  id: string;
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

export const siteConfig = {
  brandName: businessConfig.businessName,
  domain: businessConfig.domain,
  tagline: businessConfig.tagline,
  whatsapp: {
    adminPhone: businessConfig.whatsapp.internationalNumber,
    localPhone: businessConfig.whatsapp.localNumber,
    displayPhone: businessConfig.whatsapp.displayNumber,
    baseUrl: businessConfig.whatsapp.baseUrl,
    defaultGreeting: businessConfig.whatsapp.orderButtonGreeting,
    adminGreeting: businessConfig.whatsapp.adminGreetingMessage,
  },
  serviceArea: businessConfig.serviceArea,
  contact: {
    locationLabel: businessConfig.serviceArea.shortLocation,
    coverageText: businessConfig.serviceArea.coverageAreas.join(' & '),
    operatingHours: businessConfig.operatingHours,
    mapsEmbedUrl: businessConfig.serviceArea.mapsEmbedUrl,
    mapsDirectionsUrl: businessConfig.serviceArea.mapsViewUrl,
  },
  heroStats: {
    rating: '4.9',
    reviewCount: '1.458 ulasan pelanggan',
    partnerFarmers: '8.000+ Mitra Petani',
    harvestQuality: 'Kadar Air Terjaga < 14%',
    harvestSummary: 'Layanan Khusus Wilayah Malang',
  },
  partners: [
    { id: 'p1', name: 'Mitra Petani Nusantara', role: 'Mitra Petani' },
    { id: 'p2', name: 'Kelompok Tani Subur Makmur', role: 'Kelompok Tani' },
    { id: 'p3', name: 'Sentra Distributor Pangan', role: 'Distributor' },
    { id: 'p4', name: 'Agro Sarana Mandiri', role: 'Supplier Pertanian' },
    { id: 'p5', name: 'Jaringan Distribusi Lestari', role: 'Mitra Distribusi' },
    { id: 'p6', name: 'Koperasi Lumbung Padi', role: 'Kelompok Tani' },
  ] satisfies PartnerItem[],
  /**
   * Angka placeholder ilustratif yang dapat disesuaikan dengan data operasional aktual perusahaan.
   */
  impactMetrics: [
    {
      id: 'farmers',
      target: 8,
      suffix: 'K+',
      label: 'Petani Terhubung',
      detail: 'Target & kapasitas kemitraan petani binaan',
    },
    {
      id: 'production',
      target: 3,
      suffix: 'M+',
      label: 'Hasil Produksi (Kg)',
      detail: 'Proyeksi volume gabah & beras terkelola',
    },
    {
      id: 'regions',
      target: 7,
      suffix: '+',
      label: 'Sentra Mitra Panen',
      detail: 'Pasokan gabah terpilih untuk distribusi Malang',
    },
    {
      id: 'customers',
      target: 5,
      suffix: 'K+',
      label: 'Pelanggan Aktif',
      detail: 'Keluarga, restoran, & mitra usaha Malang',
    },
  ] satisfies ImpactMetric[],
  impactFootnote:
    '*Angka di atas merupakan data contoh terkonfigurasi dan dapat disesuaikan kapan saja dengan laporan bisnis aktual TaniBeras.com.',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
  ],
};
