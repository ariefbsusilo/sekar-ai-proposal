import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Cloud,
  LayoutDashboard,
  MessageCircle,
  Monitor,
  Nfc,
  QrCode,
} from 'lucide-react'
import { LightSlideFrame } from '../components/LightSlideFrame'
import { DATA_FLOW_DATA } from '../data/proposalData'
import { KINETIC_EASE, SPRING_GENTLE, SPRING_SNAPPY, fadeRiseItem, staggerContainer } from '../utils/motion'

export function Slide5DataFlow() {
  const leads = DATA_FLOW_DATA.liveFeedItems
  const [leadIdx, setLeadIdx] = useState(0)
  const [syncedCount, setSyncedCount] = useState(142)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLeadIdx((prev) => (prev + 1) % leads.length)
      setSyncedCount((prev) => prev + 1)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [leads.length])

  const activeLead = leads[leadIdx]
  const nextLead = leads[(leadIdx + 1) % leads.length]

  return (
    <LightSlideFrame
      indexLabel={DATA_FLOW_DATA.indexLabel}
      title={DATA_FLOW_DATA.title}
      serifAccent={DATA_FLOW_DATA.serifAccent}
      titleAfter={DATA_FLOW_DATA.titleAfter}
      subtitle={DATA_FLOW_DATA.subtitle}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT 7 COLS: 3-CHANNEL ARCHITECTURAL DATA PIPELINE */}
        <div className="lg:col-span-7 studio-stage rounded-2xl p-5 flex flex-col justify-center relative overflow-hidden min-h-[375px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 600 300"
            className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            {/* 3 Input Channels -> Center SEKAR Cloud */}
            <path
              id="flow-in-1"
              d="M 182 64 C 232 64, 236 150, 274 150"
              fill="none"
              stroke="#D0D5DD"
              strokeWidth="1.5"
            />
            <path
              id="flow-in-2"
              d="M 182 150 L 274 150"
              fill="none"
              stroke="#D0D5DD"
              strokeWidth="1.5"
            />
            <path
              id="flow-in-3"
              d="M 182 236 C 232 236, 236 150, 274 150"
              fill="none"
              stroke="#D0D5DD"
              strokeWidth="1.5"
            />

            {/* Center SEKAR Cloud -> 2 Outputs */}
            <path
              id="flow-out-1"
              d="M 326 150 C 364 150, 368 92, 420 92"
              fill="none"
              stroke="#D0D5DD"
              strokeWidth="1.5"
            />
            <path
              id="flow-out-2"
              d="M 326 150 C 364 150, 368 208, 420 208"
              fill="none"
              stroke="#D0D5DD"
              strokeWidth="1.5"
            />

            {/* Dynamic Flowing Cobalt & Emerald Data Pulses */}
            <circle r="4" fill="#0038C8">
              <animateMotion dur="2.2s" repeatCount="indefinite">
                <mpath href="#flow-in-1" />
              </animateMotion>
            </circle>
            <circle r="4" fill="#0038C8">
              <animateMotion dur="2.2s" begin="0.72s" repeatCount="indefinite">
                <mpath href="#flow-in-2" />
              </animateMotion>
            </circle>
            <circle r="4" fill="#0038C8">
              <animateMotion dur="2.2s" begin="1.44s" repeatCount="indefinite">
                <mpath href="#flow-in-3" />
              </animateMotion>
            </circle>
            <circle r="4" fill="#059669">
              <animateMotion dur="2.2s" begin="0.45s" repeatCount="indefinite">
                <mpath href="#flow-out-1" />
              </animateMotion>
            </circle>
            <circle r="4" fill="#111317">
              <animateMotion dur="2.2s" begin="1.25s" repeatCount="indefinite">
                <mpath href="#flow-out-2" />
              </animateMotion>
            </circle>
          </svg>

          <motion.div
            variants={staggerContainer(0.07, 0.06)}
            initial="hidden"
            animate="show"
            className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-center"
          >
            {/* 3 PHYSICAL INPUT CHANNELS */}
            <div className="space-y-3.5">
              {[
                { icon: Nfc, title: 'NFC Ambassador', sub: 'ROAMING EVENT', accent: 'text-[#0038C8]' },
                { icon: QrCode, title: 'QR Tag & Hangtag', sub: 'TOKO & DEALER', accent: 'text-[#0038C8]' },
                { icon: Monitor, title: 'Kiosk 55"', sub: 'BOOTH DISPLAY', accent: 'text-[#111317]' },
              ].map((node) => {
                const Icon = node.icon
                return (
                  <motion.div
                    key={node.title}
                    variants={fadeRiseItem}
                    className="rounded-xl border border-[#E2E5EC] bg-white p-2.5 shadow-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4F5F8] ${node.accent}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-[#111317] leading-tight">
                          {node.title}
                        </div>
                        <div className="font-mono text-[7.5px] text-[#8A94A6] mt-0.5">
                          {node.sub}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* CENTER HUB WITH SUBTLE PULSE ON EVERY SYNC */}
            <motion.div
              variants={fadeRiseItem}
              className="flex flex-col items-center justify-center py-2"
            >
              <div className="relative">
                <motion.div
                  key={`hub-pulse-${syncedCount}`}
                  initial={{ scale: 0.92, opacity: 0.5 }}
                  animate={{ scale: 1.12, opacity: 0 }}
                  transition={{ duration: 0.9, ease: KINETIC_EASE }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1.5 rounded-[20px] border border-[#0038C8]"
                />
                <div className="relative rounded-2xl studio-dark-panel p-4 text-center w-[166px]">
                  <motion.div
                    key={`icon-pop-${syncedCount}`}
                    initial={{ scale: 0.92 }}
                    animate={{ scale: 1 }}
                    transition={SPRING_SNAPPY}
                    className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#0038C8] text-white mb-2 shadow-[0_8px_18px_rgba(0,56,200,0.4)]"
                  >
                    <Cloud className="h-5 w-5" />
                  </motion.div>
                  <div className="text-sm font-semibold text-white">SEKAR AI</div>
                  <div className="font-mono text-[8px] tracking-[0.16em] uppercase text-[#93C5FD] mt-0.5">
                    Cloud Engine
                  </div>
                  <div className="mt-2 border-t border-white/10 pt-1.5 font-mono text-[7.5px] text-slate-400">
                    VPS 24/7 · &lt; 1.8 DTK
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 2 REAL-TIME OUTPUTS */}
            <div className="space-y-6">
              <motion.div
                variants={fadeRiseItem}
                className="rounded-xl border border-[#E2E5EC] bg-white p-3 shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-semibold text-[#111317] leading-tight">
                      WA Konsumen
                    </div>
                    <div className="font-mono text-[8px] text-emerald-700 mt-0.5">
                      E-VOUCHER
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={fadeRiseItem}
                className="rounded-xl border border-[#E2E5EC] bg-white p-3 shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4F5F8] text-[#0038C8]">
                    <LayoutDashboard className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-semibold text-[#111317] leading-tight">
                      CRM Dealer
                    </div>
                    <div className="font-mono text-[8px] text-[#0038C8] mt-0.5">
                      HOT LEADS
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT 5 COLS: STRUCTURED DEALER CRM TICKET PREVIEW */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: KINETIC_EASE }}
          className="lg:col-span-5 studio-card rounded-2xl p-5 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ECEEF2] mb-3.5">
              <div>
                <div className="font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#111317]">
                  LIVE DATA MASUK KE CRM DEALER
                </div>
                <div className="font-mono text-[8.5px] text-[#667085] mt-0.5 flex items-center gap-1">
                  <span>TERCATAT HARI INI:</span>
                  <span className="relative inline-flex h-3.5 w-6 items-center justify-center overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.strong
                        key={syncedCount}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.24, ease: KINETIC_EASE }}
                        className="text-[#0038C8] tabular-nums"
                      >
                        {syncedCount}
                      </motion.strong>
                    </AnimatePresence>
                  </span>
                  <span>PROSPEK</span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F5F8] border border-[#E2E5EC] px-2.5 py-0.5 font-mono text-[8.5px] font-medium text-[#111317]">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <motion.span
                    animate={{ scale: [1, 2.2], opacity: [0.65, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full bg-emerald-500"
                  />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-600" />
                </span>
                REAL-TIME
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeLead.id}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={SPRING_GENTLE}
                className="rounded-xl bg-[#111317] text-white p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div>
                    <div className="text-sm font-semibold">{activeLead.visitor}</div>
                    <div className="font-mono text-[9.5px] text-slate-400">
                      WA Terverifikasi · {activeLead.phone}
                    </div>
                  </div>
                  <span className="rounded bg-[#0038C8] px-2 py-0.5 font-mono text-[8.5px] font-semibold">
                    BARU MASUK
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-[11px]">
                  <div>
                    <div className="font-mono text-[8px] uppercase text-slate-400">MODEL MINAT</div>
                    <div className="font-semibold text-white mt-0.5">{activeLead.model}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] uppercase text-slate-400">KANAL AKTIVASI</div>
                    <div className="text-slate-200 mt-0.5">{activeLead.channel}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] uppercase text-slate-400">DEALER TUJUAN</div>
                    <div className="text-[#93C5FD] mt-0.5">{activeLead.dealer}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[8px] uppercase text-slate-400">BENEFIT WA</div>
                    <div className="text-emerald-400 mt-0.5">{activeLead.voucher}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-3 rounded-xl border border-[#E5E7EB] bg-[#F8F9FB] px-3.5 py-2.5 flex items-center justify-between">
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-[#111317] truncate">
                  Sebelumnya: {nextLead.visitor} · {nextLead.model}
                </div>
                <div className="font-mono text-[9px] text-[#667085] truncate">
                  {nextLead.location} · {nextLead.status}
                </div>
              </div>
              <span className="font-mono text-[8.5px] text-emerald-700 font-semibold shrink-0 ml-2">
                SYNCED ✓
              </span>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#ECEEF2] font-mono text-[9px] text-[#8A94A6]">
            Setiap QR Toko, Hangtag &amp; NFC Ambassador otomatis teridentifikasi sumbernya.
          </div>
        </motion.div>
      </div>
    </LightSlideFrame>
  )
}
