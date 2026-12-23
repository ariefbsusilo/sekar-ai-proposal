import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bell,
  Camera,
  Check,
  MapPin,
  MessageCircle,
  Nfc,
  Share2,
  Ticket,
  Trophy,
} from 'lucide-react'
import { LIGHT_MEDIA } from '../assets/media'

const EASE = [0.22, 1, 0.36, 1]

function usePrototypeBeat(resetKey, durations = [2700, 2900, 3800]) {
  const [beat, setBeat] = useState(0)

  useEffect(() => {
    setBeat(0)
  }, [resetKey])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setBeat((prev) => (prev + 1) % 3)
    }, durations[beat])
    return () => window.clearTimeout(timer)
  }, [beat, resetKey, durations])

  return beat
}

function PrototypeStepBar({ labels, activeBeat, groupId = 'proto' }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {labels.map((lbl, idx) => {
        const active = idx === activeBeat
        const done = idx < activeBeat
        return (
          <div
            key={lbl}
            className={`relative rounded-md px-2.5 py-1.5 font-mono text-[9.5px] transition-colors flex items-center justify-between overflow-hidden ${
              active
                ? 'text-white font-medium'
                : done
                  ? 'bg-white border border-[#DCE0E8] text-[#0038C8]'
                  : 'bg-white/80 border border-[#E5E7EB] text-[#8A94A6]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`proto-step-pill-${groupId}`}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-md bg-[#111317]"
              />
            )}
            <span className="relative z-10 truncate">{lbl}</span>
            {active && (
              <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#60A5FA] shrink-0" />
            )}
          </div>
        )
      })}
    </div>
  )
}

/* =========================================================================
   PROTOTYPE 01: GAMIFICATION — SEKAR STAMP RALLY & MYSTERY PRIZE
   Shows Real Mall Booth + Animated Physical Event Floorplan + Live Phone Passport
   ========================================================================= */
function PrototypeStampRally() {
  const beat = usePrototypeBeat('rally')
  const labels = ['01 Koridor (NFC)', '02 Booth (55")', '03 Klaim Hadiah']

  // Visitor physical coordinates on the 3-stop floorplan SVG
  const beaconCoords = [
    { x: 46, y: 60 },
    { x: 162, y: 34 },
    { x: 274, y: 60 },
  ]
  const activePos = beaconCoords[beat]

  return (
    <div className="flex flex-col h-full justify-between gap-2.5">
      <PrototypeStepBar labels={labels} activeBeat={beat} groupId="rally" />

      <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
        {/* LEFT: REAL BOOTH VISUAL + PHYSICAL EVENT FLOORPLAN JOURNEY */}
        <div className="sm:col-span-6 flex flex-col justify-between gap-2.5">
          {/* Real Mall Event Photo */}
          <div className="relative overflow-hidden rounded-xl border border-[#DCE0E8] bg-white aspect-[16/9]">
            <img
              src={LIGHT_MEDIA.boothKiosk}
              alt="Suasana Booth Mall Yamaha dengan Kiosk 55 inci"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111317]/85 via-[#111317]/35 to-transparent px-3 py-2 flex items-center justify-between">
              <span className="font-mono text-[8.5px] font-medium tracking-wider uppercase text-white">
                {beat === 0
                  ? 'POS 01 · KORIDOR MALL (AMBASSADOR)'
                  : beat === 1
                    ? 'POS 02 · BOOTH LAYAR 55"'
                    : 'POS 03 · DISPLAY UNIT & HADIAH'}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
          </div>

          {/* Physical Floorplan Map showing how Gamification moves foot traffic into booth */}
          <div className="flex-1 rounded-xl border border-[#DCE0E8] bg-white p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between font-mono text-[8.5px] uppercase tracking-wider text-[#667085]">
              <span>ALUR PERGERAKAN PENGUNJUNG DI EVENT</span>
              <span className="text-[#0038C8] font-semibold">3 POS</span>
            </div>

            <svg viewBox="0 0 320 96" className="w-full h-[84px] my-1" aria-label="Denah 3 Pos Stamp Rally">
              {/* Walking dashed route */}
              <path
                d="M 46 60 Q 104 20, 162 34 T 274 60"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              {/* 3 Physical Event Stations */}
              {[
                { x: 46, y: 60, num: '1', name: 'Koridor NFC' },
                { x: 162, y: 34, num: '2', name: 'Layar 55"' },
                { x: 274, y: 60, num: '3', name: 'Unit & Hadiah' },
              ].map((st, idx) => {
                const done = idx <= beat
                return (
                  <g key={st.num}>
                    <circle
                      cx={st.x}
                      cy={st.y}
                      r="11"
                      fill={done ? '#0038C8' : '#F4F5F8'}
                      stroke={done ? '#0038C8' : '#CBD5E1'}
                      strokeWidth="1.5"
                    />
                    <text
                      x={st.x}
                      y={st.y + 3.5}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="600"
                      fill={done ? '#FFFFFF' : '#667085'}
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {st.num}
                    </text>
                    <text
                      x={st.x}
                      y={st.y + 24}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight={idx === beat ? '600' : '400'}
                      fill={idx === beat ? '#111317' : '#667085'}
                    >
                      {st.name}
                    </text>
                  </g>
                )
              })}

              {/* Moving Visitor Location Pulse */}
              <motion.circle
                animate={{ cx: activePos.x, cy: activePos.y }}
                transition={{ duration: 0.7, ease: EASE }}
                r="16"
                fill="none"
                stroke="#0038C8"
                strokeWidth="1.5"
                opacity="0.45"
              />
            </svg>

            <p className="text-[10px] text-[#525866] leading-snug">
              Menggiring pengunjung dari koridor masuk ke dalam booth secara sukarela tanpa hard-selling.
            </p>
          </div>
        </div>

        {/* RIGHT: LIVE HIGH-FIDELITY SMARTPHONE DIGITAL PASSPORT */}
        <div className="sm:col-span-6 flex items-center justify-center">
          <div className="w-full max-w-[270px] h-full rounded-[24px] border border-[#CFD4DF] bg-[#E5E8EF] p-[4px] shadow-[0_18px_40px_-18px_rgba(17,19,23,0.2)]">
            <div className="relative h-full w-full rounded-[20px] bg-white p-3.5 flex flex-col justify-between overflow-hidden">
              {/* Top Mini Phone Status + Header */}
              <div>
                <div className="flex items-center justify-between pb-2.5 border-b border-[#ECEEF2]">
                  <div className="flex items-center gap-2">
                    <img
                      src={LIGHT_MEDIA.sekar}
                      alt="SEKAR"
                      className="h-7 w-7 rounded-full object-cover object-top border border-[#E2E5EC]"
                    />
                    <div>
                      <div className="text-[11px] font-semibold text-[#111317] leading-tight">
                        Paspor Event Yamaha
                      </div>
                      <div className="font-mono text-[8px] text-[#667085]">SEKAR STAMP RALLY</div>
                    </div>
                  </div>
                  <span className="rounded bg-[#F4F5F8] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#0038C8]">
                    {beat + 1}/3
                  </span>
                </div>

                {/* 3 Stamp Circles */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    { title: 'NFC', icon: Nfc },
                    { title: 'Trivia 55"', icon: Check },
                    { title: 'Hadiah', icon: Ticket },
                  ].map((s, idx) => {
                    const done = idx <= beat
                    const Icon = s.icon
                    return (
                      <div
                        key={s.title}
                        className={`rounded-lg border py-2 px-1 text-center transition-colors ${
                          done ? 'border-[#0038C8] bg-[#0038C8]/[0.05]' : 'border-[#E5E7EB] bg-[#F8F9FB]'
                        }`}
                      >
                        <motion.div
                          animate={idx === beat ? { scale: [0.7, 1.15, 1] } : { scale: 1 }}
                          transition={{ duration: 0.4 }}
                          className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full mb-1 ${
                            done ? 'bg-[#0038C8] text-white' : 'bg-white border border-[#DCE0E8] text-[#98A2B3]'
                          }`}
                        >
                          {done ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3 w-3" />}
                        </motion.div>
                        <div className="text-[9.5px] font-semibold text-[#111317]">{s.title}</div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Dynamic Screen Body per Stop */}
              <div className="mt-2.5 flex-1 flex flex-col justify-end">
                <AnimatePresence mode="wait">
                  {beat === 0 && (
                    <motion.div
                      key="r-0"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl bg-[#F4F5F8] border border-[#E5E7EB] p-3"
                    >
                      <div className="font-mono text-[8.5px] font-semibold text-[#0038C8]">
                        STAMP #1 TERCATAT ✓
                      </div>
                      <p className="mt-1 text-[11px] font-medium text-[#111317] leading-snug">
                        “Halo! Stempel pertama dari Ambassador aktif. Lanjut ke Layar 55&quot; di booth untuk hadiahmu!”
                      </p>
                    </motion.div>
                  )}

                  {beat === 1 && (
                    <motion.div
                      key="r-1"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl bg-[#F4F5F8] border border-[#E5E7EB] p-3"
                    >
                      <div className="font-mono text-[8.5px] font-semibold text-[#0038C8]">
                        MISI LAYAR 55&quot; · 10 DETIK
                      </div>
                      <p className="mt-1 text-[11px] font-medium text-[#111317]">
                        Bagasi Grand Filano muat helm half-face?
                      </p>
                      <div className="mt-2 flex gap-1.5">
                        <span className="rounded bg-[#0038C8] px-2 py-1 text-[10px] font-semibold text-white">
                          Muat! 27L ✓
                        </span>
                        <span className="rounded bg-white border border-[#DCE0E8] px-2 py-1 text-[10px] text-[#667085]">
                          Tidak
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {beat === 2 && (
                    <motion.div
                      key="r-2"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl bg-[#111317] text-white p-3"
                    >
                      <div className="font-mono text-[8.5px] font-semibold text-emerald-400">
                        MYSTERY PRIZE TERBUKA ✓
                      </div>
                      <div className="mt-1 text-xs font-semibold leading-snug">
                        E-Voucher Rp 500rb &amp; Priority Test Ride
                      </div>
                      <div className="mt-1.5 flex items-center gap-1 text-[9.5px] text-slate-300">
                        <MessageCircle className="h-3 w-3 text-emerald-400 shrink-0" />
                        <span>Terkirim ke WA · Masuk CRM</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   PROTOTYPE 02: AI PHOTO SOUVENIR — SEKAR AI RIDER PORTRAIT
   Shows Real Camera Capture -> Real Scanning Transform -> ACTUAL Editorial Poster + IG Story
   ========================================================================= */
function PrototypeRiderPortrait() {
  const beat = usePrototypeBeat('portrait', [2400, 2600, 4200])
  const labels = ['01 Foto 3 Detik', '02 Render AI 15 dtk', '03 Hasil Poster & IG']

  return (
    <div className="flex flex-col h-full justify-between gap-2.5">
      <PrototypeStepBar labels={labels} activeBeat={beat} groupId="portrait" />

      <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
        {/* LEFT: LIVE 55" PHOTO BOOTH -> REAL FINISHED MAGAZINE POSTER */}
        <div className="sm:col-span-6 flex items-center justify-center">
          <div className="relative h-full w-full max-w-[260px] min-h-[268px] overflow-hidden rounded-xl border border-[#111317] bg-[#111317] shadow-[0_20px_44px_-20px_rgba(17,19,23,0.3)]">
            <AnimatePresence mode="wait">
              {beat === 0 && (
                <motion.div
                  key="p-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative h-full w-full flex flex-col items-center justify-between p-4 text-white"
                >
                  {/* Camera HUD */}
                  <div className="w-full flex items-center justify-between font-mono text-[8.5px] text-slate-300">
                    <span className="inline-flex items-center gap-1">
                      <Camera className="h-3 w-3 text-red-400" />
                      55&quot; AI CAM
                    </span>
                    <span>f/1.8 · 4K</span>
                  </div>

                  {/* Corner Focus Brackets */}
                  <div className="relative flex flex-col items-center justify-center w-40 h-40">
                    <span className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-white/80" />
                    <span className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-white/80" />
                    <span className="absolute left-0 bottom-0 h-5 w-5 border-l-2 border-b-2 border-white/80" />
                    <span className="absolute right-0 bottom-0 h-5 w-5 border-r-2 border-b-2 border-white/80" />

                    <img
                      src={LIGHT_MEDIA.sekar}
                      alt="Pengunjung bersiap foto"
                      className="h-24 w-24 rounded-full object-cover object-top border-2 border-white/40"
                    />
                    <span className="mt-2 font-mono text-sm font-bold tracking-widest">
                      3 … 2 … 1
                    </span>
                  </div>

                  {/* Realistic Camera Shutter Flash */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0, 0.9, 0] }}
                    transition={{ duration: 2.1, times: [0, 0.75, 0.82, 1] }}
                    className="pointer-events-none absolute inset-0 bg-white"
                  />

                  <div className="font-mono text-[8.5px] uppercase tracking-widest text-slate-400">
                    AMBIL FOTO PENGUNJUNG
                  </div>
                </motion.div>
              )}

              {beat === 1 && (
                <motion.div
                  key="p-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative h-full w-full overflow-hidden"
                >
                  {/* Real Poster Being Revealed by Scanning Curtain */}
                  <img
                    src={LIGHT_MEDIA.riderPoster}
                    alt="Rendering AI Rider Portrait"
                    className="h-full w-full object-cover object-top opacity-45 blur-[2px]"
                  />
                  <motion.div
                    initial={{ height: '0%' }}
                    animate={{ height: '100%' }}
                    transition={{ duration: 2.2, ease: EASE }}
                    className="absolute inset-x-0 top-0 overflow-hidden border-b-2 border-[#0038C8]"
                  >
                    <img
                      src={LIGHT_MEDIA.riderPoster}
                      alt="Rendered Preview"
                      className="w-full h-[270px] object-cover object-top"
                    />
                  </motion.div>

                  <div className="absolute inset-x-3 bottom-3 rounded-lg bg-[#111317]/90 px-3 py-2 text-white backdrop-blur-sm">
                    <div className="font-mono text-[8.5px] text-[#60A5FA] font-semibold">
                      SEKAR AI RENDER · 15 DETIK
                    </div>
                    <div className="text-[10.5px] mt-0.5">
                      Memadukan gaya Urban + Grand Filano…
                    </div>
                  </div>
                </motion.div>
              )}

              {beat === 2 && (
                <motion.div
                  key="p-2"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative h-full w-full"
                >
                  {/* ACTUAL STUNNING FINISHED EDITORIAL MAGAZINE POSTER */}
                  <img
                    src={LIGHT_MEDIA.riderPoster}
                    alt="Hasil Jadi Poster SEKAR AI Rider Portrait"
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Subtle Authentic Editorial Magazine Header & Footer Overlay */}
                  <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#111317]/70 to-transparent px-3 pt-2.5 pb-6 flex items-center justify-between text-white">
                    <span className="font-mono text-[8.5px] font-semibold tracking-[0.2em]">
                      YAMAHA CLASSY
                    </span>
                    <span className="font-mono text-[8px] opacity-80">EDITION 2026</span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111317]/90 via-[#111317]/40 to-transparent px-3 pb-2.5 pt-8 text-white">
                    <div className="text-sm font-semibold tracking-tight leading-tight">
                      Urban Classy Ride
                    </div>
                    <div className="font-mono text-[8px] text-slate-300 mt-0.5">
                      GRAND FILANO HYBRID · #SEKARAI
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT: WHATSAPP DELIVERY + VIRAL IG STORY SHARE PREVIEW */}
        <div className="sm:col-span-6 flex flex-col justify-between gap-2.5">
          {/* WhatsApp Auto-Delivery Card */}
          <div className="rounded-xl border border-[#DCE0E8] bg-white p-3.5 shadow-xs">
            <div className="flex items-center justify-between pb-2 border-b border-[#ECEEF2] mb-2.5">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-600 text-white">
                  <MessageCircle className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-semibold text-[#111317]">
                  Kirim HD via WhatsApp
                </span>
              </div>
              <span className="font-mono text-[8.5px] text-emerald-700 font-semibold">
                OTOMATIS
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-lg bg-[#F4F5F8] p-2">
              <img
                src={LIGHT_MEDIA.riderPoster}
                alt="Thumbnail Poster WA"
                className="h-14 w-11 rounded object-cover object-top shrink-0 border border-[#DCE0E8]"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-[#111317] leading-snug">
                  “Poster riding Yamaha HD kamu sudah jadi!”
                </div>
                <p className="text-[10px] text-[#525866] mt-0.5 leading-snug">
                  Tap untuk simpan &amp; unggah ke IG Story. Bonus E-Voucher servis terlampir.
                </p>
              </div>
            </div>
          </div>

          {/* Organic Social Reach Card */}
          <div className="flex-1 rounded-xl border border-[#DCE0E8] bg-white p-3.5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111317]">
                <Share2 className="h-4 w-4 text-[#0038C8]" />
                Eksposur Organik IG Story
              </div>
              <span className="font-mono text-[9px] font-semibold text-[#0038C8]">
                FREE REACH
              </span>
            </div>

            <p className="text-[11px] text-[#525866] leading-relaxed my-1.5">
              Karena hasil fotonya estetik layaknya pemotretan majalah, pengunjung dengan bangga
              membagikannya ke teman &amp; keluarga — membawa branding Yamaha gratis ke ribuan
              impresi organik.
            </p>

            <div className="flex items-center justify-between border-t border-[#ECEEF2] pt-2 font-mono text-[9px] text-[#667085]">
              <span>Penolakan pengunjung: Nyaris 0%</span>
              <span className="text-emerald-700 font-semibold">CRM SYNC ✓</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   PROTOTYPE 03: CROWD ARCADE — YAMAHA REACTION & REV CHALLENGE
   Shows Real Crowd Arcade Photo + Live 55" Motorsport Timing Screen
   ========================================================================= */
function PrototypeReactionChallenge() {
  const beat = usePrototypeBeat('arcade', [2400, 2400, 3600])
  const labels = ['01 Lampu Start', '02 Adu Refleks', '03 Live Leaderboard']

  return (
    <div className="flex flex-col h-full justify-between gap-2.5">
      <PrototypeStepBar labels={labels} activeBeat={beat} groupId="arcade" />

      <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
        {/* LEFT: REAL EXCITED CROWD AT YAMAHA ROADSHOW BOOTH */}
        <div className="sm:col-span-6 flex flex-col justify-between gap-2.5">
          <div className="relative overflow-hidden rounded-xl border border-[#DCE0E8] bg-white aspect-[16/10]">
            <img
              src={LIGHT_MEDIA.arcadeCrowd}
              alt="Kerumunan pengunjung mencoba Yamaha Reaction Challenge di mall"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111317]/85 to-transparent px-3 py-2 flex items-center justify-between">
              <span className="font-mono text-[8.5px] font-medium tracking-wider uppercase text-white">
                SUASANA CROWD MAGNET DI BOOTH
              </span>
              <span className="font-mono text-[8.5px] text-emerald-400">LIVE EVENT</span>
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-[#DCE0E8] bg-white p-3 flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-[#F4F5F8] px-2.5 py-2">
                <div className="font-mono text-[8px] uppercase text-[#667085]">DURASI SESI</div>
                <div className="font-mono text-sm font-bold text-[#111317] mt-0.5">15 Detik</div>
              </div>
              <div className="rounded-lg bg-[#F4F5F8] px-2.5 py-2">
                <div className="font-mono text-[8px] uppercase text-[#667085]">PENONTON / SESI</div>
                <div className="font-mono text-sm font-bold text-[#0038C8] mt-0.5">3–5 Orang</div>
              </div>
            </div>
            <p className="text-[10.5px] text-[#525866] leading-snug mt-2">
              Teman &amp; pengunjung lain berhenti menonton lalu ikut mengantre mencoba mengalahkan
              skor tertinggi harian.
            </p>
          </div>
        </div>

        {/* RIGHT: LIVE CLOSE-UP 55" MOTORSPORT TIMING DISPLAY */}
        <div className="sm:col-span-6 rounded-xl border border-[#1E222B] bg-[#111317] text-white p-4 flex flex-col justify-between shadow-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-mono text-[8.5px] tracking-[0.16em] uppercase text-slate-400">
              LAYAR 55&quot; · TIMING GANTRY
            </span>
            <span className="font-mono text-[8.5px] text-[#60A5FA]">REVS YOUR HEART</span>
          </div>

          <AnimatePresence mode="wait">
            {beat === 0 && (
              <motion.div
                key="rc-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="my-auto text-center space-y-3"
              >
                <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/50 px-4 py-3">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.span
                      key={i}
                      initial={{ backgroundColor: '#272B36', boxShadow: 'none' }}
                      animate={{
                        backgroundColor: '#EF4444',
                        boxShadow: '0 0 14px rgba(239, 68, 68, 0.9)',
                      }}
                      transition={{ delay: i * 0.34, duration: 0.14 }}
                      className="h-5 w-5 rounded-full border border-white/15"
                    />
                  ))}
                </div>
                <div>
                  <div className="text-xs font-semibold">Bersiap di Garis Start…</div>
                  <div className="mt-2 mx-auto max-w-[190px]">
                    <div className="flex justify-between font-mono text-[8px] text-slate-400 mb-1">
                      <span>ENGINE REV</span>
                      <span className="text-red-400">8.900 RPM</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: '25%' }}
                        animate={{ width: '92%' }}
                        transition={{ duration: 1.8, ease: EASE }}
                        className="h-full bg-gradient-to-r from-[#0038C8] to-red-500"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {beat === 1 && (
              <motion.div
                key="rc-1"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="my-auto text-center"
              >
                <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-emerald-400">
                  LIGHTS OUT · GO!
                </div>
                <div className="mt-1 font-mono text-4xl font-bold tracking-tight">
                  0.214<span className="text-base font-normal text-slate-400 ml-1">dtk</span>
                </div>
                <div className="mt-2 inline-block rounded bg-[#0038C8] px-2.5 py-0.5 font-mono text-[9px] font-semibold">
                  PERINGKAT #2 HARI INI!
                </div>
                <p className="mt-2 text-[10px] text-slate-400">
                  Lebih cepat 37% dari rata-rata pengunjung (0.340 dtk)
                </p>
              </motion.div>
            )}

            {beat === 2 && (
              <motion.div
                key="rc-2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="my-auto space-y-1.5"
              >
                <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-slate-400 mb-1">
                  <Trophy className="h-3 w-3 text-amber-400" />
                  LIVE LEADERBOARD HARIAN
                </div>
                {[
                  { r: '#1', n: 'Dimas A.', t: '0.198s', hi: false },
                  { r: '#2', n: 'Anda (Pengunjung)', t: '0.214s', hi: true },
                  { r: '#3', n: 'Rina K.', t: '0.241s', hi: false },
                  { r: '#4', n: 'Fajar P.', t: '0.268s', hi: false },
                ].map((row) => (
                  <div
                    key={row.r}
                    className={`flex items-center justify-between rounded-md px-2.5 py-1.5 text-[11px] ${
                      row.hi ? 'bg-[#0038C8] text-white font-semibold' : 'bg-white/[0.06] text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] opacity-80">{row.r}</span>
                      <span>{row.n}</span>
                    </div>
                    <span className="font-mono text-[10.5px]">{row.t}</span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-2 border-t border-white/10 font-mono text-[8.5px] text-slate-400 flex justify-between">
            <span>Kartu skor + E-Voucher ke WA</span>
            <span className="text-emerald-400">CRM SYNC ✓</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   PROTOTYPE 04: PRACTICAL UTILITY — SEKAR INSTANT POCKET ADVISOR
   Shows Live 20s Buyer Phone Calculator + Dual Output (WA Konsumen + Dealer CRM Hot Lead)
   ========================================================================= */
function PrototypePocketAdvisor() {
  const beat = usePrototypeBeat('utility')
  const labels = ['01 Budget & Trade-In', '02 Bandingkan Unit', '03 WA & Dealer CRM']

  return (
    <div className="flex flex-col h-full justify-between gap-2.5">
      <PrototypeStepBar labels={labels} activeBeat={beat} groupId="utility" />

      <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
        {/* LEFT: REALISTIC BUYER SMARTPHONE ADVISOR */}
        <div className="sm:col-span-6 rounded-xl border border-[#DCE0E8] bg-white p-3.5 flex flex-col justify-between shadow-xs">
          <div className="flex items-center justify-between pb-2 border-b border-[#ECEEF2]">
            <span className="text-xs font-semibold text-[#111317]">
              SEKAR Pocket Advisor
            </span>
            <span className="font-mono text-[8.5px] font-semibold text-[#0038C8]">
              20 DETIK
            </span>
          </div>

          <AnimatePresence mode="wait">
            {beat === 0 && (
              <motion.div
                key="u-0"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="my-auto space-y-3"
              >
                <div>
                  <div className="font-mono text-[8.5px] uppercase text-[#667085] mb-1">
                    OPSI TUKAR TAMBAH (OPSIONAL)
                  </div>
                  <div className="rounded-lg border border-[#0038C8] bg-[#0038C8]/[0.04] px-3 py-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#111317]">
                      Motor Lama: Yamaha Mio M3 2021
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#0038C8]">
                      Est. Rp 11,5 Jt
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#525866]">Target Cicilan Nyaman</span>
                    <span className="font-mono font-semibold text-[#111317]">Rp 1,1 Jt / bln</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#ECEEF2] overflow-hidden">
                    <motion.div
                      initial={{ width: '22%' }}
                      animate={{ width: '65%' }}
                      transition={{ duration: 1.0, ease: EASE }}
                      className="h-full bg-[#0038C8] rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {beat === 1 && (
              <motion.div
                key="u-1"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="my-auto grid grid-cols-2 gap-2.5"
              >
                {[
                  {
                    name: 'Grand Filano',
                    dp: 'DP Nett Rp 0*',
                    monthly: 'Rp 1,08 Jt/bln',
                    img: LIGHT_MEDIA.filanoLight,
                    pick: true,
                  },
                  {
                    name: 'NMAX Turbo',
                    dp: 'DP Nett Rp 2,0 Jt',
                    monthly: 'Rp 1,42 Jt/bln',
                    img: LIGHT_MEDIA.nmaxLight,
                    pick: false,
                  },
                ].map((b) => (
                  <div
                    key={b.name}
                    className={`rounded-lg border p-2 ${
                      b.pick ? 'border-[#0038C8] bg-[#0038C8]/[0.03]' : 'border-[#E5E7EB]'
                    }`}
                  >
                    <div className="aspect-[16/10] overflow-hidden rounded bg-white mb-1.5">
                      <img src={b.img} alt={b.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="text-[11px] font-semibold text-[#111317]">{b.name}</div>
                    <div className="font-mono text-[10px] font-semibold text-[#0038C8]">
                      {b.monthly}
                    </div>
                    <div className="font-mono text-[8.5px] text-[#667085]">{b.dp}</div>
                  </div>
                ))}
              </motion.div>
            )}

            {beat === 2 && (
              <motion.div
                key="u-2"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="my-auto space-y-2.5"
              >
                <div className="rounded-lg border border-[#DCE0E8] bg-[#F8F9FB] p-3 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0038C8] text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-[#111317]">
                      Yamaha Flagship · 1,4 km
                    </div>
                    <div className="text-[10.5px] text-[#525866]">
                      Unit Ready · Test Ride Besok 10:00 WIB
                    </div>
                  </div>
                </div>
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-[10.5px] font-medium text-emerald-800">
                  ✓ Simulasi transparan terkirim — tanpa antre &amp; tanpa tekanan.
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-2 border-t border-[#ECEEF2] font-mono text-[8.5px] text-[#8A94A6]">
            *Setelah potongan estimasi trade-in motor lama
          </div>
        </div>

        {/* RIGHT: DUAL REAL-TIME OUTPUT (KONSUMEN WA + SALESMAN DEALER CRM) */}
        <div className="sm:col-span-6 flex flex-col justify-between gap-2.5">
          {/* Output 1: Visitor WhatsApp */}
          <div className="rounded-xl border border-[#DCE0E8] bg-white p-3.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111317]">
                <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                Ke WhatsApp Pengunjung
              </span>
              <span className="font-mono text-[8.5px] text-emerald-700">INSTAN</span>
            </div>
            <p className="text-[11px] text-[#525866] leading-snug">
              Kartu ringkasan simulasi Grand Filano &amp; NMAX Turbo + pin Google Maps dealer
              terdekat langsung tersimpan di chat WA pengunjung.
            </p>
          </div>

          {/* Output 2: Real Dealer CRM Hot Lead Ticket */}
          <div className="flex-1 rounded-xl border border-[#1E222B] bg-[#111317] text-white p-3.5 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-amber-400">
                <Bell className="h-3 w-3" />
                NOTIFIKASI CRM DEALER
              </span>
              <span className="rounded bg-[#0038C8] px-1.5 py-0.5 font-mono text-[8px] font-semibold">
                HOT LEAD
              </span>
            </div>

            <div className="my-2 space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-400">Minat Unit</span>
                <span className="font-semibold">Grand Filano (Trade-In)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Motor Lama</span>
                <span className="font-mono text-[10px]">Mio M3 2021 · Est. 11,5 Jt</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">PIC Dealer</span>
                <span className="text-[#93C5FD]">Raka P. · SLA &lt; 5 mnt</span>
              </div>
            </div>

            <div className="font-mono text-[8.5px] text-emerald-400">
              Siap di-follow-up salesman dengan konteks lengkap ✓
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ApproachPrototypeStage({ optionIndex }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={optionIndex}
        initial={{ opacity: 0, x: 22, scale: 0.985 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -18, scale: 0.985 }}
        transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
        className="h-full"
      >
        {optionIndex === 0 && <PrototypeStampRally />}
        {optionIndex === 1 && <PrototypeRiderPortrait />}
        {optionIndex === 2 && <PrototypeReactionChallenge />}
        {optionIndex === 3 && <PrototypePocketAdvisor />}
      </motion.div>
    </AnimatePresence>
  )
}
