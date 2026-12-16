export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  layoutSlot: 'tall-left' | 'wide-top-right' | 'small-mid-right' | 'small-low-right' | 'wide-bottom-left' | 'wide-bottom-right';
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: 'shield-check' | 'sprout' | 'factory' | 'truck';
}

export interface FarmingStage {
  step: number;
  title: string;
  shortLabel: string;
  summary: string;
  checkpoint: string;
  image: string;
  imageAlt: string;
  iconName: 'shovel' | 'sprout' | 'droplets' | 'wheat' | 'cog' | 'package' | 'truck';
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  image: string;
  imageAlt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Hamparan Sawah Hijau dari Udara',
    description:
      'Lahan terasering subur dengan tata air terpadu yang menjaga kesuburan tanah sepanjang musim tanam.',
    image: '/images/hero-paddy.jpg',
    imageAlt: 'Pemandangan udara hamparan persawahan hijau yang luas di Indonesia saat pagi hari',
    layoutSlot: 'tall-left',
  },
  {
    id: 'gal-2',
    title: 'Petani Merawat & Menanam Padi',
    description:
      'Pendampingan agronomi langsung di lapangan bersama petani mitra untuk memastikan pertumbuhan bibit optimal.',
    image: '/images/farmer-field.jpg',
    imageAlt: 'Petani mitra sedang memeriksa pertumbuhan tanaman padi di sawah',
    layoutSlot: 'wide-top-right',
  },
  {
    id: 'gal-3',
    title: 'Proses Panen Tepat Waktu',
    description:
      'Pemanenan serentak saat bulir menguning sempurna menggunakan mesin panen terukur agar susut hasil minimal.',
    image: '/images/harvest-modern.jpg',
    imageAlt: 'Mesin pemanen padi modern beroperasi di hamparan sawah menguning',
    layoutSlot: 'small-mid-right',
  },
  {
    id: 'gal-4',
    title: 'Teknologi Pengolahan Gabah',
    description:
      'Pengeringan dan penggilingan modern menjaga kadar air ideal serta keutuhan setiap butir beras.',
    image: '/images/rice-milling.jpg',
    imageAlt: 'Proses penggilingan gabah menjadi beras putih bersih menggunakan mesin modern',
    layoutSlot: 'small-low-right',
  },
  {
    id: 'gal-5',
    title: 'Ragam Varietas Beras Pilihan',
    description:
      'Dari beras putih pulen hingga beras merah dan hitam organik kaya nutrisi dari sentra panen nusantara.',
    image: '/images/rice-bowls.jpg',
    imageAlt: 'Ragam varietas beras pilihan Indonesia tersaji rapi di atas kain linen',
    layoutSlot: 'wide-bottom-left',
  },
  {
    id: 'gal-6',
    title: 'Hasil Beras Siap Dikemas',
    description:
      'Pengemasan higienis berlapis aman yang mempertahankan aroma alami dan kebersihan hingga meja makan.',
    image: '/images/rice-packaging.jpg',
    imageAlt: 'Kemasan beras premium TaniBeras siap distribusi ke rumah tangga',
    layoutSlot: 'wide-bottom-right',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'wc-1',
    number: '01',
    title: 'Quality Selection',
    description:
      'Produk dipilih dengan memperhatikan standar mutu gabah, kadar air terjaga, serta keutuhan bulir di setiap tahap panen.',
    iconName: 'shield-check',
  },
  {
    id: 'wc-2',
    number: '02',
    title: 'Direct from Farmers',
    description:
      'Mendukung hubungan kemitraan langsung dengan petani lokal dan kelompok tani tanpa rantai perantara yang panjang.',
    iconName: 'sprout',
  },
  {
    id: 'wc-3',
    number: '03',
    title: 'Quality Processing',
    description:
      'Proses pengeringan, penggilingan, penyortiran warna, dan pengemasan higienis tanpa bahan pemutih maupun pengawet.',
    iconName: 'factory',
  },
  {
    id: 'wc-4',
    number: '04',
    title: 'Trusted Distribution',
    description:
      'Sistem distribusi yang mengutamakan pelayanan responsif, ketepatan jadwal pengiriman, dan kejelasan informasi pesanan.',
    iconName: 'truck',
  },
];

export const FARMING_STAGES: FarmingStage[] = [
  {
    step: 1,
    title: 'Persiapan Lahan',
    shortLabel: 'Persiapan Lahan',
    summary:
      'Pengolahan tanah menggunakan pupuk organik dasar, penyeimbangan pH tanah, serta pembersihan saluran irigasi agar akar padi tumbuh kuat.',
    checkpoint: 'Uji kesuburan tanah & tata air irigasi primer',
    image: '/images/hero-paddy.jpg',
    imageAlt: 'Lahan sawah terasering yang telah diolah siap untuk penanaman padi',
    iconName: 'shovel',
  },
  {
    step: 2,
    title: 'Penanaman Padi',
    shortLabel: 'Penanaman',
    summary:
      'Bibit varietas unggul bersertifikat ditanam dengan jarak tanam teratur (sistem jajar legowo) untuk memaksimalkan paparan sinar matahari.',
    checkpoint: 'Seleksi benih unggul & tanam serempak',
    image: '/images/farmer-field.jpg',
    imageAlt: 'Petani menanam dan merawat bibit padi muda di sawah hijau',
    iconName: 'sprout',
  },
  {
    step: 3,
    title: 'Perawatan Tanaman',
    shortLabel: 'Perawatan',
    summary:
      'Pemantauan hama terpadu, pengaturan debit air berkala, serta pemupukan berimbang ramah lingkungan hingga fase pengisian bulir.',
    checkpoint: 'Pengendalian hama terpadu & nutrisi berimbang',
    image: '/images/farmer-field.jpg',
    imageAlt: 'Petani memeriksa bulir padi pada fase pertumbuhan aktif',
    iconName: 'droplets',
  },
  {
    step: 4,
    title: 'Proses Panen',
    shortLabel: 'Panen',
    summary:
      'Pemanenan dilakukan saat tingkat kematangan gabah mencapai 90–95% kuning bernas menggunakan combine harvester untuk menjaga mutu gabah.',
    checkpoint: 'Panen tepat umur & minim kehilangan hasil',
    image: '/images/harvest-modern.jpg',
    imageAlt: 'Mesin pemanen modern memanen padi kuning siap olah',
    iconName: 'wheat',
  },
  {
    step: 5,
    title: 'Pengolahan Gabah',
    shortLabel: 'Pengolahan',
    summary:
      'Gabah kering panen diturunkan kadar airnya hingga di bawah 14%, lalu digiling dan disortir secara presisi untuk memisahkan menir dan kotoran.',
    checkpoint: 'Kadar air < 14% & sortasi butir bersih',
    image: '/images/rice-milling.jpg',
    imageAlt: 'Beras putih hasil gilingan mengalir bersih dari mesin penggilingan',
    iconName: 'cog',
  },
  {
    step: 6,
    title: 'Pengemasan Beras',
    shortLabel: 'Pengemasan',
    summary:
      'Beras pilihan ditimbang akurat dalam kemasan praktis 5 Kg dan 10 Kg menggunakan material rapat udara untuk menjaga kesegaran hingga ke dapur Anda.',
    checkpoint: 'Timbang presisi 5 Kg & 10 Kg · segel higienis',
    image: '/images/rice-packaging.jpg',
    imageAlt: 'Kemasan beras TaniBeras siap kirim dengan segel kualitas',
    iconName: 'package',
  },
  {
    step: 7,
    title: 'Distribusi ke Konsumen',
    shortLabel: 'Distribusi',
    summary:
      'Produk disalurkan langsung dari gudang mutu ke dapur keluarga, restoran, dan mitra distribusi dengan koordinasi cepat melalui WhatsApp.',
    checkpoint: 'Pengiriman terjadwal & konfirmasi pesanan langsung',
    image: '/images/rice-bowls.jpg',
    imageAlt: 'Beras siap masak tersaji bersih di meja keluarga',
    iconName: 'truck',
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'Tentang TaniBeras',
  title: 'Growing Together for a Better Future',
  lead: 'TaniBeras hadir sebagai jembatan langsung antara dedikasi petani padi Indonesia dengan kebutuhan pangan berkualitas di setiap meja makan.',
  paragraphs: [
    'Selama bertahun-tahun, petani sering menghadapi rantai pasok yang panjang sementara konsumen kesulitan memastikan asal dan kesegaran beras yang mereka beli. TaniBeras membangun kemitraan terpadu mulai dari pendampingan budidaya, penyerapan hasil panen dengan harga yang adil, hingga pengolahan pascapanen berstandar tinggi.',
    'Setiap karung beras yang dikirim membawa jaminan ketelusuran asal panen, proses penggilingan yang bersih tanpa bahan kimia tambahan, serta semangat keberlanjutan bagi ekosistem pertanian lokal.',
  ],
  highlights: [
    'Kemitraan adil dan transparan bersama kelompok tani lokal',
    'Standar pascapanen terjaga dari pengeringan hingga pengemasan',
    'Layanan pemesanan langsung tanpa perantara rumit',
  ],
};

export const ARTICLES: ArticleItem[] = [
  {
    id: 'art-1',
    slug: 'mengenal-jenis-beras-di-indonesia',
    title: 'Mengenal Jenis Beras di Indonesia dan Karakteristik Masaknya',
    category: 'Edukasi Pangan',
    date: '12 November 2026',
    readTime: '4 menit baca',
    excerpt:
      'Memahami perbedaan tekstur pulen, pera, aroma Pandan Wangi, hingga keunggulan nutrisi beras merah dan hitam nusantara.',
    content: [
      'Indonesia memiliki kekayaan varietas padi yang sangat beragam, masing-masing menghasilkan karakteristik nasi yang unik. Memahami jenis beras membantu keluarga maupun pelaku usaha kuliner memilih bahan baku paling sesuai untuk setiap hidangan.',
      'Beras bertekstur pulen seperti Ciherang, Mentik Susu, dan Pandan Wangi memiliki kadar amilosa lebih rendah sehingga menghasilkan nasi yang lembut, sedikit lengket, dan harum saat hangat. Jenis ini sangat digemari sebagai nasi putih santap harian.',
      'Sementara itu, beras khusus seperti Beras Merah dan Beras Hitam mempertahankan lapisan kulit ari (bekatul) yang kaya serat pangan, vitamin B kompleks, serta antioksidan antosianin. Mengombinasikan konsumsi beras putih premium dan beras khusus menjadi pilihan cerdas untuk gizi seimbang.',
    ],
    image: '/images/rice-bowls.jpg',
    imageAlt: 'Berbagai jenis beras Indonesia mulai dari putih, merah, hingga hitam dalam mangkuk keramik',
  },
  {
    id: 'art-2',
    slug: 'cara-memilih-beras-berkualitas',
    title: 'Cara Memilih Beras Berkualitas yang Bersih dan Alami',
    category: 'Panduan Konsumen',
    date: '28 Oktober 2026',
    readTime: '3 menit baca',
    excerpt:
      'Kenali ciri fisik bulir beras yang tidak menggunakan pemutih, aroma segar alami, serta tingkat keutuhan butir yang ideal.',
    content: [
      'Beras berkualitas baik tidak harus berwarna putih mengilap seperti kapur. Justru, beras alami umumnya berwarna putih agak bening atau sedikit kekuningan lembut dengan permukaan yang tidak licin berminyak.',
      'Perhatikan aroma beras sebelum membeli: beras segar hasil panen baru memiliki wangi lembut khas padi atau pandan tanpa bau apek, tengik, maupun aroma kimia menyengat.',
      'Selain itu, periksa tingkat keutuhan butir. Persentase butir patah (menir) yang rendah menandakan proses pengeringan dan penggilingan dilakukan pada kadar air ideal sehingga nasi tidak mudah lembek atau menggumpal saat dimasak.',
    ],
    image: '/images/rice-packaging.jpg',
    imageAlt: 'Bulir beras putih utuh dan bersih di atas sendok kayu di samping kemasan kraft',
  },
  {
    id: 'art-3',
    slug: 'proses-panen-padi-modern',
    title: 'Proses Panen Padi Modern untuk Menjaga Mutu Gabah',
    category: 'Teknologi Tani',
    date: '15 Oktober 2026',
    readTime: '5 menit baca',
    excerpt:
      'Bagaimana penggunaan mesin pemanen terukur mengurangi susut panen dan mempercepat pengeringan gabah petani.',
    content: [
      'Tahap pemanenan menjadi titik krusial yang menentukan kualitas beras di meja makan. Pemanenan yang terlambat dapat menyebabkan bulir retak di lapangan, sementara panen terlalu dini menghasilkan banyak gabah hampa.',
      'Melalui pemanfaatan mesin combine harvester di lahan mitra, proses potong, rontok, hingga pembersihan awal gabah dapat diselesaikan dalam satu alur kerja cepat. Hal ini memangkas kehilangan hasil (losses) hingga lebih dari setengah dibanding metode konvensional.',
      'Gabah segar yang segera masuk ke fasilitas pengeringan terkontrol juga terhindar dari risiko jamur dan perubahan warna kuning, menghasilkan beras yang lebih bersih dan awet.',
    ],
    image: '/images/harvest-modern.jpg',
    imageAlt: 'Mesin combine harvester bekerja memanen hamparan padi yang sudah menguning',
  },
  {
    id: 'art-4',
    slug: 'mengenal-pertanian-berkelanjutan',
    title: 'Mengenal Pertanian Berkelanjutan di Sentra Padi Lokal',
    category: 'Keberlanjutan',
    date: '02 Oktober 2026',
    readTime: '4 menit baca',
    excerpt:
      'Praktik rotasi tanam, pemupukan organik terukur, dan efisiensi irigasi demi menjaga produktivitas tanah jangka panjang.',
    content: [
      'Pertanian berkelanjutan berfokus pada keseimbangan antara hasil panen yang tinggi hari ini dengan terjaganya kesuburan lahan untuk generasi mendatang.',
      'Di lahan mitra TaniBeras, petani didorong memanfaatkan kembali jerami panen menjadi kompos alami dan menerapkan pengendalian hama terpadu yang menjaga populasi musuh alami di ekosistem sawah.',
      'Dengan tata air berselang (intermittent irrigation), penggunaan air sawah menjadi lebih hemat tanpa mengurangi produktivitas anakan padi.',
    ],
    image: '/images/hero-paddy.jpg',
    imageAlt: 'Lanskap persawahan hijau berkelanjutan dengan sistem irigasi terpadu',
  },
  {
    id: 'art-5',
    slug: 'tips-menyimpan-beras-agar-awet',
    title: 'Tips Menyimpan Beras di Rumah Agar Awet dan Bebas Kutu',
    category: 'Tips Dapur',
    date: '19 September 2026',
    readTime: '3 menit baca',
    excerpt:
      'Langkah praktis memilih wadah kedap udara, mengatur kelembapan dapur, dan bahan alami pencegah kutu beras.',
    content: [
      'Meskipun beras memiliki daya simpan panjang, penyimpanan di ruang lembap atau dekat sumber panas kompor dapat memicu bau apek dan pertumbuhan kutu beras.',
      'Pindahkan beras dari karung ke wadah penyimpanan bertutup rapat (kedap udara) yang diletakkan di tempat sejuk, kering, dan tidak terkena sinar matahari langsung.',
      'Anda juga dapat menyelipkan beberapa lembar daun salam kering atau siung bawang putih utuh ke dalam wadah beras sebagai pengusir hama alami tanpa memengaruhi rasa nasi.',
    ],
    image: '/images/rice-milling.jpg',
    imageAlt: 'Beras putih segar tersimpan dalam keranjang anyaman alami setelah digiling',
  },
];
