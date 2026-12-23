import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, MessageCircle, Nfc } from 'lucide-react'
import { LIGHT_MEDIA } from '../assets/media'
import { LightSlideFrame } from '../components/LightSlideFrame'
import { NFC_PROTOTYPE_DATA } from '../data/proposalData'
import { KINETIC_EASE, SPRING_GENTLE, SPRING_SNAPPY, lensPhotoReveal } from '../utils/motion'

export function Slide4NfcPrototype() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const durations = [1700, 1750, 2150, 4100]
    const timer = window.setTimeout(() => {
      setPhase((prev) => (prev + 1) % 4)
    }, durations[phase])
    return () => window.clearTimeout(timer)
  }, [phase])

  const cardClose = phase === 0 || phase === 1
  const nfcConnected = phase === 1
  const screenUnlocked = phase >= 2
  const showWaBanner = phase === 3

  const activeNoteIdx = phase === 0 ? 0 : phase === 1 ? 1 : 2

  return (
    <LightSlideFrame
      indexLabel={NFC_PROTOTYPE_DATA.indexLabel}
      title={NFC_PROTOTYPE_DATA.title}
      serifAccent={NFC_PROTOTYPE_DATA.serifAccent}
      titleAfter={NFC_PROTOTYPE_DATA.titleAfter}
      subtitle={NFC_PROTOTYPE_DATA.subtitle}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
        {/* LEFT 5 COLS: REAL-WORLD AMBASSADOR TAP PHOTO + MORPHING 3-STEP LEGEND */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          <div className="relative overflow-hidden rounded-2xl border border-[#DCE0E8] bg-white shadow-sm aspect-[4/3]">
            <motion.img
              variants={lensPhotoReveal}
              initial="hidden"
              animate="show"
              src={LIGHT_MEDIA.ambassadorNfc}
              alt="Mobile Ambassador Yamaha melakukan Tap NFC ke smartphone pengunjung di mall"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111317]/85 via-[#111317]/30 to-transparent px-3.5 py-2.5 text-white">
              <div className="font-mono text-[8.5px] font-semibold tracking-[0.16em] uppercase text-[#93C5FD]">
                SITUASI LAPANGAN · KORIDOR MALL
              </div>
              <p className="text-[11px] leading-snug text-slate-100 mt-0.5">
                Cukup tempelkan kartu NFC ke HP pengunjung — tanpa download aplikasi &amp; tanpa ketik formulir.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {NFC_PROTOTYPE_DATA.timelineNotes.map((note, idx) => {
              const active = activeNoteIdx === idx
              return (
                <motion.div
                  key={note.id}
                  animate={{
                    opacity: active ? 1 : 0.56,
                    x: active ? 3 : 0,
                  }}
                  transition={SPRING_SNAPPY}
                  className={`relative rounded-xl px-3.5 py-2 flex items-center gap-2.5 transition-colors duration-300 ${
                    active ? 'studio-card-active' : 'studio-card'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nfc-step-bar"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-1.5 left-0 w-[3px] rounded-r bg-[#0038C8]"
                    />
                  )}
                  <span
                    className={`h-1.5 w-1.5 rounded-full shrink-0 transition-colors ${
                      active ? 'bg-[#0038C8]' : 'bg-[#D0D5DD]'
                    }`}
                  />
                  <span
                    className={`font-mono text-[10px] tracking-wide ${
                      active ? 'font-semibold text-[#111317]' : 'text-[#667085]'
                    }`}
                  >
                    {note.label}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* RIGHT 7 COLS: CLOSE-UP LIVE NFC CARD + SMARTPHONE INTERFACE SIMULATION */}
        <div
          style={{ perspective: 1100 }}
          className="lg:col-span-7 relative studio-stage rounded-2xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-center gap-5 lg:gap-8 overflow-hidden"
        >
          <div className="absolute left-5 top-3.5 font-mono text-[8.5px] font-semibold tracking-[0.18em] uppercase text-[#667085]">
            CLOSE-UP INTERAKSI PERANGKAT (AUTO-PLAY)
          </div>

          {/* LEFT IN STAGE: MATTE WHITE & COBALT NFC LANYARD CARD */}
          <motion.div
            animate={{
              x: cardClose ? 34 : 0,
              y: cardClose ? -12 : 4,
              rotateZ: cardClose ? 5 : -1.5,
              rotateY: cardClose ? 12 : -5,
              scale: cardClose ? 1.02 : 1,
            }}
            transition={SPRING_GENTLE}
            className="relative z-20 flex flex-col items-center shrink-0 mt-4 sm:mt-0"
          >
            <div className="flex flex-col items-center">
              <div className="flex gap-5">
                <span className="h-5 w-1.5 -rotate-12 bg-[#0038C8]" />
                <span className="h-5 w-1.5 rotate-12 bg-[#0038C8]" />
              </div>
              <div className="-mt-0.5 h-3 w-4 rounded-xs border border-[#CBD2DF] bg-[#E5E8EF]" />
            </div>

            <div className="relative -mt-0.5 w-[166px] xl:w-[184px] h-[220px] xl:h-[246px] rounded-xl border border-[#DCE0E8] bg-white p-3.5 shadow-[0_20px_44px_-18px_rgba(17,19,23,0.18)] flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-[#0038C8]" />
              <div className="mx-auto mt-1 h-1.5 w-7 rounded-full bg-[#E5E7EB]" />

              <div className="flex flex-col items-center text-center">
                <motion.div
                  animate={nfcConnected ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F5F8] border border-[#E5E7EB] text-[#0038C8] mb-2"
                >
                  <Nfc className="h-5 w-5" />
                </motion.div>
                <div className="text-base font-semibold tracking-tight text-[#111317]">
                  {NFC_PROTOTYPE_DATA.cardTitle}
                </div>
                <div className="mt-0.5 font-mono text-[7px] tracking-[0.14em] uppercase text-[#667085]">
                  {NFC_PROTOTYPE_DATA.cardRole}
                </div>
              </div>

              <div className="border-t border-[#ECEEF2] pt-2 text-center">
                <div className="font-mono text-[7.5px] font-semibold tracking-[0.16em] uppercase text-[#0038C8]">
                  TAP TO MEET SEKAR
                </div>
                <div className="text-[8px] text-[#8A94A6] mt-0.5">NTAG215 · iOS &amp; Android</div>
              </div>
            </div>
          </motion.div>

          {/* CENTER: DUAL CONCENTRIC NFC PULSE */}
          <div className="relative z-10 flex flex-col items-center justify-center w-20 shrink-0">
            <AnimatePresence mode="wait">
              {nfcConnected ? (
                <motion.div
                  key="connected"
                  initial={{ opacity: 0, scale: 0.78 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={SPRING_SNAPPY}
                  className="relative flex flex-col items-center"
                >
                  <div className="relative flex h-12 w-12 items-center justify-center">
                    <motion.span
                      animate={{ scale: [0.85, 2.0], opacity: [0.65, 0] }}
                      transition={{ duration: 1.25, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full border-2 border-[#0038C8]"
                    />
                    <motion.span
                      animate={{ scale: [0.85, 2.0], opacity: [0.55, 0] }}
                      transition={{ duration: 1.25, delay: 0.45, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full border border-[#0038C8]"
                    />
                    <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#0038C8] text-white shadow-[0_6px_16px_rgba(0,56,200,0.35)]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <span className="mt-1.5 whitespace-nowrap rounded-full border border-[#DCE0E8] bg-white px-2 py-0.5 font-mono text-[7.5px] font-semibold text-[#0038C8]">
                    NFC OK
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-1 text-[#8A94A6]"
                >
                  <motion.div
                    animate={{ scaleX: [0.7, 1.15, 0.7] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-[1.5px] w-10 bg-[#CBD5E1]"
                  />
                  <span className="font-mono text-[7.5px] tracking-widest uppercase">
                    {phase === 0 ? 'TAP' : 'SYNC'}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT IN STAGE: LIVE CONSUMER SMARTPHONE */}
          <motion.div
            animate={nfcConnected ? { x: [0, -3, 3, -1.5, 1.5, 0] } : { x: 0 }}
            transition={{ duration: 0.42 }}
            className="relative z-10 shrink-0 mt-3 sm:mt-0"
          >
            <div className="relative h-[320px] xl:h-[372px] w-[196px] xl:w-[224px] rounded-[28px] border border-[#CFD4DF] bg-[#E5E8EF] p-[5px] shadow-[0_24px_52px_-20px_rgba(17,19,23,0.24)]">
              <div className="pointer-events-none absolute left-1/2 top-2.5 z-30 h-2.5 w-13 -translate-x-1/2 rounded-full bg-[#111317]" />

              <div className="relative h-full w-full overflow-hidden rounded-[23px] bg-[#FBFBFD] flex flex-col">
                <div className="flex items-center justify-between px-4 pt-2 pb-1 font-mono text-[7.5px] text-[#8A94A6]">
                  <span>09:41</span>
                  <span>5G</span>
                </div>

                {/* WHATSAPP SLIDE-DOWN BANNER */}
                <AnimatePresence>
                  {showWaBanner && (
                    <motion.div
                      key="wa-banner"
                      initial={{ opacity: 0, y: -64, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -64, scale: 0.96 }}
                      transition={SPRING_SNAPPY}
                      className="absolute inset-x-2 top-6.5 z-40 rounded-xl border border-[#DCE0E8] bg-white p-2 shadow-[0_12px_26px_rgba(17,19,23,0.16)]"
                    >
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-white">
                          <MessageCircle className="h-3 w-3" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[8px] font-bold text-[#111317] truncate">
                              {NFC_PROTOTYPE_DATA.waNotificationTitle}
                            </span>
                            <span className="font-mono text-[7px] text-[#8A94A6] shrink-0">
                              baru
                            </span>
                          </div>
                          <p className="mt-0.5 text-[8px] leading-snug text-[#525866]">
                            {NFC_PROTOTYPE_DATA.waNotificationBody}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex-1 px-3 pb-3 flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    {!screenUnlocked ? (
                      <motion.div
                        key="standby"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: KINETIC_EASE }}
                        className="flex flex-col items-center text-center"
                      >
                        <div className="text-2xl font-light tracking-tight text-[#111317]">
                          09:41
                        </div>
                        <div className="mt-1 font-mono text-[7.5px] tracking-widest uppercase text-[#8A94A6]">
                          KAMIS, 17 DESEMBER
                        </div>
                        <div className="mt-6 rounded-full border border-[#E2E5EC] bg-white px-2.5 py-1 font-mono text-[8px] text-[#525866]">
                          {nfcConnected ? 'Membuka SEKAR...' : 'Siap Tap NFC'}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="unlocked"
                        initial={{ opacity: 0, y: 16, scale: 0.96 }}
                        animate={{ opacity: 1, y: showWaBanner ? 26 : 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={SPRING_GENTLE}
                        className="flex flex-col items-center text-center"
                      >
                        <div className="h-11 w-11 rounded-full overflow-hidden border border-[#E2E5EC] mb-1.5">
                          <img
                            src={NFC_PROTOTYPE_DATA.sekarAvatar}
                            alt="SEKAR AI Yamaha"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>

                        <span className="font-mono text-[7.5px] font-semibold tracking-widest uppercase text-[#0038C8]">
                          SEKAR AI TERHUBUNG
                        </span>

                        <p className="mt-1.5 rounded-lg border border-[#E5E7EB] bg-white p-2 text-[9px] leading-snug text-[#111317]">
                          “{NFC_PROTOTYPE_DATA.sekarGreeting}”
                        </p>

                        <div className="mt-2 w-full rounded-md bg-[#111317] px-2 py-1 font-mono text-[7.5px] font-medium text-white">
                          E-VOUCHER WA AKTIF ✓
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </LightSlideFrame>
  )
}
