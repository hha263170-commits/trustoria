/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Package, ServiceItem, GalleryItem, TestimonialItem, BlogItem, FAQItem, SEOSettings, PageContent, MediaFile, ContactSubmission, TeamMember } from './types';

const SUPABASE_IMAGE_BASE_URL = 'https://lebpghjkkpusqrusgrnp.supabase.co/storage/v1/object/public/uploads';
const supabaseImage = (fileName: string) => `${SUPABASE_IMAGE_BASE_URL}/${fileName}`;

const SUPABASE_IMAGES = {
  teamSarah: supabaseImage('1782890966602_12.png'),
  teamAndra: supabaseImage('1782890988405_13.png'),
  teamVania: supabaseImage('1782891000470_14.png'),
  weddingHero: supabaseImage('1782891012856_15.png'),
  receptionDecor: supabaseImage('1782891026179_17.png'),
  weddingCoordinator: supabaseImage('1782891042008_16.png'),
  engagementRings: supabaseImage('1782891539382_12.png'),
  outdoorVenue: supabaseImage('1782891683787_12.png'),
  intimateWedding: supabaseImage('1782891692442_17.png'),
  traditionalWedding: supabaseImage('1782891698475_17.png'),
  luxuryWedding: supabaseImage('1782953981908_12.png'),
  destinationWedding: supabaseImage('1782953993116_15.png'),
  vendorManagement: supabaseImage('1782954000926_17.png'),
  rundownTimeline: supabaseImage('1782954234853_16.png'),
  brideCloseUp: supabaseImage('1782954242482_15.png'),
  groomGettingReady: supabaseImage('1782954252679_13.png'),
  testimonialRianAmanda: supabaseImage('1782954683835_12.png'),
  testimonialAdityaSekar: supabaseImage('1782954690125_15.png'),
} as const;

// Initial Seed Data for Team
export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'tm1',
    name: 'Sarah Callista',
    role: 'Founder & Lead Wedding Planner',
    photo: SUPABASE_IMAGES.teamSarah,
    instagram: '@sarahcallista',
    linkedin: 'sarah-callista',
    sortOrder: 1
  },
  {
    id: 'tm2',
    name: 'Andra Wijaya',
    role: 'Chief Field Coordinator',
    photo: SUPABASE_IMAGES.teamAndra,
    instagram: '@andra_wijaya',
    linkedin: 'andra-wijaya',
    sortOrder: 2
  },
  {
    id: 'tm3',
    name: 'Vania Clarissa',
    role: 'Lead Decor & Creative Director',
    photo: SUPABASE_IMAGES.teamVania,
    instagram: '@vaniaclarissa',
    linkedin: 'vania-clarissa',
    sortOrder: 3
  }
];

// Initial Seed Data in Bahasa Indonesia
export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Full Wedding Organizer',
    description: 'Perencanaan menyeluruh dari awal hingga akhir, termasuk pemilihan vendor, budgeting, manajemen rundown, dan koordinasi penuh di hari H.',
    iconName: 'Sparkles',
    image: SUPABASE_IMAGES.weddingHero,
    status: 'Active'
  },
  {
    id: 's2',
    title: 'Wedding Planner',
    description: 'Membantu Anda merancang konsep pernikahan impian, mencocokkan vendor terbaik, serta merencanakan seluruh detail sebelum hari bahagia tiba.',
    iconName: 'Compass',
    image: SUPABASE_IMAGES.receptionDecor,
    status: 'Active'
  },
  {
    id: 's3',
    title: 'Wedding Day Coordinator',
    description: 'Layanan koordinasi profesional pada hari pernikahan. Kami mengawasi jalannya seluruh acara agar sesuai dengan jadwal dan rencana.',
    iconName: 'CalendarRange',
    image: SUPABASE_IMAGES.weddingCoordinator,
    status: 'Active'
  },
  {
    id: 's4',
    title: 'Engagement Organizer',
    description: 'Menyusun rangkaian acara pertunangan atau lamaran yang intim, hangat, dan berkesan bersama keluarga besar kedua belah pihak.',
    iconName: 'HeartHandshake',
    image: SUPABASE_IMAGES.engagementRings,
    status: 'Active'
  },
  {
    id: 's5',
    title: 'Akad Organizer',
    description: 'Fokus koordinasi pada momen sakral Akad Nikah atau Pemberkatan. Kami memastikan setiap detail prosesi berjalan khidmat dan lancar.',
    iconName: 'BookOpen',
    image: SUPABASE_IMAGES.outdoorVenue,
    status: 'Active'
  },
  {
    id: 's6',
    title: 'Intimate Wedding',
    description: 'Spesialisasi dalam mengemas pernikahan berskala kecil (di bawah 150 tamu) agar terasa sangat eksklusif, hangat, dan personal.',
    iconName: 'Wine',
    image: SUPABASE_IMAGES.intimateWedding,
    status: 'Active'
  },
  {
    id: 's7',
    title: 'Traditional Wedding',
    description: 'Pernikahan adat Nusantara (Jawa, Sunda, Minang, dll) yang digarap secara matang dengan mempertahankan keaslian pakem adat luhur.',
    iconName: 'Flower',
    image: SUPABASE_IMAGES.traditionalWedding,
    status: 'Active'
  },
  {
    id: 's8',
    title: 'Luxury Wedding',
    description: 'Pernikahan skala megah bertema agung (Grand Ballroom/Outdoor Royal) yang membutuhkan detail kemewahan tinggi dan koordinasi kompleks.',
    iconName: 'Crown',
    image: SUPABASE_IMAGES.luxuryWedding,
    status: 'Active'
  },
  {
    id: 's9',
    title: 'Destination Wedding',
    description: 'Perencanaan dan koordinasi pernikahan di destinasi luar kota atau luar pulau (seperti Bali atau Lombok) termasuk akomodasi tamu.',
    iconName: 'MapPin',
    image: SUPABASE_IMAGES.destinationWedding,
    status: 'Active'
  },
  {
    id: 's10',
    title: 'Vendor Management',
    description: 'Melakukan negosiasi, kurasi, penyelarasan kontrak, dan koordinasi intensif dengan seluruh vendor eksternal pilihan Anda.',
    iconName: 'Briefcase',
    image: SUPABASE_IMAGES.vendorManagement,
    status: 'Active'
  },
  {
    id: 's11',
    title: 'Rundown & Timeline',
    description: 'Penyusunan jadwal acara hari H secara mendetail dari menit ke menit serta pengawasan ketat terhadap eksekusi jadwal tersebut.',
    iconName: 'Clock',
    image: SUPABASE_IMAGES.rundownTimeline,
    status: 'Active'
  },
  {
    id: 's12',
    title: 'Wedding Consultation',
    description: 'Sesi diskusi mendalam bersama konsultan senior kami untuk membahas persiapan awal, estimasi anggaran, dan solusi tantangan wedding Anda.',
    iconName: 'MessageSquareText',
    image: SUPABASE_IMAGES.weddingHero,
    status: 'Active'
  }
];

export const INITIAL_PACKAGES: Package[] = [
  {
    id: 'p1',
    title: 'Silver Package',
    slug: 'silver-package',
    price: 18500000,
    discountPrice: 15900000,
    category: 'Intimate / Medium',
    description: 'Paket koordinasi hari H profesional yang sangat cocok bagi pasangan mandiri yang telah memilih vendor sendiri namun menginginkan ketenangan penuh saat pelaksanaan acara berlangsung.',
    features: [
      '5 Orang Professional Crews di hari H',
      'Koordinasi teknis 1 bulan sebelum hari H',
      'Penyusunan Rundown Detil Acara',
      'Technical Meeting dengan semua Vendor (1x)',
      'Koordinasi Akad / Pemberkatan & Resepsi',
      'Maksimal tamu undangan 300 orang / 150 undangan',
      'Penyediaan Standard Wedding Equipment (HT, Clipboard, Alat Prokes)'
    ],
    thumbnail: SUPABASE_IMAGES.brideCloseUp,
    gallery: [
      SUPABASE_IMAGES.brideCloseUp,
      SUPABASE_IMAGES.rundownTimeline
    ],
    status: 'Published',
    sortOrder: 1,
    seoTitle: 'Silver Wedding Organizer Package - Trustoria',
    seoDescription: 'Layanan koordinasi profesional hari H untuk pernikahan intimate berkapasitas 300 tamu di Jabodetabek.'
  },
  {
    id: 'p2',
    title: 'Gold Package',
    slug: 'gold-package',
    price: 29500000,
    discountPrice: 26000000,
    category: 'Full Wedding Organizer',
    description: 'Paket komprehensif dari Trustoria yang merangkum bimbingan perencanaan intensif dari 6 bulan sebelum pernikahan, ideal bagi pasangan sibuk yang menginginkan pendampingan menyeluruh.',
    features: [
      '8 Orang Professional Crews di hari H',
      'Pendampingan perencanaan sejak 6 bulan sebelum hari H',
      'Konsultasi Tanpa Batas (Online & Offline)',
      'Rekomendasi & Kurasi Vendor Terbaik',
      'Manajemen Anggaran (Budgeting Tracker)',
      'Penyusunan Konsep & Moodboard Pernikahan',
      'Sesi Latihan (Rehearsal) sebelum hari H',
      'Maksimal tamu undangan 800 orang / 400 undangan'
    ],
    thumbnail: SUPABASE_IMAGES.weddingHero,
    gallery: [
      SUPABASE_IMAGES.weddingHero,
      SUPABASE_IMAGES.receptionDecor,
      SUPABASE_IMAGES.weddingCoordinator
    ],
    status: 'Published',
    sortOrder: 2,
    seoTitle: 'Gold Package Premium Wedding Organizer - Trustoria',
    seoDescription: 'Perencanaan dan pengorganisasian pernikahan komprehensif dari Trustoria Wedding Organizer mulai 6 bulan sebelum hari H.'
  },
  {
    id: 'p3',
    title: 'Platinum Package',
    slug: 'platinum-package',
    price: 45000000,
    discountPrice: 39500000,
    category: 'Elite Custom Wedding',
    description: 'Dirancang bagi Anda yang memimpikan perayaan berkelas dengan tingkat kerumitan tinggi. Paket ini menggaransi pelayanan VVIP untuk keluarga besar dan penanganan detail bernilai seni tinggi.',
    features: [
      '12 Orang Professional Crews VVIP di hari H',
      'Dedicated Planner & Koordinator Khusus Keluarga',
      'Pendampingan penuh sejak 10 bulan sebelum hari H',
      'Koordinasi menyeluruh dengan vendor katering, dekorasi megah, & hiburan',
      'Layanan RSVP online & offline tamu undangan',
      'Manajemen tata lampu (lighting design) & efek khusus',
      'Layanan penjemputan & manajemen hotel keluarga inti (2 malam)',
      'Maksimal tamu undangan 1500 orang / 750 undangan',
      'Premium Box Gift & Souvenir Coordinator'
    ],
    thumbnail: SUPABASE_IMAGES.luxuryWedding,
    gallery: [
      SUPABASE_IMAGES.luxuryWedding,
      SUPABASE_IMAGES.outdoorVenue,
      SUPABASE_IMAGES.vendorManagement
    ],
    status: 'Published',
    sortOrder: 3,
    seoTitle: 'Platinum Grand Wedding Organizer - Trustoria',
    seoDescription: 'Paket pernikahan mewah skala besar dengan pendampingan VVIP 10 bulan dan manajemen RSVP tamu lengkap.'
  },
  {
    id: 'p4',
    title: 'Luxury Destination Package',
    slug: 'luxury-destination-package',
    price: 60000000,
    discountPrice: 52500000,
    category: 'Destination / Royal',
    description: 'Layanan eksklusif pernikahan destinasi impian di Bali, Lombok, atau lokasi eksotis pilihan Anda. Kami menangani seluruh perizinan, koordinasi logistik lintas daerah, serta akomodasi tamu khusus.',
    features: [
      '10 Orang Crew Utama yang diterbangkan ke Lokasi',
      'Perencanaan intensif jarak jauh & kunjungan lokasi (3x)',
      'Koordinasi akomodasi, transportasi, & welcome dinner tamu',
      'Sinergi penuh dengan vendor lokal premium terverifikasi',
      'Pengurusan perizinan daerah, adat, & Kantor Urusan Agama setempat',
      'Intimate outdoor banquet setup management',
      'Koordinasi After-Party & Sunrise Breakfast Event',
      'Maksimal tamu undangan 200 orang (VVIP Focus)'
    ],
    thumbnail: SUPABASE_IMAGES.destinationWedding,
    gallery: [
      SUPABASE_IMAGES.destinationWedding,
      SUPABASE_IMAGES.engagementRings
    ],
    status: 'Published',
    sortOrder: 4,
    seoTitle: 'Luxury Destination Wedding Organizer - Trustoria',
    seoDescription: 'Wujudkan pernikahan pantai atau alam terbuka di Bali atau Lombok secara profesional tanpa kendala jarak bersama Trustoria.'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    url: SUPABASE_IMAGES.weddingHero,
    images: [
      SUPABASE_IMAGES.brideCloseUp,
      SUPABASE_IMAGES.rundownTimeline
    ],
    category: 'Wedding',
    altText: 'Prosesi pelepasan balon pernikahan romantis Trustoria',
    seoKeywords: 'pernikahan modern, wedding organizer jakarta'
  },
  {
    id: 'g2',
    url: SUPABASE_IMAGES.receptionDecor,
    images: [
      SUPABASE_IMAGES.luxuryWedding,
      SUPABASE_IMAGES.outdoorVenue
    ],
    category: 'Decoration',
    altText: 'Dekorasi meja perjamuan agung bertema emas pastel champagne',
    seoKeywords: 'dekorasi pernikahan, luxury banquet table'
  },
  {
    id: 'g3',
    url: SUPABASE_IMAGES.brideCloseUp,
    category: 'Bride',
    altText: 'Pengantin wanita mengenakan gaun putih anggun klasik',
    seoKeywords: 'gaun pengantin wanita, makeup pengantin'
  },
  {
    id: 'g4',
    url: SUPABASE_IMAGES.groomGettingReady,
    category: 'Groom',
    altText: 'Persiapan pengantin pria mengenakan jas formal hitam elegan',
    seoKeywords: 'groom suit, pengantin pria jas'
  },
  {
    id: 'g5',
    url: SUPABASE_IMAGES.engagementRings,
    category: 'Engagement',
    altText: 'Detail pertukaran cincin tunangan romantis luar ruangan',
    seoKeywords: 'engagement ring, cincin lamaran nusantara'
  },
  {
    id: 'g6',
    url: SUPABASE_IMAGES.outdoorVenue,
    category: 'Venue',
    altText: 'Altar pernikahan luar ruangan berpemandangan danau hijau',
    seoKeywords: 'outdoor wedding venue, altar pernikahan bali'
  },
  {
    id: 'g7',
    url: SUPABASE_IMAGES.luxuryWedding,
    category: 'Wedding',
    altText: 'Dansa pertama romantis pasangan pengantin baru di grand ballroom',
    seoKeywords: 'first dance wedding, ballroom luxury'
  },
  {
    id: 'g8',
    url: SUPABASE_IMAGES.traditionalWedding,
    category: 'Decoration',
    altText: 'Detail bunga mawar segar rona merah muda di sepanjang lorong pengantin',
    seoKeywords: 'dekorasi bunga segar, aisle wedding flowers'
  }
];

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rian & Amanda',
    weddingDate: '12 Oktober 2025',
    rating: 5,
    review: 'Sejak pertemuan pertama, kami sudah merasa sangat tenang bersama tim Trustoria. Mereka membantu mengelola katering, fotografer, dan dekorator tanpa ada yang terlewat. Di hari H, kami berdua benar-benar menikmati acara tanpa perlu memikirkan teknis apa pun. Semua tamu memuji susunan acara yang teratur dan rapi!',
    photo: SUPABASE_IMAGES.testimonialRianAmanda
  },
  {
    id: 't2',
    name: 'Aditya & Sekar',
    weddingDate: '4 November 2025',
    rating: 5,
    review: 'Pernikahan adat Jawa kami terasa sangat sakral dan berjalan sesuai pakem berkat kepiawaian kru Trustoria. Tim koordinator lapangannya sangat responsif, ramah, dan tanggap. Benar-benar komitmen tanpa kompromi untuk kenyamanan kami dan keluarga.',
    photo: SUPABASE_IMAGES.testimonialAdityaSekar
  },
  {
    id: 't3',
    name: 'Christian & Monica',
    weddingDate: '28 Desember 2025',
    rating: 5,
    review: 'Menggelar intimate destination wedding di tepi pantai Bali adalah impian kami yang terwujud sempurna berkat Trustoria. Manajemen logistik keluarga besar dari Jakarta terorganisir dengan rapi. Sangat merekomendasikan Luxury Destination Package mereka!',
    photo: SUPABASE_IMAGES.weddingHero
  }
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'fq1',
    question: 'Apakah bisa melakukan penyesuaian (custom) pada paket yang tersedia?',
    answer: 'Tentu saja. Semua paket kami bersifat fleksibel. Kami memahami bahwa setiap pasangan memiliki kebutuhan dan impian yang unik. Anda dapat mendiskusikan penambahan atau pengurangan item layanan dengan tim kami pada sesi konsultasi.'
  },
  {
    id: 'fq2',
    question: 'Apakah Trustoria melayani jasa pernikahan di luar kota?',
    answer: 'Ya, kami melayani jasa perencanaan dan koordinasi di luar kota maupun luar pulau (Destination Wedding) seperti Bali, Bandung, Surabaya, dan Lombok. Kami memiliki jaringan vendor lokal terverifikasi di berbagai daerah untuk memastikan standar kualitas yang sama.'
  },
  {
    id: 'fq3',
    question: 'Bagaimana sistem pembayaran dan berapa besaran DP yang diperlukan?',
    answer: 'Sistem pembayaran kami terbagi dalam beberapa termin yang mudah. Untuk mengamankan tanggal pernikahan (booking date), Anda hanya perlu membayar Down Payment (DP) awal sebesar 20%. Sisa pembayaran dapat dicicil hingga pelunasan dilakukan maksimal 2 minggu sebelum hari H.'
  },
  {
    id: 'fq4',
    question: 'Apakah kami bisa melakukan rapat koordinasi secara online?',
    answer: 'Sangat bisa. Kami menyediakan ruang virtual rapat berkala via Zoom atau Google Meet untuk menghemat waktu Anda. Segala berkas perencanaan seperti timeline kerja, budgeting sheet, dan rundown juga diunggah secara cloud agar dapat dipantau kapan saja.'
  },
  {
    id: 'fq5',
    question: 'Apakah Trustoria membantu mencarikan dan mengoordinasikan vendor luar?',
    answer: 'Ya, salah satu keunggulan kami adalah Vendor Management. Kami akan melakukan kurasi mendalam, menyodorkan beberapa alternatif vendor berkualitas tinggi yang sesuai dengan anggaran dan gaya pernikahan Anda, serta menegosiasikan harga terbaik.'
  }
];

export const INITIAL_BLOGS: BlogItem[] = [
  {
    id: 'b1',
    title: 'Panduan Lengkap Mempersiapkan Intimate Wedding di Tahun 2026',
    slug: 'panduan-intimate-wedding-2026',
    featuredImage: SUPABASE_IMAGES.receptionDecor,
    content: 'Pernikahan intimate kian populer karena memberikan kehangatan dan interaksi maksimal antarkeluarga. Dalam artikel ini, kita membahas kurasi tamu undangan, pemilihan tempat outdoor yang tepat, strategi alokasi budget dekorasi agar tetap mewah, serta pentingnya menyewa Wedding Organizer khusus yang memahami detail kecil yang hangat.',
    category: 'Tips & Tren',
    tags: ['Intimate', 'Tips Pernikahan', 'Budgeting'],
    status: 'Published',
    createdAt: '2026-05-12T10:00:00Z',
    readTime: '4 Menit Baca'
  },
  {
    id: 'b2',
    title: 'Menyinkronkan Adat Tradisional dengan Sentuhan Modern Elegant',
    slug: 'adat-tradisional-sentuhan-modern-elegant',
    featuredImage: SUPABASE_IMAGES.traditionalWedding,
    content: 'Menggabungkan tradisi leluhur yang khidmat dengan selera visual modern membutuhkan keahlian khusus. Pelajari bagaimana memadukan warna pastel pada kebaya tradisional Jawa, mengaransemen musik gamelan berpadu string modern, serta mendesain pelaminan adat berpencahayaan hangat kontemporer.',
    category: 'Inspirasi Gaya',
    tags: ['Tradisional', 'Dekorasi', 'Gaya'],
    status: 'Published',
    createdAt: '2026-06-01T14:30:00Z',
    readTime: '5 Menit Baca'
  }
];

export const INITIAL_SEO: SEOSettings = {
  metaTitle: 'Trustoria Wedding Organizer - Jasa Planner Pernikahan Mewah & Terpercaya',
  metaDescription: 'Wujudkan pernikahan impian yang mewah, elegan, dan tenang bersama Trustoria Wedding Organizer. Layanan wedding planner profesional, kreatif, dan berdedikasi tinggi di Indonesia.',
  openGraphImage: SUPABASE_IMAGES.weddingHero,
  twitterCard: 'summary_large_image',
  canonicalUrl: 'https://trustoria-wedding.com',
  schemaMarkup: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Trustoria Wedding Organizer",
    "image": SUPABASE_IMAGES.weddingHero,
    "telephone": "0831-6830-2189",
    "email": "info@trustoria-wedding.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kencana Raya No. 12, Kebayoran Baru",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12130",
      "addressCountry": "ID"
    }
  }, null, 2),
  sitemapXml: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://trustoria-wedding.com/</loc>
    <lastmod>2026-06-29</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`,
  robotsTxt: `User-agent: *
Disallow: /admin
Allow: /

Sitemap: https://trustoria-wedding.com/sitemap.xml`,
  googleAnalyticsId: 'G-TRUSTORIA2026',
  googleSearchConsoleId: 'sc-verify-trustoria-website'
};

export const INITIAL_PAGE_CONTENT: PageContent = {
  hero: {
    title: 'Trustoria Wedding Organizer',
    tagline: 'Your Dream Wedding, Our Commitment',
    description: 'Mewujudkan pernikahan yang elegan, berkesan, dan sesuai impian setiap pasangan secara profesional, kreatif, dan tanpa rasa khawatir.',
    bgImage: SUPABASE_IMAGES.weddingHero,
    primaryCtaText: 'Konsultasi Sekarang',
    secondaryCtaText: 'Lihat Paket',
    whatsappNumber: '0831-6830-2189',
    instagramUrl: 'https://instagram.com/trustoria_official'
  },
  about: {
    title: 'Tentang Trustoria',
    subtitle: 'Wujudkan Hari Bahagia Tanpa Beban',
    description1: 'Trustoria Wedding Organizer adalah penyedia jasa perencanaan dan penyelenggaraan pernikahan yang berfokus pada pelayanan profesional, kreatif, dan terpercaya.',
    description2: 'Kami hadir untuk membantu pasangan menikmati setiap proses menuju hari bahagia tanpa rasa khawatir, mulai dari tahap perencanaan hingga hari pelaksanaan. Melalui kurasi vendor yang ketat, manajemen anggaran yang transparan, dan detail rundown yang presisi, kami memperlakukan momen sekali seumur hidup Anda dengan dedikasi tertinggi.',
    image: SUPABASE_IMAGES.receptionDecor
  },
  visionMission: {
    vision: 'Menjadi wedding organizer premium terdepan di Indonesia yang dipercaya melahirkan pernikahan yang estetis, sarat makna, dan minim stres bagi pasangan pengantin.',
    mission: [
      'Menyediakan koordinasi yang sangat terstruktur, transparan, dan dapat diandalkan.',
      'Melindungi kenyamanan mental pasangan dan keluarga dari kepenatan teknis persiapan.',
      'Mengembangkan konsep pernikahan kreatif dan personalisasi tinggi yang melampaui ekspektasi.',
      'Membangun sinergi vendor yang sehat, menguntungkan bagi klien, dan terintegrasi solid.'
    ]
  },
  whyChooseUs: {
    title: 'Mengapa Memilih Trustoria?',
    description: 'Karena kami percaya bahwa pernikahan bukan sekadar acara biasa, melainkan rangkaian momen sekali seumur hidup yang wajib dipersiapkan dan dijalankan dengan sempurna.\n\nTrustoria hadir sebagai mitra terpercaya Anda yang memastikan setiap detail artistik maupun logistik berjalan selaras tanpa celah. Dengan kru yang ramah, sistem manajemen digital modern, dan perhatian mendalam pada kehendak klien, kami menghadirkan ketenangan jiwa di sepanjang perjalanan menuju hari bahagia.',
    image: SUPABASE_IMAGES.outdoorVenue
  },
  contact: {
    whatsapp: '0831-6830-2189',
    instagram: '@trustoria-official',
    address: 'Grand Wijaya Center Blok G-12, Lantai 2, Kebayoran Baru, Jakarta Selatan, 12130',
    mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.1422744318714!2d106.80164627431268!3d-6.244977461146607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14066046e7f%3A0x6bd7eeffcc3bca0!2sGrand%20Wijaya%20Center!5e0!3m2!1sid!2sid!4v1719623800000!5m2!1sid!2sid'
  }
};

// INITIAL MEDIA FILES FOR MEDIA LIBRARY
export const INITIAL_MEDIA_FILES: MediaFile[] = [
  { id: 'm1', name: 'wedding-couple-hero.jpg', url: SUPABASE_IMAGES.weddingHero, folder: 'Hero', size: '245 KB', type: 'image/jpeg', createdAt: '2026-06-15' },
  { id: 'm2', name: 'reception-table-decor.jpg', url: SUPABASE_IMAGES.receptionDecor, folder: 'Decoration', size: '312 KB', type: 'image/jpeg', createdAt: '2026-06-16' },
  { id: 'm3', name: 'bride-close-up.jpg', url: SUPABASE_IMAGES.brideCloseUp, folder: 'Bride', size: '189 KB', type: 'image/jpeg', createdAt: '2026-06-17' },
  { id: 'm4', name: 'groom-getting-ready.jpg', url: SUPABASE_IMAGES.groomGettingReady, folder: 'Groom', size: '198 KB', type: 'image/jpeg', createdAt: '2026-06-17' },
  { id: 'm5', name: 'engagement-rings-outdoor.jpg', url: SUPABASE_IMAGES.engagementRings, folder: 'Engagement', size: '215 KB', type: 'image/jpeg', createdAt: '2026-06-18' },
  { id: 'm6', name: 'outdoor-chapel-venue.jpg', url: SUPABASE_IMAGES.outdoorVenue, folder: 'Venue', size: '280 KB', type: 'image/jpeg', createdAt: '2026-06-19' }
];

// =========================================================================
// NOTE: Mock data persistence functions have been removed.
// All data operations now flow through Supabase via API endpoints.
// Initial data constants (INITIAL_*) are kept for development reference only.
// =========================================================================
