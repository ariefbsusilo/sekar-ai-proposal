/**
 * PUSAT KONFIGURASI KONTEN, AKTIVASI, OPSI APPROACHING & ANGGARAN PROPOSAL
 * ------------------------------------------------------------------------
 * Seluruh teks, alur SEKAR Activation & Enablement (Ambassador NFC + QR Tag
 * Toko/Dealer/Hangtag Unit + Kiosk 55"), 4 opsi pendekatan event, timeline,
 * dan estimasi anggaran CapEx/OpEx terpusat di satu file ini agar mudah diedit.
 */

import { LIGHT_MEDIA } from '../assets/media'

/**
 * Definisi Linear Step Progression per slide (Zero-Mouse / Clicker-First).
 * Urutan 10 slide:
 *  01 Cover Proposal
 *  02 Strategi SEKAR Activation & Enablement (4 step reveal)
 *  03 Prototype 01 — Mobile Ambassador NFC (approaching utama di awal)
 *  04 Prototype 02 — QR Code Tag Toko, Showroom & Hangtag Unit
 *  05 Prototype 03 — Large Touchscreen Kiosk 43"–55"
 *  06 Prototype 04 — Alur Data Real-Time ke WhatsApp & CRM Dealer
 *  07 Kebutuhan Infrastruktur & Setup (4 step highlight)
 *  08 Opsi Pendekatan Pengunjung — Gamification & Alternatif (4 step, sebelum anggaran)
 *  09 Rencana Anggaran Pengajuan CapEx & OpEx (2 step)
 *  10 Timeline Implementasi & Penutup (2 step)
 */
export const SLIDES_CONFIG = [
  { id: 0, number: '01', section: 'COVER PROPOSAL', steps: 1 },
  { id: 1, number: '02', section: 'ACTIVATION & ENABLEMENT', steps: 4 },
  { id: 2, number: '03', section: 'PROTOTYPE 01 · AMBASSADOR NFC', steps: 1 },
  { id: 3, number: '04', section: 'PROTOTYPE 02 · QR TAG TOKO', steps: 1 },
  { id: 4, number: '05', section: 'PROTOTYPE 03 · KIOSK 55"', steps: 1 },
  { id: 5, number: '06', section: 'PROTOTYPE 04 · REAL-TIME DATA', steps: 1 },
  { id: 6, number: '07', section: 'INFRASTRUKTUR & SETUP', steps: 4 },
  { id: 7, number: '08', section: 'OPSI PENDEKATAN EVENT', steps: 4 },
  { id: 8, number: '09', section: 'RENCANA ANGGARAN', steps: 2 },
  { id: 9, number: '10', section: 'TIMELINE & PENUTUP', steps: 2 },
]

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

/* ---------------- SLIDE 1: COVER PROPOSAL ---------------- */
export const COVER_DATA = {
  eyebrow: 'EXECUTIVE PROPOSAL — DIGITAL CUSTOMER EXPERIENCE',
  titleMain: 'SEKAR AI',
  titleEditorialLine: 'Activation, Retail QR & Mobile Ambassador',
  subtitle:
    'Menghadirkan asisten digital Yamaha langsung di tengah konsumen — dimulai dari Mobile Ambassador NFC, QR Code Tag di toko & showroom, hingga Kiosk 55" yang terhubung otomatis ke WhatsApp & CRM.',
  pillars: [
    {
      code: '01',
      label: 'Mobile Ambassador NFC',
      detail: 'Pendekatan proaktif di event, mall & area publik cukup Tap NFC',
    },
    {
      code: '02',
      label: 'QR Tag Toko & Hangtag Unit',
      detail: 'Aktivasi 24/7 di meja toko mitra, ruang servis & spion motor Yamaha',
    },
    {
      code: '03',
      label: 'Kiosk 55" & Direct CRM',
      detail: 'Interaksi booth imersif dengan distribusi hot lead instan ke dealer',
    },
  ],
}

/* ---------------- SLIDE 2: SEKAR ACTIVATION & ENABLEMENT (4 STEPS) ---------------- */
export const ACTIVATION_OVERVIEW_DATA = {
  indexLabel: '02 / SEKAR ACTIVATION & ENABLEMENT',
  title: 'Ekosistem',
  serifAccent: 'Aktivasi',
  titleAfter: 'Multi-Titik',
  subtitle:
    'Mengaktifkan SEKAR tidak hanya di pameran — namun hadir di setiap titik temu harian konsumen Yamaha, baik secara personal maupun mandiri 24/7.',
  extraIdeaLabel: 'IDE ENABLEMENT TAMBAHAN',
  extraIdeaText:
    'QR Nota Servis & Stiker Box Serah Terima Unit Baru — otomatis mengaktifkan reminder servis berkala & program referral SEKAR via WhatsApp.',
  channels: [
    {
      id: 'ambassador',
      code: '01',
      badge: 'APPROACHING UTAMA',
      title: 'Mobile Ambassador NFC',
      touchpoint: 'Event Mall · Pameran · Area Publik',
      description:
        'Ambassador berkeliling membawa NFC Smart Lanyard untuk menyapa konsumen secara hangat. Cukup tap ke smartphone (< 2 detik), SEKAR langsung terbuka tanpa instal aplikasi.',
      outcome: 'Menjemput prospek di luar booth tanpa rasa canggung',
    },
    {
      id: 'store-qr',
      code: '02',
      badge: 'ALWAYS-ON RETAIL',
      title: 'QR Code Tag Toko & Kafe Mitra',
      touchpoint: 'Coffee Shop · Toko Aksesori · Barbershop · Kasir Dealer',
      description:
        'Acrylic QR Table Standee dipasang di meja kasir toko mitra & showroom sekitar dealer. Konsumen scan sambil santai untuk klaim e-voucher servis & cek promo Yamaha terdekat.',
      outcome: 'Akuisisi lead pasif 24/7 di luar jam pameran',
    },
    {
      id: 'unit-hangtag',
      code: '03',
      badge: 'IDE ENABLEMENT SHOWROOM',
      title: 'Smart QR Hangtag Unit & Ruang Servis',
      touchpoint: 'Spion Unit Display · Meja Tunggu Bengkel Resmi',
      description:
        'Hangtag QR digantung pada spion Grand Filano, NMAX Turbo & Fazzio untuk cek warna ready & simulasi DP mandiri; plus QR Ruang Tunggu Servis untuk cek nilai tukar tambah motor lama.',
      outcome: 'Mengubah pengunjung showroom & konsumen servis jadi prospek upgrade',
    },
    {
      id: 'kiosk-55',
      code: '04',
      badge: 'EVENT CENTERPIECE',
      title: 'Large Touchscreen Kiosk 43"–55"',
      touchpoint: 'Atrium Mall · Main Booth · Flagship Shop',
      description:
        'Layar standing vertikal besar berdiri sejajar unit motor Yamaha — menarik kerumunan secara visual untuk eksplorasi fitur, simulasi kredit, hingga aktivasi gamifikasi.',
      outcome: 'Daya tarik visual utama yang mengunci perhatian di pameran',
    },
  ],
}

/* ---------------- SLIDE 3: PROTOTYPE 1 — MOBILE AMBASSADOR NFC ---------------- */
export const NFC_PROTOTYPE_DATA = {
  indexLabel: '03 / PROTOTYPE 01 — APPROACHING UTAMA',
  title: 'Mobile Ambassador',
  serifAccent: 'Tap-to-Meet',
  titleAfter: 'NFC',
  subtitle:
    'Tahap awal menjangkau konsumen secara proaktif: Ambassador menyapa pengunjung di koridor mall atau area dealer dan menempelkan NFC Smart Lanyard langsung ke smartphone.',
  cardTitle: 'SEKAR AI',
  cardRole: 'MOBILE AMBASSADOR · YAMAHA DCX',
  sekarAvatar: LIGHT_MEDIA.sekar,
  sekarGreeting:
    'Halo! Aku SEKAR, asisten digital Yamaha. Cek promo NMAX Turbo & klaim e-voucher servis kamu di sini ya!',
  waNotificationTitle: 'WhatsApp · SEKAR AI Yamaha',
  waNotificationBody:
    'Halo! E-Voucher Servis & Info Yamaha NMAX Turbo pilihanmu sudah aktif.',
  timelineNotes: [
    { id: 'approach', label: '01 · Ambassador Sapa & Dekatkan Kartu NFC' },
    { id: 'connect', label: '02 · Gelombang NFC Connected (< 2 Detik)' },
    { id: 'greet', label: '03 · Sapaan SEKAR & E-Voucher ke WhatsApp' },
  ],
}

/* ---------------- SLIDE 4: PROTOTYPE 2 — QR CODE TAG TOKO & HANGTAG UNIT ---------------- */
export const QR_STORE_PROTOTYPE_DATA = {
  indexLabel: '04 / PROTOTYPE 02 — RETAIL & PARTNER ENABLEMENT',
  title: 'QR Code Tag',
  serifAccent: 'Toko, Showroom',
  titleAfter: '& Hangtag',
  subtitle:
    'Menjadikan meja kasir toko mitra, spion unit display Yamaha, hingga ruang tunggu servis sebagai pintu masuk SEKAR AI yang aktif 24/7 tanpa biaya jaga tambahan.',
  scenarios: [
    {
      id: 'partner-store',
      code: 'TAG 01',
      placement: 'TOKO / KAFE MITRA',
      tagForm: 'Acrylic Table Standee',
      shortTitle: 'Table Standee Toko & Kafe',
      summary:
        'Diletakkan di meja kasir coffee shop, barbershop, atau toko helm mitra di sekitar area dealer.',
      tagHeadline: 'SCAN & KLAIM VOUCHER YAMAHA',
      tagSub: 'Partner Resmi · Radius 2 km Dealer',
      phoneBadge: 'PARTNER CAFE · KOTA KASABLANKA',
      phoneTitle: 'Voucher Servis Rp 50rb Aktif!',
      phoneDesc:
        'Scan dari meja mitra otomatis mengirim e-voucher ke WA + rekomendasi Yamaha Grand Filano & rute dealer terdekat.',
      motorName: 'Yamaha Grand Filano Hybrid',
      motorMeta: 'Promo DP Ringan · Dealer 1,2 km',
      motorImg: LIGHT_MEDIA.filanoLight,
      crmTag: 'Sumber: QR Standee Toko Mitra · Terkirim ke WA ✓',
    },
    {
      id: 'unit-hangtag',
      code: 'TAG 02',
      placement: 'HANGTAG SPION UNIT',
      tagForm: 'Smart Unit Hangtag',
      shortTitle: 'Hangtag Spion Motor Display',
      summary:
        'Digantung di spion unit display showroom/pameran agar pengunjung langsung cek stok warna & cicilan mandiri.',
      tagHeadline: 'CEK WARNA & CICILAN UNIT INI',
      tagSub: 'Yamaha Grand Filano · Hybrid 125',
      phoneBadge: 'SHOWROOM UNIT · GRAND FILANO',
      phoneTitle: 'Simulasi Instan Grand Filano',
      phoneDesc:
        'Pengunjung melihat warna tersedia (Pearl White, Lux Silver), cicilan mulai Rp 1,08 Jt/bln & bisa panggil PIC showroom.',
      motorName: 'Grand Filano Lux Connected',
      motorMeta: 'Unit Ready · Mulai Rp 1,08 Jt/bln',
      motorImg: LIGHT_MEDIA.filanoLight,
      crmTag: 'Sumber: Hangtag Unit #GF-04 · PIC Dinotifikasi ✓',
    },
    {
      id: 'service-lounge',
      code: 'TAG 03',
      placement: 'RUANG TUNGGU SERVIS',
      tagForm: 'Service Lounge Desk Tag',
      shortTitle: 'QR Ruang Tunggu Bengkel',
      summary:
        'Konsumen yang sedang menunggu servis berkala bisa cek estimasi tukar tambah motor Yamaha lamanya.',
      tagHeadline: 'UPGRADE KE NMAX TURBO?',
      tagSub: 'Cek Estimasi Trade-In Sambil Menunggu',
      phoneBadge: 'BENGKEL RESMI · TRADE-IN CHECK',
      phoneTitle: 'Estimasi Tukar Tambah Instan',
      phoneDesc:
        'Yamaha Mio M3 2021 ditaksir Rp 11,5 Jt → potong langsung DP NMAX Turbo + jadwal test ride selesai servis.',
      motorName: 'Yamaha NMAX Turbo Tech MAX',
      motorMeta: 'Trade-In Mio M3 → Est. DP Rp 2,0 Jt',
      motorImg: LIGHT_MEDIA.nmaxLight,
      crmTag: 'Sumber: QR Service Lounge · Hot Lead Dealer ✓',
    },
  ],
}

/* ---------------- SLIDE 5: PROTOTYPE 3 — LARGE TOUCHSCREEN KIOSK ---------------- */
export const KIOSK_PROTOTYPE_DATA = {
  indexLabel: '05 / PROTOTYPE 03 — EVENT DISPLAY',
  title: 'Large Interactive',
  serifAccent: 'Touchscreen',
  titleAfter: 'Kiosk',
  subtitle:
    'Layar standing vertikal 43"–55" berdampingan dengan Grand Filano & NMAX Turbo untuk menarik pengunjung pameran berinteraksi secara mandiri.',
  specBadge: 'STANDING VERTICAL DISPLAY 43"–55" · MULTI-MODE ENGINE',
  scenes: [
    {
      id: 'attract',
      code: 'SCENE A',
      label: 'Attract Mode Booth',
      summary:
        'Tampilan galeri jernih menyapa pengunjung dengan ajakan cek kecocokan motor Yamaha & klaim e-voucher.',
      headline: 'Temukan Yamaha Idealmu',
      subline: 'Cek rekomendasi motor & simulasi ringan 30 detik, langsung kirim ke WhatsApp.',
      cta: 'Mulai Eksplorasi',
    },
    {
      id: 'mission',
      code: 'SCENE B',
      label: 'Pilihan Gaya Berkendara',
      summary:
        'Sentuhan interaktif memilih karakter harian pengunjung agar SEKAR AI memetakan lini Yamaha paling pas.',
      question: 'Gaya berkendara harian mana yang paling cocok untukmu?',
      options: [
        { id: 'stylish', label: 'Stylish City', sub: 'Classy, ringkas & ikonik untuk harian' },
        { id: 'maxi', label: 'Maxi Touring', sub: 'Nyaman, bertenaga & siap jarak jauh' },
      ],
    },
    {
      id: 'reward',
      code: 'SCENE C',
      label: 'Rekomendasi & QR WA',
      summary:
        'Kartu rekomendasi Yamaha Grand Filano atau NMAX Turbo muncul bersama QR Code besar untuk simpan ke HP.',
      models: [
        {
          matchLabel: '96% MATCH · CLASSY SERIES',
          name: 'Yamaha Grand Filano',
          series: 'CLASSY HYBRID 125',
          note: 'Desain fashion-forward, bagasi lega 27L & panel TFT modern.',
          image: LIGHT_MEDIA.filanoLight,
          voucher: 'Bonus: E-Voucher Rp 500rb & Priority Test Ride',
        },
        {
          matchLabel: '98% MATCH · MAXI SERIES',
          name: 'Yamaha NMAX Turbo',
          series: 'MAXI FLAGSHIP YECVT',
          note: 'Ergonomi touring unggulan dengan akselerasi instan dalam & luar kota.',
          image: LIGHT_MEDIA.nmaxLight,
          voucher: 'Bonus: Exclusive Helmet & VIP Test Ride',
        },
      ],
    },
  ],
}

/* ---------------- SLIDE 6: PROTOTYPE 4 — REAL-TIME DATA FLOW ---------------- */
export const DATA_FLOW_DATA = {
  indexLabel: '06 / PROTOTYPE 04 — SYSTEM TELEMETRY',
  title: 'Alur Data',
  serifAccent: 'Real-Time',
  titleAfter: 'ke Dealer',
  subtitle:
    'Seluruh titik masuk — Mobile Ambassador NFC, QR Code Tag Toko/Hangtag, dan Kiosk 55" — bermuara ke satu SEKAR Cloud Engine menuju WA & CRM Dealer.',
  liveFeedItems: [
    {
      id: 'crm-1',
      visitor: 'Nadia Putri',
      phone: '0812-****-8841',
      model: 'Yamaha NMAX Turbo',
      location: 'Koridor Atrium Mall',
      channel: 'Mobile Ambassador NFC',
      dealer: 'Yamaha Flagship Jakarta',
      voucher: 'E-Voucher Rp 500rb · Aktif',
      status: 'Terkirim ke Dealer',
    },
    {
      id: 'crm-2',
      visitor: 'Budi Santoso',
      phone: '0813-****-2209',
      model: 'Yamaha Grand Filano',
      location: 'Kopi Senja (Toko Mitra)',
      channel: 'QR Code Table Standee',
      dealer: 'Yamaha Sentral Surabaya',
      voucher: 'Voucher Servis WA · Aktif',
      status: 'Follow-Up < 3 Menit',
    },
    {
      id: 'crm-3',
      visitor: 'Rina Kusuma',
      phone: '0811-****-5532',
      model: 'Yamaha NMAX Turbo (Trade-In)',
      location: 'Ruang Tunggu Bengkel Resmi',
      channel: 'QR Service Lounge · Mio M3',
      dealer: 'Yamaha Flagship Yogyakarta',
      voucher: 'Estimasi Trade-In + Test Ride',
      status: 'Hot Lead · Prioritas',
    },
    {
      id: 'crm-4',
      visitor: 'Dimas Pratama',
      phone: '0856-****-9104',
      model: 'Yamaha Aerox 155 Connected',
      location: 'Showroom Unit Display',
      channel: 'Smart QR Hangtag Spion',
      dealer: 'Yamaha Flagship Bandung',
      voucher: 'Simulasi Kredit WA · Aktif',
      status: 'Terkirim ke Dealer',
    },
  ],
}

/* ---------------- SLIDE 7: KEBUTUHAN INFRASTRUKTUR (4 STEPS HIGHLIGHT) ---------------- */
export const INFRASTRUCTURE_DATA = {
  indexLabel: '07 / KEBUTUHAN INFRASTRUKTUR & SETUP',
  title: 'Arsitektur',
  serifAccent: 'Perangkat',
  titleAfter: '& Kit Aktivasi',
  subtitle:
    'Satu paket infrastruktur terpadu yang menggerakkan aktivasi Mobile Ambassador, jaringan QR Tag Toko/Showroom, Kiosk 55", hingga modul pendekatan event.',
  cards: [
    {
      id: 'kit',
      number: '01',
      title: 'Ambassador NFC & Retail QR Kit',
      tag: 'ACTIVATION & ENABLEMENT KIT',
      description:
        'Kartu/Lanyard NFC Ambassador, Acrylic QR Table Standee untuk toko/kafe mitra & ruang servis, serta Smart QR Hangtag untuk spion unit display Yamaha.',
      specs: 'NFC NTAG215 Lanyard · Acrylic QR Standee · Smart Unit Hangtag',
    },
    {
      id: 'touchscreen',
      number: '02',
      title: 'Large Touchscreen Display',
      tag: 'EVENT CENTERPIECE',
      description:
        'Layar Interactive Touchscreen 43"–55" + Standing Bracket minimalis sebagai pusat visual, eksplorasi unit Yamaha, dan gamifikasi di area booth.',
      specs: '4K Capacitive Multi-Touch · Standing Steel Frame Minimalis',
    },
    {
      id: 'hardware',
      number: '03',
      title: 'Hardware & Mobility',
      tag: 'OPERATIONAL CORE',
      description:
        'Laptop Operasional (development & kontrol event), Tablet pendamping Ambassador, dan Modem 5G Portable untuk koneksi stabil di semua lokasi.',
      specs: 'Laptop Dev · Tablet Display · Portable 5G Wi-Fi 6',
    },
    {
      id: 'cloud',
      number: '04',
      title: 'Cloud & Digital Core',
      tag: '24/7 BACKEND ENGINE',
      description:
        'Cloud VPS 24/7 (hosting backend SEKAR & analitik QR/NFC per titik), Custom Domain resmi + SSL, AI Engine API & WhatsApp Business Gateway.',
      specs: 'High-Availability VPS · Domain .id + SSL · WA Official API',
    },
  ],
}

/* ---------------- SLIDE 8: OPSI PENDEKATAN PENGUNJUNG (SEBELUM ESTIMASI BIAYA — 4 STEPS) ---------------- */
export const APPROACHING_OPTIONS = {
  indexLabel: '08 / OPSI PENDEKATAN EVENT (MODUL AKTIVASI)',
  title: 'Empat Opsi',
  serifAccent: 'Pendekatan',
  titleAfter: 'Pengunjung',
  subtitle:
    'Di atas infrastruktur Ambassador, QR & Kiosk yang sama, tim dapat memilih atau merotasi 4 format pendekatan kreatif berikut sesuai karakter event.',
  footnote:
    'Rekomendasi Pilot: Mulai dari Mobile Ambassador + QR Tag Toko untuk harian, lalu padukan Opsi 01 (Stamp Rally) atau Opsi 02 (AI Rider Portrait) saat event besar.',
  options: [
    {
      id: 'gamification',
      code: 'OPSI 01',
      category: 'GAMIFICATION',
      recommended: true,
      name: 'SEKAR Stamp Rally & Mystery Prize',
      hookLine: '“Kak, mau ikut tantangan 30 detik? Kumpulkan 2 stempel digital langsung dapat hadiah!”',
      mechanic:
        'Tap NFC Ambassador mengaktifkan Paspor Digital. Pengunjung selesaikan 2 misi kilat di layar 55" & unit Yamaha untuk membuka hadiah e-voucher via WhatsApp.',
      metricLabel: 'Potensi Partisipasi',
      metricValue: '94%',
      metricPercent: 94,
      bestFor: 'Mall Exhibition · Launching Model Baru',
    },
    {
      id: 'portrait',
      code: 'OPSI 02',
      category: 'AI PHOTO SOUVENIR',
      recommended: false,
      name: 'SEKAR AI Rider Portrait',
      hookLine: '“Mau coba bikin poster riding bergaya majalah bareng Grand Filano gratis? Jadi 15 detik!”',
      mechanic:
        'Kamera Touchscreen 55" memotret pengunjung 3 detik → SEKAR AI mengubahnya jadi poster riding sinematik bersama Yamaha Grand Filano & mengirim HD ke WhatsApp.',
      metricLabel: 'Potensi Share Organik',
      metricValue: '88%',
      metricPercent: 88,
      bestFor: 'Lifestyle Mall · Gen-Z & Classy Series',
    },
    {
      id: 'arcade',
      code: 'OPSI 03',
      category: 'CROWD ARCADE',
      recommended: false,
      name: 'Yamaha Reaction & Rev Challenge',
      hookLine: '“Berani adu cepat refleks start ala MotoGP 15 detik? Rekor tertinggi hari ini dapat hadiah!”',
      mechanic:
        'Mini-game adu refleks start di layar 55" di samping unit NMAX dengan Live Leaderboard harian. Peserta menerima kartu skor digital + e-voucher servis via WhatsApp.',
      metricLabel: 'Daya Tarik Kerumunan',
      metricValue: '92%',
      metricPercent: 92,
      bestFor: 'Outdoor Roadshow · Komunitas MAXi & Sport',
    },
    {
      id: 'utility',
      code: 'OPSI 04',
      category: 'HIGH-INTENT UTILITY',
      recommended: false,
      name: 'SEKAR Instant Pocket Advisor',
      hookLine: '“Cukup tap kartu atau scan QR ini, langsung cek estimasi cicilan atau tukar tambah Yamaha.”',
      mechanic:
        'Pendekatan fungsional 20 detik bagi pengunjung siap beli: pilih budget atau motor lama (mis. Yamaha Mio M3) → SEKAR kirim simulasi transparan + slot test ride.',
      metricLabel: 'Kualitas Prospek SPK',
      metricValue: '91%',
      metricPercent: 91,
      bestFor: 'Showroom Event · Pameran Dealer & Trade-In',
    },
  ],
}

/* ---------------- SLIDE 9: RENCANA ANGGARAN (CapEx & OpEx — 2 STEPS) ---------------- */
export const BUDGET_PROPOSAL = {
  indexLabel: '09 / RENCANA ANGGARAN PENGAJUAN',
  title: 'Estimasi',
  serifAccent: 'Investasi',
  titleAfter: '& Operasional',
  subtitle:
    'Struktur pengajuan transparan mencakup perangkat utama, produksi kit Ambassador & QR Tag Toko/Showroom (CapEx), serta layanan rutin bulanan (OpEx).',
  footnote:
    '*Estimasi awal bersifat indikatif dan dapat disesuaikan dengan spesifikasi vendor terpilih serta jumlah titik toko mitra pada tahap pilot.',
  capex: {
    stepLabel: '01 / ONE-TIME SETUP (CapEx)',
    title: 'Investasi Awal',
    subtitle: 'Pengadaan perangkat utama & produksi kit fisik (sekali di awal).',
    items: [
      {
        id: 'kiosk-screen',
        name: 'Layar Touchscreen Besar 43"–55" + Standing Bracket',
        note: 'Unit interactive display vertikal & standing frame minimalis',
        amount: 24500000,
      },
      {
        id: 'laptop-tablet',
        name: 'Laptop Operasional & Tablet Ambassador',
        note: 'Pengembangan, kontrol event & perangkat pendamping lapangan',
        amount: 21500000,
      },
      {
        id: 'modem-5g',
        name: 'Modem 5G Portable',
        note: 'Koneksi internet berkecepatan tinggi independen di lokasi event',
        amount: 3200000,
      },
      {
        id: 'nfc-qr-kit',
        name: 'Produksi NFC Ambassador, QR Standee Toko & Hangtag Unit',
        note: 'Smart Lanyard NFC, Acrylic QR Standee toko mitra & hangtag spion Yamaha',
        amount: 3800000,
      },
    ],
  },
  opex: {
    stepLabel: '02 / MONTHLY OPERATIONAL (OpEx)',
    title: 'Operasional Rutin',
    subtitle: 'Biaya layanan bulanan untuk operasional 24/7 & pengiriman WA.',
    items: [
      {
        id: 'cloud-vps',
        name: 'Cloud VPS Server 24/7',
        note: 'Hosting backend SEKAR AI, tracking QR per toko & database CRM',
        amount: 1200000,
      },
      {
        id: 'ai-wa-api',
        name: 'Kredit AI Engine API & WhatsApp Gateway',
        note: 'Pemrosesan interaksi AI, gamifikasi & pengiriman e-voucher WA',
        amount: 2250000,
      },
      {
        id: 'domain-data',
        name: 'Alokasi Domain, SSL & Paket Data 5G',
        note: 'Pemeliharaan domain resmi, keamanan SSL & kuota event bulanan',
        amount: 650000,
      },
    ],
  },
}

/* ---------------- SLIDE 10: TIMELINE & PENUTUP (2 STEPS) ---------------- */
export const TIMELINE_CLOSING_DATA = {
  indexLabel: '10 / TIMELINE IMPLEMENTASI & PENUTUP',
  title: 'Peta Jalan',
  serifAccent: 'Eksekusi',
  titleAfter: 'Cepat',
  subtitle:
    'Dari persetujuan pengadaan hingga Pilot Mobile Ambassador & sebaran QR Tag Toko perdana dalam 4 minggu kerja.',
  phases: [
    {
      period: 'MINGGU 1–2',
      title: 'Pengadaan & Setup Inti',
      detail: 'Setup VPS, WA Gateway, Laptop & Layar Touchscreen 55"',
    },
    {
      period: 'MINGGU 3',
      title: 'Produksi Kit Aktivasi',
      detail: 'Cetak NFC Ambassador, QR Standee Toko & Hangtag Unit Yamaha',
    },
    {
      period: 'MINGGU 4',
      title: 'Pilot Activation',
      detail: 'Uji Lapangan di 1 Dealer Pilot, 5 Toko Mitra & 1 Event Mall',
    },
    {
      period: 'BULAN 2+',
      title: 'Ekspansi Ekosistem',
      detail: 'Roadshow Ambassador, Ekspansi QR Retail & Evaluasi Data CRM',
    },
  ],
  closingPrefix: 'Siap Mengaktifkan',
  closingSerif: 'SEKAR',
  closingSuffix: 'di Setiap Titik Konsumen Yamaha.',
  closingSignature: 'Diajukan oleh Tim IT DCX',
}
