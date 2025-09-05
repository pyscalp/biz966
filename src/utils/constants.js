/**
 * @typedef {Object} Service
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string} icon
 * @property {string} price
 * @property {string[]} features
 */

/**
 * @typedef {Object} Testimonial
 * @property {string} id
 * @property {string} quote
 * @property {string} author
 * @property {string} title
 */

/**
 * @typedef {Object} TeamMember
 * @property {string} id
 * @property {string} name
 * @property {string} role
 * @property {string} image
 */

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

/** @type {Service[]} */
export const SERVICES_DATA = [
  {
    id: '1',
    name: 'Discreet Matching',
    description: 'Kami menghubungkan Anda dengan individu yang memiliki nilai dan minat yang sama, menjaga privasi Anda sebagai prioritas utama.',
    icon: 'Heart',
    price: 'Rp 500.000/bulan',
    features: [
      'Profil terenkripsi',
      'Pencocokan algoritma cerdas',
      'Komunikasi anonim awal',
      'Dukungan personal 24/7',
    ],
  },
  {
    id: '2',
    name: 'Communication Coaching',
    description: 'Bimbingan ahli untuk membantu Anda membangun koneksi yang mendalam dan tulus, bahkan dalam keheningan.',
    icon: 'MessageCircle',
    price: 'Rp 350.000/sesi',
    features: [
      'Sesi 1-on-1 dengan konselor',
      'Strategi komunikasi efektif',
      'Membangun kepercayaan diri',
      'Menangani kecanggungan awal',
    ],
  },
  {
    id: '3',
    name: 'Profile Enhancement',
    description: 'Kami membantu Anda menciptakan profil yang menarik dan otentik, menyoroti keunikan Anda tanpa mengorbankan privasi.',
    icon: 'User',
    price: 'Rp 200.000/profil',
    features: [
      'Penulisan profil profesional',
      'Pemilihan foto yang tepat',
      'Tips menjaga anonimitas',
      'Revisi tanpa batas',
    ],
  },
];

/** @type {Testimonial[]} */
export const TESTIMONIALS_DATA = [
  {
    id: '1',
    quote: 'Saya tidak pernah menyangka bisa menemukan seseorang yang begitu cocok dengan saya, semua berkat pendekatan yang tenang dan penuh pengertian dari Mencari Cinta Dalam Diam. Privasi saya benar-benar terjaga.',
    author: 'Andi S.',
    title: 'Pengusaha',
  },
  {
    id: '2',
    quote: 'Layanan coaching komunikasi sangat membantu saya mengatasi kecemasan dalam berinteraksi. Sekarang saya lebih percaya diri dan bisa membangun hubungan yang lebih dalam.',
    author: 'Bunga R.',
    title: 'Desainer Grafis',
  },
  {
    id: '3',
    quote: 'Proses pencocokannya sangat akurat dan efisien. Saya menghargai bagaimana mereka menjaga kerahasiaan dan fokus pada kualitas koneksi, bukan kuantitas.',
    author: 'Citra D.',
    title: 'Akuntan',
  },
];

/** @type {TeamMember[]} */
export const TEAM_MEMBERS = [
  {
    id: '1',
    name: 'Dr. Anya Wijaya',
    role: 'Pendiri & Konselor Utama',
    image: '/images/placeholder.svg', // Placeholder, replace with actual images if available
  },
  {
    id: '2',
    name: 'Bima Santoso',
    role: 'Spesialis Pencocokan',
    image: '/images/placeholder.svg',
  },
  {
    id: '3',
    name: 'Dewi Lestari',
    role: 'Manajer Komunitas',
    image: '/images/placeholder.svg',
  },
];

export const GALLERY_IMAGES = [
  { id: '1', src: '/images/gallery-1.svg', alt: 'Abstract connection' },
  { id: '2', src: '/images/gallery-2.svg', alt: 'Abstract communication' },
  { id: '3', src: '/images/gallery-3.svg', alt: 'Abstract growth' },
  { id: '4', src: '/images/gallery-4.svg', alt: 'Abstract harmony' },
  { id: '5', src: '/images/gallery-5.svg', alt: 'Abstract trust' },
  { id: '6', src: '/images/gallery-6.svg', alt: 'Abstract balance' },
];