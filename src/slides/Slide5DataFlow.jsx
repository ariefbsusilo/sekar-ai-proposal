import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Cloud,
  LayoutDashboard,
  MessageCircle,
  Monitor,
  Nfc,
  QrCode,
  Video,
} from 'lucide-react'
import { DATA_FLOW_DATA } from '../data/proposalData'
import { EXPO_EASE, SPRING_CINEMA } from '../utils/motion'

export function Slide5DataFlow() {
  const leads = DATA_FLOW_DATA.liveFeedItems
  const [leadIdx, setLeadIdx] = useState(0)
  const [syncedCount, setSyncedCount] = useState(418)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLeadIdx((prev) => (prev + 1) % leads.length)
      setSyncedCount((prev) => prev + 1)
    }, 3400)
    return () => window.clearInterval(timer)
  }, [leads.length])

  const activeLead = leads[leadIdx]

  return (
    <section className="relative h-full w-full overflow-hidden bg-[#F7F8FA] text-[#0B0F17] px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] flex flex-col gap-5 h-full max-h-[590px] justify-center">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-2">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#0044FF] mb-1.5">
              {DATA_FLOW_DATA.eyebrow}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#0B0F17]">
              {DATA_FLOW_DATA.title}{' '}
              <span className="font-editorial font-normal text-[#0044FF] text-[1.12em]">
                {DATA_FLOW_DATA.accent}
              </span>
            </h1>
          </div>
          <p className="text-[15px] text-[#334155] max-w-md lg:text-right leading-relaxed">
            {DATA_FLOW_DATA.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT 7 COLS: CLEAN 4-TO-2 ARCHITECTURE (WITH CCTV & ML VISION) */}
          <div className="lg:col-span-7 relative rounded-3xl bg-white border border-[#DCE2EC] p-6 flex items-center justify-center overflow-hidden min-h-[380px] gallery-frame">
            <svg
              aria-hidden="true"
              viewBox="0 0 640 340"
              className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
            >
              <path id="v2-in-1" d="M 192 52 C 250 52, 250 170, 294 170" fill="none" stroke="#CBD5E1" strokeWidth="2" />
              <path id="v2-in-2" d="M 192 130 C 244 130, 244 170, 294 170" fill="none" stroke="#CBD5E1" strokeWidth="2" />
              <path id="v2-in-3" d="M 192 210 C 244 210, 244 170, 294 170" fill="none" stroke="#CBD5E1" strokeWidth="2" />
              <path id="v2-in-4" d="M 192 288 C 250 288, 250 170, 294 170" fill="none" stroke="#99F6E4" strokeWidth="2.5" />
              <path id="v2-out-1" d="M 346 170 C 394 170, 394 102, 450 102" fill="none" stroke="#CBD5E1" strokeWidth="2" />
              <path id="v2-out-2" d="M 346 170 C 394 170, 394 238, 450 238" fill="none" stroke="#CBD5E1" strokeWidth="2" />

              <circle r="5" fill="#0044FF"><animateMotion dur="2.1s" repeatCount="indefinite"><mpath href="#v2-in-1" /></animateMotion></circle>
              <circle r="5" fill="#0044FF"><animateMotion dur="2.1s" begin="0.5s" repeatCount="indefinite"><mpath href="#v2-in-2" /></animateMotion></circle>
              <circle r="5" fill="#0044FF"><animateMotion dur="2.1s" begin="1.0s" repeatCount="indefinite"><mpath href="#v2-in-3" /></animateMotion></circle>
              <circle r="5.5" fill="#059669"><animateMotion dur="2.1s" begin="1.5s" repeatCount="indefinite"><mpath href="#v2-in-4" /></animateMotion></circle>
              <circle r="5" fill="#059669"><animateMotion dur="2.1s" begin="0.4s" repeatCount="indefinite"><mpath href="#v2-out-1" /></animateMotion></circle>
              <circle r="5" fill="#0B0F17"><animateMotion dur="2.1s" begin="1.1s" repeatCount="indefinite"><mpath href="#v2-out-2" /></animateMotion></circle>
            </svg>

            <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              <div className="space-y-3">
                {[
                  { icon: Nfc, title: 'NFC Ambassador', highlight: false },
                  { icon: QrCode, title: 'QR Tag & Hangtag', highlight: false },
                  { icon: Monitor, title: 'Kiosk SEKAR 55"', highlight: false },
                  { icon: Video, title: 'CCTV & ML Vision', highlight: true },
                ].map((n) => {
                  const Icon = n.icon
                  return (
                    <div
                      key={n.title}
                      className={`rounded-2xl border px-3.5 py-3 flex items-center gap-2.5 ${
                        n.highlight
                          ? 'bg-emerald-50 border-emerald-300'
                          : 'bg-[#F7F8FA] border-[#CBD5E1]'
                      }`}
                    >
                      <Icon
                        className={`h-4.5 w-4.5 shrink-0 ${
                          n.highlight ? 'text-emerald-700' : 'text-[#0044FF]'
                        }`}
                      />
                      <span className="text-[13.5px] font-bold text-[#0B0F17] leading-tight">
                        {n.title}
                      </span>
                    </div>
                  )
                })}
              </div>

              <div className="flex justify-center">
                <div className="relative">
                  <motion.div
                    key={syncedCount}
                    initial={{ scale: 0.9, opacity: 0.6 }}
                    animate={{ scale: 1.25, opacity: 0 }}
                    transition={{ duration: 0.9, ease: EXPO_EASE }}
                    className="pointer-events-none absolute -inset-2 rounded-3xl border-2 border-[#0044FF]"
                  />
                  <div className="relative w-[166px] rounded-2xl bg-[#0B0F17] p-5 text-center text-white shadow-xl">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#0044FF] mb-2.5">
                      <Cloud className="h-5.5 w-5.5" />
                    </div>
                    <div className="text-base font-bold">SEKAR Cloud</div>
                    <div className="font-mono text-[11px] text-[#93C5FD] mt-1">DB Event &amp; ML</div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-4 flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-emerald-700 shrink-0" />
                  <div>
                    <div className="text-[14.5px] font-bold text-[#0B0F17]">WA Konsumen</div>
                    <div className="font-mono text-[11px] text-emerald-700">E-Voucher Instan</div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#EFF4FF] border border-[#BFDBFE] px-4 py-4 flex items-center gap-3">
                  <LayoutDashboard className="h-5 w-5 text-[#0044FF] shrink-0" />
                  <div>
                    <div className="text-[14.5px] font-bold text-[#0B0F17]">CRM &amp; Analytics</div>
                    <div className="font-mono text-[11px] text-[#0044FF]">Leads + Counting</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLS: LIVE EVENT ML MONITORING + CRM DISPATCH */}
          <div className="lg:col-span-5 rounded-3xl bg-[#070A12] text-white p-6 flex flex-col justify-between cinema-frame">
            <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#60A5FA]">
                  DATABASE EVENT HARI INI
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-4xl font-bold font-mono tabular-nums text-white">
                    {syncedCount}
                  </span>
                  <span className="text-sm text-slate-300">leads tersinkron</span>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                ML LIVE
              </span>
            </div>

            {/* Compact CCTV ML Metrics Strip */}
            <div className="grid grid-cols-3 gap-2 py-3 border-b border-white/12">
              {DATA_FLOW_DATA.analyticsSummary.map((stat) => (
                <div key={stat.label} className="rounded-xl bg-white/[0.06] border border-white/10 px-2.5 py-2 text-center">
                  <div className="font-mono text-base font-bold text-white tabular-nums">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-wider text-slate-300 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="my-auto py-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLead.id}
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.97 }}
                  transition={SPRING_CINEMA}
                  className="rounded-2xl bg-white/8 border border-white/15 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-lg font-bold text-white">{activeLead.visitor}</div>
                      <div className="font-mono text-xs text-slate-300 mt-0.5">{activeLead.phone}</div>
                    </div>
                    <span className="rounded-lg bg-[#0044FF] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white shrink-0">
                      TERLACAK
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[13.5px] pt-2 border-t border-white/12">
                    <div>
                      <div className="font-mono text-[10.5px] text-slate-400 uppercase">Unit Minat</div>
                      <div className="font-semibold text-white mt-0.5">{activeLead.model}</div>
                    </div>
                    <div>
                      <div className="font-mono text-[10.5px] text-slate-400 uppercase">Kanal</div>
                      <div className="font-semibold text-[#93C5FD] mt-0.5">{activeLead.channel}</div>
                    </div>
                    <div>
                      <div className="font-mono text-[10.5px] text-slate-400 uppercase">Dealer</div>
                      <div className="text-slate-100 mt-0.5">{activeLead.dealer}</div>
                    </div>
                    <div>
                      <div className="font-mono text-[10.5px] text-slate-400 uppercase">Benefit WA</div>
                      <div className="font-semibold text-emerald-300 mt-0.5">{activeLead.voucher}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="font-mono text-[11px] text-slate-300 border-t border-white/15 pt-2.5">
              Footfall CCTV ML, interaksi Kiosk SEKAR &amp; QR tergabung otomatis.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
