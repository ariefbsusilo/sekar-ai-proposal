/**
 * PUSAT KONFIGURASI KONTEN, AKTIVASI, VIDEO DEMO, OPSI EVENT & ANGGARAN
 * ----------------------------------------------------------------------
 * Seluruh teks, polarity tema (dark/light), chapter video MP4, timeline,
 * dan estimasi anggaran CapEx/OpEx terpusat di sini agar mudah diedit.
 */

import { DEMO_VIDEOS, LIGHT_MEDIA } from '../assets/media'

/**
 * 10 Slide dengan ritme bergantian: Obsidian Cinema ↔ Daylight Gallery
 */
export const SLIDES_CONFIG = [
  { id: 0, number: '01', section: 'COVER', steps: 1, dark: true },
  { id: 1, number: '02', section: 'EKOSISTEM AKTIVASI', steps: 4, dark: false },
  { id: 2, number: '03', section: '3D WEBGPU · AMBASSADOR NFC', steps: 1, dark: true },
  { id: 3, number: '04', section: '3D WEBGPU · QR TAG TOKO', steps: 1, dark: false },
  { id: 4, number: '05', section: 'STANDARD KIOSK · SEKAR & CCTV ML', steps: 1, dark: true },
  { id: 5, number: '06', section: 'ALUR DATA & ML ANALYTICS', steps: 1, dark: false },
  { id: 6, number: '07', section: 'INFRASTRUKTUR & SETUP', steps: 4, dark: true },
  { id: 7, number: '08', section: 'OPSI PENDEKATAN EVENT', steps: 4, dark: false },
  { id: 8, number: '09', section: 'RENCANA ANGGARAN', steps: 2, dark: true },
  { id: 9, number: '10', section: 'TIMELINE & PENUTUP', steps: 2, dark: true },
]

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

/* ---------------- SLIDE 1: COVER (OBSIDIAN CINEMA) ---------------- */
export const COVER_DATA = {
  eyebrow: 'EXECUTIVE PROPOSAL · YAMAHA DCX',
  titleMain: 'SEKAR AI',
  titleAccent: 'Standard Event Kiosk, Retail QR & Ambassador.',
  subtitle:
    'Ekosistem digital Yamaha dengan SEKAR sebagai pemeran utama di Kiosk 55" berteknologi CCTV & Machine Learning untuk counting, monitoring, dan tracking database event secara real-time.',
  ctaLabel: 'Mulai Presentasi',
}

/* ---------------- SLIDE 2: EKOSISTEM AKTIVASI (4 STEPS, DAYLIGHT) ---------------- */
export const ACTIVATION_OVERVIEW_DATA = {
  eyebrow: '02 · STRATEGI MULTI-TITIK',
  title: 'Empat Gerbang',
  accent: 'Aktivasi SEKAR',
  channels: [
    {
      id: 'ambassador',
      code: '01',
      badge: 'APPROACHING UTAMA',
      title: 'Mobile Ambassador NFC',
      location: 'Event Mall · Pameran · Area Publik',
      description:
        'Ambassador berkeliling membawa NFC Smart Lanyard. Cukup tap ke smartphone pengunjung (< 2 detik), SEKAR AI langsung terbuka tanpa instal aplikasi.',
      impact: 'Menjemput konsumen di luar booth tanpa terasa canggung.',
      image: LIGHT_MEDIA.ambassadorNfc,
      imageCaption: 'SEKAR Ambassador & Yamaha NMAX Turbo',
    },
    {
      id: 'store-qr',
      code: '02',
      badge: 'ALWAYS-ON RETAIL',
      title: 'QR Code Tag Toko & Kafe Mitra',
      location: 'Coffee Shop · Toko Aksesori · Kasir Dealer',
      description:
        'Acrylic QR Table Standee dipasang di meja kasir mitra sekitar dealer. Pengunjung scan sambil santai untuk klaim e-voucher servis & promo Yamaha terdekat.',
      impact: 'Prospek masuk otomatis 24/7 di luar jam pameran.',
      image: LIGHT_MEDIA.storeQrTag,
      imageCaption: 'QR Table Standee di Lounge & Mitra Yamaha',
    },
    {
      id: 'unit-hangtag',
      code: '03',
      badge: 'SHOWROOM & BENGKEL',
      title: 'Smart Hangtag & QR Servis',
      location: 'Spion Unit Display · Ruang Tunggu Bengkel',
      description:
        'Hangtag QR di spion Grand Filano & NMAX Turbo membuka info warna ready serta simulasi DP. QR di meja tunggu bengkel menghitung tukar tambah motor lama.',
      impact: 'Mengubah pengunjung showroom & servis jadi pembeli baru.',
      image: LIGHT_MEDIA.filanoLight,
      imageCaption: 'Yamaha Grand Filano Hybrid 125 · Ready Hangtag QR',
    },
    {
      id: 'kiosk-55',
      code: '04',
      badge: 'STANDARD EVENT SETUP',
      title: 'Kiosk 55" SEKAR + CCTV ML',
      location: 'Atrium Mall · Main Booth · Flagship Event',
      description:
        'Standar event Yamaha ke depan: SEKAR hadir sebagai pemeran utama di layar 55" yang terintegrasi kamera CCTV & Machine Learning untuk counting, dwell time, dan tracking database.',
      impact: 'Menyatukan pengalaman interaktif & analitik pengunjung event.',
      image: LIGHT_MEDIA.boothKiosk,
      imageCaption: 'Standard Event Booth · SEKAR Host, Filano, NMAX Turbo & CCTV ML',
    },
  ],
}

/* ---------------- SLIDE 3: VIDEO DEMO 01 — AMBASSADOR NFC ---------------- */
export const NFC_VIDEO_DATA = {
  eyebrow: '03 · VIDEO DEMO 01',
  title: 'Mobile Ambassador',
  accent: 'Tap-to-Meet NFC',
  subtitle: 'Simulasi nyata bagaimana Ambassador menjangkau pengunjung di mall hingga e-voucher masuk ke WhatsApp & CRM.',
  video: DEMO_VIDEOS.ambassadorNfc,
  chapters: [
    { code: '00:00', label: 'Sapa di Koridor Mall', start: 0 },
    { code: '00:03', label: 'Tap Kartu NFC (< 2 dtk)', start: 3.4 },
    { code: '00:07', label: 'Voucher WA & CRM Dealer', start: 7.0 },
  ],
}

/* ---------------- SLIDE 4: VIDEO DEMO 02 — QR CODE TAG TOKO ---------------- */
export const QR_VIDEO_DATA = {
  eyebrow: '04 · VIDEO DEMO 02',
  title: 'QR Code Tag Toko',
  accent: '& Hangtag Unit',
  subtitle: 'Tiga titik aktivasi 24/7 tanpa biaya penjaga tambahan — seluruhnya terlacak per lokasi.',
  video: DEMO_VIDEOS.qrToko,
  chapters: [
    { code: 'TAG 01', label: 'Table Standee Toko & Kafe', start: 0 },
    { code: 'TAG 02', label: 'Hangtag Spion Grand Filano', start: 4.5 },
    { code: 'TAG 03', label: 'QR Ruang Tunggu Bengkel', start: 9.0 },
  ],
  bonusNote:
    'Ide Tambahan: Stiker QR pada nota servis & box serah terima unit baru untuk reminder servis otomatis dan referral.',
}

/* ---------------- SLIDE 5: STANDARD EVENT KIOSK 55" (SEKAR + CCTV ML) ---------------- */
export const KIOSK_VIDEO_DATA = {
  eyebrow: '05 · STANDARD EVENT SETUP',
  title: 'Kiosk SEKAR 55"',
  accent: '+ CCTV & ML Vision',
  subtitle:
    'Standar event Yamaha berikutnya: SEKAR sebagai pemeran utama di layar 55" dengan kamera CCTV & Machine Learning untuk monitoring, counting, dan tracking database event.',
  video: DEMO_VIDEOS.kiosk55,
  chapters: [
    { code: '00:00', label: 'Standard Event + CCTV ML', start: 0 },
    { code: '00:04', label: 'SEKAR Pemeran Utama', start: 3.8 },
    { code: '00:08', label: 'QR & Database Tracking', start: 7.6 },
  ],
}

/* ---------------- SLIDE 6: REAL-TIME DATA FLOW ---------------- */
export const DATA_FLOW_DATA = {
  eyebrow: '06 · EKOSISTEM & ML ANALYTICS',
  title: 'Satu Mesin Data',
  accent: 'Empat Kanal Terpadu',
  subtitle:
    'NFC Ambassador, QR Tag, Kiosk SEKAR 55", serta CCTV & ML Counting bermuara ke satu database event & CRM dealer.',
  analyticsSummary: [
    { label: 'Footfall CCTV', value: '1.240' },
    { label: 'Interaksi', value: '418' },
    { label: 'Avg Dwell', value: '2m 14d' },
  ],
  liveFeedItems: [
    {
      id: 'crm-1',
      visitor: 'Nadia Putri',
      phone: '0812-****-8841',
      model: 'Yamaha NMAX Turbo',
      location: 'Atrium Mall Jakarta',
      channel: 'Kiosk SEKAR · CCTV #14',
      dealer: 'Yamaha Flagship Jakarta',
      voucher: 'E-Voucher Rp 500rb',
    },
    {
      id: 'crm-2',
      visitor: 'Budi Santoso',
      phone: '0813-****-2209',
      model: 'Yamaha Grand Filano',
      location: 'Kopi Senja (Mitra)',
      channel: 'QR Standee Toko',
      dealer: 'Yamaha Sentral Surabaya',
      voucher: 'Voucher Servis Rp 50rb',
    },
    {
      id: 'crm-3',
      visitor: 'Rina Kusuma',
      phone: '0811-****-5532',
      model: 'NMAX Turbo (Trade-In)',
      location: 'Ruang Tunggu Bengkel',
      channel: 'QR Service · Mio M3',
      dealer: 'Yamaha Flagship Yogya',
      voucher: 'Estimasi Trade-In + Test Ride',
    },
    {
      id: 'crm-4',
      visitor: 'Dimas Pratama',
      phone: '0856-****-9104',
      model: 'Grand Filano Lux',
      location: 'Showroom Unit Display',
      channel: 'Hangtag Spion #GF-04',
      dealer: 'Yamaha Flagship Bandung',
      voucher: 'Simulasi Kredit WA',
    },
  ],
}

/* ---------------- SLIDE 7: INFRASTRUKTUR (4 STEPS, OBSIDIAN) ---------------- */
export const INFRASTRUCTURE_DATA = {
  eyebrow: '07 · KEBUTUHAN SETUP',
  title: 'Infrastruktur',
  accent: '& Kit Aktivasi',
  subtitle: 'Satu paket perangkat terpadu untuk menjalankan seluruh titik aktivasi, CCTV ML, dan 4 opsi event.',
  cards: [
    {
      id: 'kit',
      number: '01',
      tag: 'ACTIVATION KIT',
      title: 'NFC Ambassador & Retail QR Kit',
      description:
        'Kartu & lanyard NFC custom untuk Mobile Ambassador, Acrylic QR Table Standee untuk toko/kafe mitra & bengkel, serta Smart Hangtag spion unit display Yamaha.',
      specs: ['NFC NTAG215 Lanyard', 'Acrylic QR Standee', 'Smart Hangtag Spion'],
      image: LIGHT_MEDIA.storeQrTag,
    },
    {
      id: 'touchscreen',
      number: '02',
      tag: 'STANDARD EVENT SETUP',
      title: 'Kiosk SEKAR 55" + CCTV & ML Vision',
      description:
        'Layar vertikal interaktif dengan SEKAR sebagai pemeran utama, dipadukan kamera CCTV IP & Edge ML untuk counting pengunjung, dwell time, dan tracking database event.',
      specs: ['SEKAR Main Host UI', 'CCTV + Edge ML Counting', 'Event Database Sync'],
      image: LIGHT_MEDIA.boothKiosk,
    },
    {
      id: 'hardware',
      number: '03',
      tag: 'OPERATIONAL CORE',
      title: 'Laptop, Tablet & MiFi Portable',
      description:
        'Laptop pengembangan & kontrol event (kelas Rp 16–17 jt), tablet pendamping Ambassador di lapangan, serta modem MiFi 4G portabel agar koneksi stabil tanpa tergantung Wi-Fi mall.',
      specs: ['Laptop Rp 16–17 Jt', 'Tablet Ambassador', 'MiFi 4G Portable'],
      image: LIGHT_MEDIA.ambassadorNfc,
    },
    {
      id: 'cloud',
      number: '04',
      tag: '24/7 ENGINE',
      title: 'Cloud VPS, AI API & WA Gateway',
      description:
        'Server aktif 24/7 untuk melacak sumber setiap QR toko & NFC, memproses respons SEKAR AI secara instan, dan mengirim e-voucher resmi ke WhatsApp konsumen.',
      specs: ['VPS 24/7 + SSL', 'AI Engine API', 'WhatsApp Official API'],
      image: LIGHT_MEDIA.nmaxLight,
    },
  ],
}

/* ---------------- SLIDE 8: OPSI PENDEKATAN EVENT (SEBELUM ANGGARAN) ---------------- */
export const APPROACHING_OPTIONS = {
  eyebrow: '08 · MODUL OPSIONAL EVENT',
  title: 'Empat Opsi',
  accent: 'Pendekatan Pengunjung',
  subtitle: 'Berjalan di atas infrastruktur yang sama — dapat dipilih atau dirotasi sesuai karakter acara.',
  options: [
    {
      id: 'gamification',
      code: '01',
      label: 'Stamp Rally',
      category: 'GAMIFICATION',
      recommended: true,
      name: 'SEKAR Stamp Rally & Mystery Prize',
      hook: '“Tantangan 30 detik: kumpulkan stempel digital dari NFC & Layar 55" untuk buka hadiah langsung!”',
      bestFor: 'Mall Exhibition · Launching Model Baru',
      metric: '94% Partisipasi',
    },
    {
      id: 'portrait',
      code: '02',
      label: 'AI Portrait',
      category: 'PHOTO SOUVENIR',
      recommended: false,
      name: 'SEKAR AI Rider Portrait',
      hook: '“Foto 3 detik di booth, jadi poster riding ala majalah bareng Grand Filano dalam 15 detik!”',
      bestFor: 'Lifestyle Mall · Gen-Z & Classy Series',
      metric: '88% Share IG Story',
    },
    {
      id: 'arcade',
      code: '03',
      label: 'Reaction Game',
      category: 'CROWD ARCADE',
      recommended: false,
      name: 'Yamaha Reaction & Rev Challenge',
      hook: '“Adu cepat refleks start ala MotoGP 15 detik di samping NMAX — kejar skor tertinggi hari ini!”',
      bestFor: 'Outdoor Roadshow · Komunitas MAXi',
      metric: '92% Crowd Magnet',
    },
    {
      id: 'utility',
      code: '04',
      label: 'Pocket Advisor',
      category: 'HIGH-INTENT UTILITY',
      recommended: false,
      name: 'SEKAR Instant Pocket Advisor',
      hook: '“Cek estimasi cicilan atau tukar tambah Yamaha Mio M3 kamu hanya dalam 20 detik.”',
      bestFor: 'Showroom Event · Trade-In & SPK',
      metric: '91% Kualitas Prospek',
    },
  ],
}

/* ---------------- SLIDE 9: ANGGARAN CapEx & OpEx (MINIMALIST LEAN PILOT) ---------------- */
export const BUDGET_PROPOSAL = {
  eyebrow: '09 · ESTIMASI BIAYA PENGAJUAN (OPSI MINIMALIST)',
  title: 'Transparansi',
  accent: 'Investasi & Operasional',
  footnote:
    '*Acuan riset pasar Indonesia (Des 2026): Laptop Rp 16–17 jt + hardware & cloud minimalist pilot. Modul CCTV IP + Edge ML counting opsional (est. terpisah Rp 1–2,5 jt atau gunakan CCTV existing event).',
  capex: {
    label: 'ONE-TIME SETUP · CapEx',
    title: 'Investasi Awal',
    items: [
      {
        id: 'laptop',
        name: 'Laptop Operasional',
        note: 'Rentang Rp 16–17 jt (dev, kontrol event & 3D)',
        amount: 16500000,
      },
      {
        id: 'kiosk-screen',
        name: 'Layar Touchscreen 43" + Standing Bracket',
        note: 'Smart TV 43" + IR touch overlay + stand',
        amount: 8500000,
      },
      {
        id: 'tablet',
        name: 'Tablet Ambassador (11" 4/128GB)',
        note: 'Acuan Redmi Pad 2 garansi resmi',
        amount: 3100000,
      },
      {
        id: 'nfc-qr-kit',
        name: 'Kit NFC, QR Standee & Hangtag Unit',
        note: '10 NFC lanyard, 15 akrilik A6/A5, 50 hangtag',
        amount: 1050000,
      },
      {
        id: 'modem-mifi',
        name: 'Modem MiFi 4G Portable',
        note: 'Acuan Telkomsel Orbit MiFi N1 / N3',
        amount: 650000,
      },
    ],
  },
  opex: {
    label: 'MONTHLY · OpEx',
    title: 'Operasional Rutin / Bulan',
    items: [
      {
        id: 'wa-gateway',
        name: 'WhatsApp Gateway / Meta API',
        note: '1.000 service msg gratis + kuota e-voucher pilot',
        amount: 250000,
      },
      {
        id: 'ai-api',
        name: 'Kredit AI Engine API (Tier Ringan)',
        note: 'Rekomendasi unit & chat qualification pilot',
        amount: 150000,
      },
      {
        id: 'domain-data',
        name: 'Domain .id, SSL & Kuota Data MiFi',
        note: 'SSL gratis + alokasi domain/bln + data 4G',
        amount: 140000,
      },
      {
        id: 'cloud-vps',
        name: 'Cloud VPS 24/7 & Tracking QR',
        note: 'Acuan Biznet Gio NEO Lite 2 Core / 2 GB',
        amount: 110000,
      },
    ],
  },
}

/* ---------------- SLIDE 10: TIMELINE & PENUTUP ---------------- */
export const TIMELINE_CLOSING_DATA = {
  eyebrow: '10 · PETA JALAN EKSEKUSI',
  title: 'Siap Tayang dalam',
  accent: 'Empat Minggu',
  phases: [
    {
      period: 'MINGGU 1–2',
      title: 'Setup Perangkat & Cloud',
      detail: 'Pengadaan Kiosk 55", laptop, VPS 24/7 & WA Gateway.',
    },
    {
      period: 'MINGGU 3',
      title: 'Produksi Kit Aktivasi',
      detail: 'Cetak NFC Ambassador, QR Standee Toko & Hangtag Unit.',
    },
    {
      period: 'MINGGU 4',
      title: 'Pilot Activation',
      detail: 'Uji lapangan di 1 dealer pilot, 5 toko mitra & 1 event mall.',
    },
    {
      period: 'BULAN 2+',
      title: 'Ekspansi Ekosistem',
      detail: 'Roadshow Ambassador, perluasan QR retail & evaluasi CRM.',
    },
  ],
  closingTitle: 'Siap Mengaktifkan SEKAR',
  closingAccent: 'di Setiap Titik Konsumen Yamaha.',
  closingSignature: 'Diajukan oleh Tim IT DCX · Yamaha Indonesia',
}
