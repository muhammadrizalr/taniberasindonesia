/**
 * Konfigurasi Bisnis Pusat TaniBeras.com
 * ---------------------------------------------------------------------------
 * Ubah nomor WhatsApp, area layanan, harga acuan per kg, berat kemasan,
 * priceType, dan template pesan otomatis WhatsApp langsung dari file ini
 * tanpa perlu mengedit komponen UI.
 */

/** @typedef {'market_estimate' | 'confirmed_selling_price'} PriceType */

/**
 * @typedef {Object} BusinessProductConfig
 * @property {string} id
 * @property {string} slug
 * @property {string} name
 * @property {string} qualityLabel
 * @property {'Beras Medium' | 'Beras Super'} category
 * @property {number} pricePerKg
 * @property {PriceType} priceType
 * @property {string} variety
 * @property {string} textureNote
 * @property {string} description
 * @property {string} image
 * @property {string} imageAlt
 * @property {boolean} [featured]
 */

export const businessConfig = {
  businessName: 'TaniBeras',
  domain: 'taniberas.com',
  tagline: 'Modern Agriculture, Sustainable Farming, Premium Rice',

  whatsapp: {
    localNumber: '085190861712',
    internationalNumber: '6285190861712',
    displayNumber: '0851-9086-1712',
    baseUrl: 'https://wa.me/6285190861712',
    adminGreetingMessage:
      'Halo Admin TaniBeras, saya ingin berkonsultasi mengenai ketersediaan beras dan pengiriman untuk wilayah Malang.',
    orderButtonGreeting:
      'Halo TaniBeras, saya ingin menanyakan harga terbaru, stok beras, dan informasi pengiriman untuk wilayah Malang.',
  },

  serviceArea: {
    city: 'Kota Malang',
    regency: 'Kabupaten Malang',
    province: 'Jawa Timur',
    country: 'Indonesia',
    shortLocation: 'Malang, Jawa Timur, Indonesia',
    badgeLabel: 'Malang Area Only',
    coverageAreas: ['Kota Malang', 'Kabupaten Malang'],
    malangDistrictHighlights: {
      kotaMalang: ['Klojen', 'Blimbing', 'Lowokwaru', 'Sukun', 'Kedungkandang'],
      kabupatenMalang: [
        'Kepanjen',
        'Singosari',
        'Lawang',
        'Karangploso',
        'Dau',
        'Pakis',
        'Bululawang',
      ],
    },
    deliveryNotice:
      'Kami melayani pemesanan dan pengiriman khusus wilayah Malang. Untuk sementara, layanan belum tersedia di luar wilayah Malang.',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Kota+Malang,+Jawa+Timur,+Indonesia&z=11&output=embed',
    mapsViewUrl:
      'https://www.google.com/maps/search/?api=1&query=Malang,+Jawa+Timur,+Indonesia',
  },

  operatingHours: 'Senin - Sabtu: 08.00 - 17.00 WIB',

  packagingWeightsKg: [5, 10],

  priceDisclaimer:
    'Harga merupakan estimasi berdasarkan referensi pasar wilayah Malang dan dapat berubah mengikuti stok serta kondisi pasar.',

  priceTypeLabels: {
    market_estimate: 'Estimasi Harga Pasar',
    confirmed_selling_price: 'Harga Produk',
  },

  whatsappMessageTemplate: {
    intro: 'Halo TaniBeras, saya ingin menanyakan harga produk.',
    closing:
      'Apakah produk tersedia?\nMohon informasi harga terbaru dan biaya pengiriman untuk wilayah Malang.',
  },

  /** @type {BusinessProductConfig[]} */
  products: [
    {
      id: 'tb-medium-2',
      slug: 'beras-medium-ii',
      name: 'Beras Medium II',
      qualityLabel: 'Kualitas Medium II',
      category: 'Beras Medium',
      pricePerKg: 16500,
      priceType: 'market_estimate',
      variety: 'Setra Ramos · Giling Bersih',
      textureNote: 'Tekstur seimbang untuk konsumsi harian keluarga & usaha kuliner',
      description:
        'Pilihan beras harian yang bersih tanpa bahan pemutih dengan tekstur nasi seimbang dan tidak mudah basi. Cocok untuk kebutuhan rumah tangga maupun warung makan di wilayah Malang.',
      image: '/images/rice-packaging.jpg',
      imageAlt: 'Kemasan Beras Medium II TaniBeras dengan bulir beras bersih alami',
      featured: false,
    },
    {
      id: 'tb-medium-1',
      slug: 'beras-medium-i',
      name: 'Beras Medium I',
      qualityLabel: 'Kualitas Medium I',
      category: 'Beras Medium',
      pricePerKg: 16750,
      priceType: 'market_estimate',
      variety: 'Ciherang Pilihan · Sortasi Rapi',
      textureNote: 'Lebih pulen, butir utuh terjaga, kadar air terkontrol',
      description:
        'Varian medium unggulan dengan tingkat keutuhan butir lebih baik dan warna putih alami. Menghasilkan nasi pulen sedang yang cocok untuk berbagai hidangan keluarga Indonesia.',
      image: '/images/rice-milling.jpg',
      imageAlt: 'Bulir Beras Medium I hasil penggilingan modern yang bersih dan seragam',
      featured: true,
    },
    {
      id: 'tb-super-2',
      slug: 'beras-super-ii',
      name: 'Beras Super II',
      qualityLabel: 'Kualitas Super II',
      category: 'Beras Super',
      pricePerKg: 16900,
      priceType: 'market_estimate',
      variety: 'Padi Pilihan · Sosoh Tinggi',
      textureNote: 'Butir bening seragam, pulen lembut, aroma alami segar',
      description:
        'Beras kelas super dengan tingkat kepatahan minimal dan proses penyosohan higienis. Menghasilkan nasi yang lembut, wangi alami, serta cocok untuk rumah tangga dan katering Malang.',
      image: '/images/rice-bowls.jpg',
      imageAlt: 'Sajian Beras Super II TaniBeras berkualitas tinggi dalam mangkuk keramik',
      featured: true,
    },
    {
      id: 'tb-super-1',
      slug: 'beras-super-i',
      name: 'Beras Super I',
      qualityLabel: 'Kualitas Super I',
      category: 'Beras Super',
      pricePerKg: 17450,
      priceType: 'market_estimate',
      variety: 'Grade Utama · Pulen Harum',
      textureNote: 'Butir panjang kepala utuh, sangat pulen, tanpa pemutih',
      description:
        'Kualitas terbaik dalam koleksi TaniBeras dari panen pilihan dengan sortasi warna presisi. Memberikan rasa nasi yang pulen, gurih alami, dan tampilan bersih mengilap alami di meja makan.',
      image: '/images/harvest-modern.jpg',
      imageAlt: 'Panen padi pilihan untuk menghasilkan Beras Super I kualitas terbaik TaniBeras',
      featured: true,
    },
  ],
};

export default businessConfig;
