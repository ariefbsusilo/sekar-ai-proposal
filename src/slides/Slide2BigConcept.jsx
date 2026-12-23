import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bell, Check, MessageCircle, Trophy } from 'lucide-react'
import { LIGHT_MEDIA } from '../assets/media'
import { APPROACHING_OPTIONS } from '../data/proposalData'
import { EXPO_EASE, SPRING_TACTILE } from '../utils/motion'

function StageStampRally() {
  const [stop, setStop] = useState(0)
  useEffect(() => {
    const t = window.setInterval(() => setStop((s) => (s + 1) % 3), 2600)
    return () => window.clearInterval(t)
  }, [])

  const stops = [
    { num: '01', title: 'Koridor Mall · Tap NFC', note: 'Ambassador mengaktifkan Paspor Digital di HP pengunjung.' },
    { num: '02', title: 'Booth · Layar 55"', note: 'Selesaikan 1 trivia singkat 10 detik seputar Grand Filano.' },
    { num: '03', title: 'Buka Hadiah WA', note: 'E-Voucher Rp 500rb & Priority Test Ride terkirim otomatis.' },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center h-full">
      <div className="lg:col-span-7 relative aspect-[16/9] w-full overflow-hidden rounded-2xl gallery-frame">
        <img src={LIGHT_MEDIA.boothKiosk} alt="Booth Yamaha Stamp Rally" className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070A12]/88 via-[#070A12]/40 to-transparent p-5 text-white">
          <div className="font-mono text-xs text-[#93C5FD]">POS {stops[stop].num} / 03 · AKTIF</div>
          <div className="text-xl font-bold mt-0.5">{stops[stop].title}</div>
          <div className="text-[14.5px] text-slate-200 mt-0.5">{stops[stop].note}</div>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col gap-3">
        {stops.map((s, idx) => {
          const active = idx === stop
          const done = idx < stop
          return (
            <div
              key={s.num}
              className={`rounded-2xl p-4 border flex items-center gap-4 transition-all ${
                active
                  ? 'bg-[#0B0F17] border-[#0B0F17] text-white'
                  : 'bg-white border-[#D8DEE9] text-[#0B0F17]'
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold ${
                  active
                    ? 'bg-[#0044FF] text-white'
                    : done
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#EEF2F7] text-[#334155]'
                }`}
              >
                {done ? <Check className="h-5 w-5" /> : s.num}
              </span>
              <div>
                <div className="text-[15.5px] font-bold">{s.title}</div>
                <div className={`text-[13.5px] mt-0.5 ${active ? 'text-slate-200' : 'text-[#475569]'}`}>
                  {s.note}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function StageRiderPortrait() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center h-full">
      <div className="lg:col-span-5 flex justify-center">
        <div className="relative h-[380px] aspect-[3/4] overflow-hidden rounded-2xl gallery-frame bg-[#0B0F17]">
          <img
            src={LIGHT_MEDIA.riderPoster}
            alt="Hasil Poster AI Rider Portrait Yamaha Grand Filano"
            className="h-full w-full object-cover object-top"
          />
          <motion.div
            aria-hidden="true"
            animate={{ y: ['-10%', '115%'] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#60A5FA] shadow-[0_0_22px_6px_rgba(0,68,255,0.65)]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070A12]/90 via-[#070A12]/35 to-transparent p-4 text-white">
            <div className="font-mono text-[11px] tracking-[0.16em] text-[#93C5FD]">HASIL AI · 15 DETIK</div>
            <div className="text-lg font-bold">Grand Filano Editorial Cover</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="rounded-2xl bg-white border border-[#D8DEE9] p-6">
          <div className="font-mono text-xs font-semibold text-[#0044FF] mb-2">ALUR SINGKAT 3 LANGKAH</div>
          <ol className="space-y-3 text-[16px] text-[#1E293B]">
            <li><strong className="text-[#0B0F17]">1. Foto 3 Detik</strong> — Pengunjung berdiri di depan kamera layar 55&quot;.</li>
            <li><strong className="text-[#0B0F17]">2. Render AI 15 Detik</strong> — Dipadukan otomatis bersama Yamaha Grand Filano.</li>
            <li><strong className="text-[#0B0F17]">3. Kirim HD ke WhatsApp</strong> — Siap diunggah ke IG Story (eksposur organik gratis).</li>
          </ol>
        </div>

        <div className="rounded-2xl bg-[#0B0F17] text-white p-5 flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
            <MessageCircle className="h-6 w-6" />
          </span>
          <div>
            <div className="text-[16px] font-bold">WhatsApp · Poster HD &amp; E-Voucher</div>
            <div className="text-[14px] text-slate-300 mt-0.5">
              “Poster riding kamu sudah jadi! Simpan &amp; bagikan ke IG Story ya.”
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StageReactionChallenge() {
  const [lit, setLit] = useState(3)
  useEffect(() => {
    const t = window.setInterval(() => setLit((v) => (v + 1) % 6), 580)
    return () => window.clearInterval(t)
  }, [])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center h-full">
      <div className="lg:col-span-7 relative aspect-[16/9] w-full overflow-hidden rounded-2xl gallery-frame">
        <img src={LIGHT_MEDIA.arcadeCrowd} alt="Kerumunan Reaction Challenge Yamaha NMAX" className="h-full w-full object-cover" />
        <div className="absolute left-4 top-4 rounded-full bg-[#070A12]/85 px-4 py-1.5 font-mono text-xs font-semibold text-emerald-300 border border-white/15">
          LIVE CROWD MAGNET · NMAX
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-[#070A12] text-white p-6 flex flex-col gap-5 cinema-frame">
        <div>
          <div className="font-mono text-xs text-[#60A5FA] mb-3">LAMPU START ALA MOTOGP</div>
          <div className="flex justify-center gap-3 rounded-xl bg-black/50 border border-white/10 py-4 px-3">
            {[0, 1, 2, 3, 4].map((i) => {
              const on = lit < 5 && i <= lit
              return (
                <span
                  key={i}
                  className={`h-8 w-8 rounded-full border border-white/20 transition-all duration-150 ${
                    on ? 'bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.95)]' : 'bg-[#262B38]'
                  }`}
                />
              )
            })}
          </div>
          <div className="mt-3 text-center">
            <span className="font-mono text-3xl font-bold text-white tabular-nums">
              {lit === 5 ? '0.214 dtk' : 'SIAP…'}
            </span>
          </div>
        </div>

        <div className="space-y-2 border-t border-white/15 pt-4">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
            <Trophy className="h-4 w-4" />
            <span>LEADERBOARD HARIAN</span>
          </div>
          {[
            { r: '#1', n: 'Dimas A.', t: '0.198 dtk' },
            { r: '#2', n: 'Pengunjung', t: '0.214 dtk', hi: true },
            { r: '#3', n: 'Rina K.', t: '0.241 dtk' },
          ].map((row) => (
            <div
              key={row.r}
              className={`flex items-center justify-between rounded-lg px-3.5 py-2 text-[14.5px] ${
                row.hi ? 'bg-[#0044FF] font-bold text-white' : 'bg-white/8 text-slate-200'
              }`}
            >
              <span>{row.r} · {row.n}</span>
              <span className="font-mono">{row.t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StagePocketAdvisor() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center h-full">
      <div className="lg:col-span-6 rounded-2xl bg-white border border-[#D8DEE9] p-6 space-y-4 gallery-frame">
        <div className="font-mono text-xs font-semibold text-[#0044FF]">SIMULASI TUKAR TAMBAH 20 DETIK</div>

        <div className="rounded-xl bg-[#F4F6FA] border border-[#D8DEE9] p-4 flex items-center justify-between">
          <div>
            <div className="font-mono text-xs text-[#475569]">MOTOR LAMA</div>
            <div className="text-lg font-bold text-[#0B0F17]">Yamaha Mio M3 2021</div>
          </div>
          <div className="font-mono text-lg font-bold text-[#0044FF]">Est. Rp 11,5 Jt</div>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {[
            { name: 'Grand Filano', price: 'Rp 1,08 Jt/bln', dp: 'DP Nett Rp 0*', img: LIGHT_MEDIA.filanoLight },
            { name: 'NMAX Turbo', price: 'Rp 1,42 Jt/bln', dp: 'DP Nett Rp 2,0 Jt', img: LIGHT_MEDIA.nmaxLight },
          ].map((m) => (
            <div key={m.name} className="rounded-xl border border-[#CBD5E1] p-3 bg-[#FAFBFC]">
              <img src={m.img} alt={m.name} className="w-full h-[96px] object-contain bg-white rounded-lg p-1" />
              <div className="text-[15px] font-bold text-[#0B0F17] mt-2">{m.name}</div>
              <div className="font-mono text-sm font-bold text-[#0044FF]">{m.price}</div>
              <div className="text-xs text-[#475569]">{m.dp}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-6 rounded-2xl bg-[#070A12] text-white p-6 space-y-4 cinema-frame">
        <div className="flex items-center justify-between border-b border-white/15 pb-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-amber-300">
            <Bell className="h-4 w-4" />
            NOTIFIKASI CRM DEALER
          </span>
          <span className="rounded-md bg-[#0044FF] px-2.5 py-1 font-mono text-[11px] font-bold">
            HOT LEAD
          </span>
        </div>

        <div className="space-y-3 text-[15.5px]">
          <div className="flex justify-between"><span className="text-slate-300">Minat Unit</span><span className="font-bold">Grand Filano (Trade-In)</span></div>
          <div className="flex justify-between"><span className="text-slate-300">Motor Lama</span><span className="font-mono">Mio M3 2021 · 11,5 Jt</span></div>
          <div className="flex justify-between"><span className="text-slate-300">Dealer Terdekat</span><span className="text-[#93C5FD] font-semibold">Yamaha Flagship (1,4 km)</span></div>
          <div className="flex justify-between"><span className="text-slate-300">SLA Salesman</span><span className="text-emerald-300 font-semibold">&lt; 5 Menit</span></div>
        </div>

        <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/35 px-4 py-3 text-[14px] text-emerald-200 font-medium">
          ✓ Simulasi transparan langsung tersimpan di WhatsApp konsumen &amp; CRM dealer.
        </div>
      </div>
    </div>
  )
}

export function Slide2BigConcept({ step, onSelectStep }) {
  const options = APPROACHING_OPTIONS.options
  const active = options[step] ?? options[0]

  return (
    <section className="relative h-full w-full overflow-hidden bg-[#F7F8FA] text-[#0B0F17] px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] flex flex-col gap-4 h-full max-h-[596px] justify-center">
        {/* TOP COMPACT HEADER + CLEAN 4-OPTION SEGMENTED SWITCHER */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#0044FF] mb-1">
              {APPROACHING_OPTIONS.eyebrow}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.06] text-[#0B0F17]">
              {APPROACHING_OPTIONS.title}{' '}
              <span className="font-editorial font-normal text-[#0044FF] text-[1.12em]">
                {APPROACHING_OPTIONS.accent}
              </span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {options.map((opt, idx) => {
              const selected = idx === step
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectStep?.(idx)}
                  className={`relative rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all cursor-pointer border ${
                    selected
                      ? 'bg-[#0B0F17] border-[#0B0F17] text-white'
                      : 'bg-white border-[#CBD5E1] text-[#1E293B] hover:border-[#0B0F17]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="opt-active-pill"
                      transition={SPRING_TACTILE}
                      className="sr-only"
                    />
                  )}
                  <span className={`font-mono mr-1.5 ${selected ? 'text-[#93C5FD]' : 'text-[#0044FF]'}`}>
                    {opt.code}
                  </span>
                  {opt.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* FULL-WIDTH CLEAR HOOK QUOTE STRIP */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-y border-[#D8DEE9] py-2.5">
          <p className="text-[15.5px] font-medium italic text-[#0B0F17]">
            {active.hook}
          </p>
          <span className="font-mono text-xs font-semibold text-[#0044FF] shrink-0">
            {active.metric}
          </span>
        </div>

        {/* MASSIVE PROTOTYPE STAGE */}
        <div className="flex-1 min-h-0 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 32, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -24, scale: 0.985 }}
              transition={{ duration: 0.4, ease: EXPO_EASE }}
              className="w-full"
            >
              {step === 0 && <StageStampRally />}
              {step === 1 && <StageRiderPortrait />}
              {step === 2 && <StageReactionChallenge />}
              {step === 3 && <StagePocketAdvisor />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
