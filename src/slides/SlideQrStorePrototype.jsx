import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, MessageCircle, Store, Tag, Wrench } from 'lucide-react'
import { LIGHT_MEDIA } from '../assets/media'
import { LightSlideFrame } from '../components/LightSlideFrame'
import { QR_STORE_PROTOTYPE_DATA } from '../data/proposalData'
import { KINETIC_EASE, SPRING_GENTLE, SPRING_SNAPPY, lensPhotoReveal } from '../utils/motion'

const SCENARIO_ICONS = [Store, Tag, Wrench]

const QR_MATRIX = [
  [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
  [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0],
  [0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1],
  [1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0],
  [1, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1],
  [1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0],
  [1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1],
]

function CrispQrGraphic() {
  return (
    <div className="relative h-20 w-20 mx-auto rounded-lg border border-[#E5E7EB] bg-white p-1.5 overflow-hidden">
      {/* Subtle Camera Viewfinder Corner Brackets */}
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1 top-1 h-2.5 w-2.5 border-l-2 border-t-2 border-[#0038C8]"
      />
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-1 top-1 h-2.5 w-2.5 border-r-2 border-t-2 border-[#0038C8]"
      />
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1 bottom-1 h-2.5 w-2.5 border-l-2 border-b-2 border-[#0038C8]"
      />
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-1 bottom-1 h-2.5 w-2.5 border-r-2 border-b-2 border-[#0038C8]"
      />

      <svg viewBox="0 0 13 13" className="h-full w-full" aria-label="QR Code SEKAR Yamaha">
        {QR_MATRIX.map((row, r) =>
          row.map((val, c) =>
            val ? (
              <rect
                key={`${r}-${c}`}
                x={c + 0.08}
                y={r + 0.08}
                width={0.84}
                height={0.84}
                rx={0.14}
                fill="#111317"
              />
            ) : null
          )
        )}
      </svg>

      {/* Smooth Vertical Scan Beam */}
      <motion.div
        aria-hidden="true"
        animate={{ y: ['0%', '390%', '0%'] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-x-1 top-1 h-[2px] bg-[#0038C8] shadow-[0_0_8px_rgba(0,56,200,0.8)]"
      />
    </div>
  )
}

export function SlideQrStorePrototype() {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % QR_STORE_PROTOTYPE_DATA.scenarios.length)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [])

  const active = QR_STORE_PROTOTYPE_DATA.scenarios[activeIdx]
  const ActiveIcon = SCENARIO_ICONS[activeIdx]

  return (
    <LightSlideFrame
      indexLabel={QR_STORE_PROTOTYPE_DATA.indexLabel}
      title={QR_STORE_PROTOTYPE_DATA.title}
      serifAccent={QR_STORE_PROTOTYPE_DATA.serifAccent}
      titleAfter={QR_STORE_PROTOTYPE_DATA.titleAfter}
      subtitle={QR_STORE_PROTOTYPE_DATA.subtitle}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
        {/* LEFT 6 COLS: REAL YAMAHA LOUNGE/CAFE QR PHOTO + MORPHING 3-SCENARIO STRIP */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-3">
          <div className="relative overflow-hidden rounded-2xl border border-[#DCE0E8] bg-white shadow-sm aspect-[16/9]">
            <motion.img
              variants={lensPhotoReveal}
              initial="hidden"
              animate="show"
              src={LIGHT_MEDIA.storeQrTag}
              alt="Konsumen memindai Acrylic QR Code Table Standee Yamaha di depan Grand Filano dan NMAX Turbo"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#111317]/65 to-transparent px-3.5 py-2 flex items-center justify-between text-white">
              <span className="font-mono text-[8.5px] font-semibold tracking-[0.16em] uppercase">
                PENEMPATAN NYATA · TOKO &amp; LOUNGE YAMAHA
              </span>
              <span className="rounded bg-white/15 backdrop-blur-sm px-2 py-0.5 font-mono text-[8px]">
                ALWAYS-ON 24/7
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111317]/85 via-[#111317]/30 to-transparent px-3.5 py-2.5 text-white">
              <p className="text-[11px] leading-snug text-slate-100">
                Table standee di meja kasir/kafe mitra + hangtag QR pada spion Grand Filano &amp; NMAX Turbo — scan langsung masuk SEKAR.
              </p>
            </div>
          </div>

          {/* Synced 3-Touchpoint Horizontal Strip with morphing cobalt bar */}
          <div className="grid grid-cols-3 gap-2.5">
            {QR_STORE_PROTOTYPE_DATA.scenarios.map((sc, idx) => {
              const Icon = SCENARIO_ICONS[idx]
              const isActive = idx === activeIdx

              return (
                <motion.div
                  key={sc.id}
                  animate={{
                    opacity: isActive ? 1 : 0.56,
                    y: isActive ? -2 : 0,
                  }}
                  transition={SPRING_SNAPPY}
                  className={`relative rounded-xl p-2.5 transition-colors duration-300 ${
                    isActive ? 'studio-card-active' : 'studio-card'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="qr-tab-bar"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] rounded-t-xl bg-[#0038C8]"
                    />
                  )}
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`font-mono text-[8.5px] font-semibold tracking-wider ${
                        isActive ? 'text-[#0038C8]' : 'text-[#8A94A6]'
                      }`}
                    >
                      {sc.code}
                    </span>
                    <Icon
                      className={`h-3.5 w-3.5 transition-colors ${
                        isActive ? 'text-[#0038C8]' : 'text-[#98A2B3]'
                      }`}
                    />
                  </div>
                  <div className="text-[11.5px] font-semibold text-[#111317] leading-tight">
                    {sc.shortTitle}
                  </div>
                  <p className="mt-1 text-[9.5px] leading-snug text-[#525866] line-clamp-2">
                    {sc.summary}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* RIGHT 6 COLS: LIVE PHYSICAL QR TAG + CONSUMER SMARTPHONE RESPONSE */}
        <div className="lg:col-span-6 studio-stage rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-h-[390px] overflow-hidden">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E2E5EC]">
            <div className="flex items-center gap-2">
              <motion.span
                key={active.id}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={SPRING_SNAPPY}
                className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111317] text-white"
              >
                <ActiveIcon className="h-3.5 w-3.5" />
              </motion.span>
              <div>
                <div className="font-mono text-[8.5px] font-semibold tracking-[0.16em] uppercase text-[#0038C8]">
                  {active.code} · {active.placement}
                </div>
                <div className="text-xs font-semibold text-[#111317] leading-tight">
                  {active.tagForm} → Layar HP Konsumen
                </div>
              </div>
            </div>
            <span className="rounded-md bg-white border border-[#E2E5EC] px-2 py-0.5 font-mono text-[8px] text-[#525866]">
              AUTO-PLAY
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 18, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -16, scale: 0.98 }}
              transition={{ duration: 0.42, ease: KINETIC_EASE }}
              className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center py-3"
            >
              {/* PHYSICAL QR TAG ARTIFACT (5 COLS) */}
              <motion.div
                initial={{ y: 10, rotate: -1.5 }}
                animate={{ y: 0, rotate: 0 }}
                transition={SPRING_GENTLE}
                className="sm:col-span-5 flex flex-col items-center justify-center"
              >
                {active.id === 'unit-hangtag' && (
                  <div className="flex flex-col items-center -mb-1.5 z-10">
                    <div className="h-5 w-5 rounded-full border-2 border-[#0038C8]" />
                    <div className="h-2.5 w-[2px] bg-[#0038C8]" />
                  </div>
                )}

                <div className="relative w-[158px] rounded-xl border border-[#D4D9E3] bg-white p-3 shadow-[0_18px_36px_-16px_rgba(17,19,23,0.18)] text-center overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-[#0038C8]" />

                  {active.id === 'unit-hangtag' && (
                    <div className="mx-auto mb-1.5 h-2.5 w-2.5 rounded-full border border-[#CBD5E1] bg-[#F4F5F8]" />
                  )}

                  <div className="font-mono text-[7.5px] font-semibold tracking-[0.16em] uppercase text-[#0038C8] mt-1">
                    YAMAHA · SEKAR AI
                  </div>

                  <div className="my-2.5">
                    <CrispQrGraphic />
                  </div>

                  <div className="text-[10.5px] font-bold tracking-tight text-[#111317] leading-tight">
                    {active.tagHeadline}
                  </div>
                  <div className="mt-1 font-mono text-[7.5px] text-[#667085] leading-snug">
                    {active.tagSub}
                  </div>
                </div>

                {active.id !== 'unit-hangtag' && (
                  <div className="mt-0.5 h-2.5 w-[166px] rounded-b-lg border border-t-0 border-[#CBD2DF] bg-[#E8ECF3]" />
                )}

                <span className="mt-2 font-mono text-[8px] tracking-wider uppercase text-[#667085]">
                  {active.tagForm}
                </span>
              </motion.div>

              {/* LIVE CONSUMER SMARTPHONE RESULT (7 COLS) */}
              <motion.div
                initial={{ y: 14, scale: 0.96 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ ...SPRING_GENTLE, delay: 0.06 }}
                className="sm:col-span-7 flex justify-center"
              >
                <div className="w-full max-w-[238px] rounded-[24px] border border-[#CFD4DF] bg-[#E5E8EF] p-[4px] shadow-[0_20px_44px_-18px_rgba(17,19,23,0.22)]">
                  <div className="rounded-[20px] bg-white p-3 flex flex-col justify-between gap-2.5">
                    <div className="flex items-center justify-between pb-2 border-b border-[#ECEEF2]">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <img
                          src={LIGHT_MEDIA.sekar}
                          alt="SEKAR AI"
                          className="h-6 w-6 rounded-full object-cover object-top border border-[#DCE0E8] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-[10px] font-semibold text-[#111317] leading-tight truncate">
                            SEKAR AI Yamaha
                          </div>
                          <div className="font-mono text-[7px] text-[#0038C8] truncate">
                            {active.phoneBadge}
                          </div>
                        </div>
                      </div>
                      <motion.span
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        transition={SPRING_SNAPPY}
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white"
                      >
                        <Check className="h-2.5 w-2.5" />
                      </motion.span>
                    </div>

                    <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FB] p-2">
                      <div className="overflow-hidden rounded-lg bg-white aspect-[16/9] border border-[#ECEEF2]">
                        <motion.img
                          initial={{ scale: 1.07 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.6, ease: KINETIC_EASE }}
                          src={active.motorImg}
                          alt={active.motorName}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="mt-1.5">
                        <div className="text-[11px] font-semibold text-[#111317] leading-tight">
                          {active.motorName}
                        </div>
                        <div className="font-mono text-[8.5px] font-semibold text-[#0038C8] mt-0.5">
                          {active.motorMeta}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold text-[#111317] leading-snug">
                        {active.phoneTitle}
                      </div>
                      <p className="mt-0.5 text-[9.5px] leading-snug text-[#525866]">
                        {active.phoneDesc}
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#111317] px-2.5 py-1.5 flex items-center gap-1.5 text-white">
                      <MessageCircle className="h-3 w-3 text-emerald-400 shrink-0" />
                      <span className="font-mono text-[7.5px] text-slate-200 truncate">
                        {active.crmTag}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <div className="pt-2 border-t border-[#E2E5EC] flex items-center justify-between font-mono text-[8.5px] text-[#667085]">
            <span>Unique QR ID per lokasi → performa tiap toko terlacak</span>
            <span className="text-emerald-700 font-semibold">TANPA APLIKASI ✓</span>
          </div>
        </div>
      </div>
    </LightSlideFrame>
  )
}
