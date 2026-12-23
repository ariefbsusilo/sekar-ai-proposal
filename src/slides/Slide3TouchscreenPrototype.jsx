import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Flag, Ticket } from 'lucide-react'
import { LIGHT_MEDIA } from '../assets/media'
import { LightSlideFrame } from '../components/LightSlideFrame'
import { KIOSK_PROTOTYPE_DATA } from '../data/proposalData'
import { KINETIC_EASE, SPRING_GENTLE, SPRING_SNAPPY, lensPhotoReveal } from '../utils/motion'

function MinimalQrArt() {
  const cells = [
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

  return (
    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm">
      <svg viewBox="0 0 13 13" className="h-full w-full" aria-label="QR Code E-Voucher SEKAR">
        {cells.map((row, r) =>
          row.map((val, c) =>
            val ? (
              <rect
                key={`${r}-${c}`}
                x={c + 0.08}
                y={r + 0.08}
                width={0.84}
                height={0.84}
                rx={0.12}
                fill="#111317"
              />
            ) : null
          )
        )}
      </svg>
    </div>
  )
}

function AnimatedTouchCue({ targetClass }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24, y: 20, scale: 0.7 }}
      animate={{
        opacity: [0, 1, 1, 0],
        x: [24, 0, 0, 0],
        y: [20, 0, 0, 0],
        scale: [0.75, 0.9, 1.55, 2.0],
      }}
      transition={{ duration: 0.95, ease: KINETIC_EASE }}
      className={`pointer-events-none absolute z-30 ${targetClass} -translate-x-1/2 -translate-y-1/2`}
    >
      <span className="block h-9 w-9 rounded-full border-2 border-[#0038C8] bg-[#0038C8]/18 shadow-[0_0_16px_rgba(0,56,200,0.3)]" />
    </motion.div>
  )
}

export function Slide3TouchscreenPrototype() {
  const [sceneIdx, setSceneIdx] = useState(0)
  const [touchPulse, setTouchPulse] = useState(false)
  const [cycleCount, setCycleCount] = useState(0)

  useEffect(() => {
    let tTouch
    let tNext

    setTouchPulse(false)

    if (sceneIdx === 0) {
      tTouch = window.setTimeout(() => setTouchPulse(true), 1900)
      tNext = window.setTimeout(() => setSceneIdx(1), 3050)
    } else if (sceneIdx === 1) {
      tTouch = window.setTimeout(() => setTouchPulse(true), 1500)
      tNext = window.setTimeout(() => setSceneIdx(2), 2900)
    } else {
      tNext = window.setTimeout(() => {
        setCycleCount((c) => c + 1)
        setSceneIdx(0)
      }, 4400)
    }

    return () => {
      window.clearTimeout(tTouch)
      window.clearTimeout(tNext)
    }
  }, [sceneIdx, cycleCount])

  const selectedOptionIdx = cycleCount % 2
  const sceneA = KIOSK_PROTOTYPE_DATA.scenes[0]
  const sceneB = KIOSK_PROTOTYPE_DATA.scenes[1]
  const sceneC = KIOSK_PROTOTYPE_DATA.scenes[2]
  const activeModel = sceneC.models[selectedOptionIdx]

  return (
    <LightSlideFrame
      indexLabel={KIOSK_PROTOTYPE_DATA.indexLabel}
      title={KIOSK_PROTOTYPE_DATA.title}
      serifAccent={KIOSK_PROTOTYPE_DATA.serifAccent}
      titleAfter={KIOSK_PROTOTYPE_DATA.titleAfter}
      subtitle={KIOSK_PROTOTYPE_DATA.subtitle}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-center">
        {/* LEFT 7 COLS: REAL MALL BOOTH PHOTO + MORPHING 3-SCENE STRIP */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="relative overflow-hidden rounded-2xl border border-[#DCE0E8] bg-white shadow-sm aspect-[16/9]">
            <motion.img
              variants={lensPhotoReveal}
              initial="hidden"
              animate="show"
              src={LIGHT_MEDIA.boothKiosk}
              alt="Visualisasi nyata penempatan Layar Touchscreen 55 inci di booth mall Yamaha"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#111317]/65 to-transparent px-4 py-2.5 flex items-center justify-between text-white">
              <span className="font-mono text-[9px] font-semibold tracking-[0.18em] uppercase">
                SIMULASI PENEMPATAN DI ATRIUM MALL
              </span>
              <span className="rounded bg-white/15 backdrop-blur-sm px-2 py-0.5 font-mono text-[8.5px]">
                LAYAR VERTIKAL 43&quot;–55&quot;
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111317]/80 via-[#111317]/25 to-transparent px-4 py-2.5 text-white">
              <p className="text-xs leading-snug text-slate-100">
                Berdiri sejajar dengan unit display motor — mengundang pengunjung berhenti dan
                menyentuh layar secara mandiri.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {KIOSK_PROTOTYPE_DATA.scenes.map((sc, idx) => {
              const isActive = idx === sceneIdx
              return (
                <motion.div
                  key={sc.id}
                  animate={{
                    opacity: isActive ? 1 : 0.56,
                    y: isActive ? -2 : 0,
                  }}
                  transition={SPRING_SNAPPY}
                  className={`relative rounded-xl p-3 transition-colors duration-300 ${
                    isActive ? 'studio-card-active' : 'studio-card'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="kiosk-scene-bar"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] rounded-t-xl bg-[#0038C8]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span
                      className={`font-mono text-[9px] font-semibold tracking-wider ${
                        isActive ? 'text-[#0038C8]' : 'text-[#8A94A6]'
                      }`}
                    >
                      {sc.code}
                    </span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#0038C8]" />}
                  </div>
                  <div className="text-xs font-semibold text-[#111317] leading-tight">
                    {sc.label}
                  </div>
                  <p className="mt-1 text-[10px] leading-snug text-[#525866] line-clamp-2">
                    {sc.summary}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* RIGHT 5 COLS: CLOSE-UP LIVE INTERACTIVE 55" TOUCHSCREEN DISPLAY */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_GENTLE}
          className="lg:col-span-5 flex flex-col items-center justify-center"
        >
          <div className="mb-1.5 font-mono text-[9px] font-semibold tracking-[0.18em] uppercase text-[#667085]">
            CLOSE-UP TAMPILAN LAYAR 55&quot; (AUTO-PLAY)
          </div>
          <div className="relative flex flex-col items-center">
            <div className="relative h-[372px] xl:h-[448px] w-[228px] xl:w-[266px] rounded-[16px] bg-[#161920] p-[6px] shadow-[0_26px_60px_-20px_rgba(17,19,23,0.34)]">
              <div className="pointer-events-none absolute left-1/2 top-[2.5px] h-1 w-6 -translate-x-1/2 rounded-full bg-[#343A46]" />

              <div className="relative h-full w-full overflow-hidden rounded-[10px] bg-[#FBFBFD] flex flex-col">
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#E8EAEF] bg-white">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0038C8]" />
                    <span className="text-[9.5px] font-bold tracking-[0.06em] uppercase text-[#111317]">
                      SEKAR KIOSK
                    </span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[8px]">
                    {[1, 2].map((num) => {
                      const unlocked = sceneIdx >= num
                      return (
                        <span
                          key={num}
                          className={`px-1.5 py-0.5 rounded-xs border transition-colors ${
                            unlocked
                              ? 'border-[#0038C8] bg-[#0038C8] text-white'
                              : 'border-[#DCE0E8] text-[#8A94A6]'
                          }`}
                        >
                          0{num}
                        </span>
                      )
                    })}
                  </div>
                </div>

                <div className="relative flex-1 min-h-0 px-3.5 py-2.5 flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    {sceneIdx === 0 && (
                      <motion.div
                        key="scene-a"
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.98 }}
                        transition={{ duration: 0.38, ease: KINETIC_EASE }}
                        className="relative flex flex-col items-center text-center h-full justify-between py-1.5"
                      >
                        <div className="flex flex-col items-center">
                          <div className="h-13 w-13 rounded-full overflow-hidden border border-[#E2E5EC] mb-2">
                            <img
                              src={LIGHT_MEDIA.sekar}
                              alt="SEKAR AI"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <span className="font-mono text-[8px] font-semibold tracking-[0.2em] uppercase text-[#0038C8]">
                            SEKAR INTERACTIVE · 30 DETIK
                          </span>
                          <h3 className="mt-1 text-base font-semibold tracking-tight text-[#111317] leading-snug">
                            {sceneA.headline}
                          </h3>
                          <p className="mt-1 text-[10px] leading-relaxed text-[#525866]">
                            {sceneA.subline}
                          </p>
                        </div>

                        <div className="relative w-full">
                          <motion.div
                            animate={touchPulse ? { scale: [1, 0.95, 1] } : { scale: 1 }}
                            transition={{ duration: 0.35 }}
                            className="w-full rounded-lg bg-[#0038C8] py-2 text-[10.5px] font-semibold text-white text-center shadow-[0_6px_16px_-6px_rgba(0,56,200,0.5)]"
                          >
                            {sceneA.cta}
                          </motion.div>
                          {touchPulse && <AnimatedTouchCue targetClass="left-1/2 top-1/2" />}
                        </div>
                      </motion.div>
                    )}

                    {sceneIdx === 1 && (
                      <motion.div
                        key="scene-b"
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.98 }}
                        transition={{ duration: 0.38, ease: KINETIC_EASE }}
                        className="relative flex flex-col h-full justify-between py-0.5"
                      >
                        <div>
                          <div className="inline-flex items-center gap-1 font-mono text-[8px] font-semibold tracking-[0.18em] uppercase text-[#0038C8]">
                            <Flag className="h-2.5 w-2.5" />
                            PROFIL BERKENDARA
                          </div>
                          <h3 className="mt-1 text-[12.5px] font-semibold tracking-tight text-[#111317] leading-snug">
                            {sceneB.question}
                          </h3>

                          <div className="mt-2.5 space-y-2">
                            {sceneB.options.map((opt, idx) => {
                              const isTapped = touchPulse && idx === selectedOptionIdx
                              return (
                                <motion.div
                                  key={opt.id}
                                  animate={isTapped ? { scale: [1, 0.97, 1.01] } : { scale: 1 }}
                                  transition={SPRING_SNAPPY}
                                  className={`relative rounded-lg border p-2.5 transition-colors duration-300 ${
                                    isTapped
                                      ? 'border-[#0038C8] bg-[#0038C8] text-white'
                                      : 'border-[#E2E5EC] bg-white text-[#111317]'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-semibold">{opt.label}</span>
                                    <span
                                      className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                        isTapped
                                          ? 'border-white bg-white text-[#0038C8]'
                                          : 'border-[#D0D5DD]'
                                      }`}
                                    >
                                      {isTapped && <Check className="h-2.5 w-2.5" />}
                                    </span>
                                  </div>
                                  <p
                                    className={`mt-0.5 text-[9.5px] ${
                                      isTapped ? 'text-blue-100' : 'text-[#525866]'
                                    }`}
                                  >
                                    {opt.sub}
                                  </p>
                                  {isTapped && (
                                    <AnimatedTouchCue targetClass="left-[64%] top-1/2" />
                                  )}
                                </motion.div>
                              )
                            })}
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-[#E8EAEF] font-mono text-[8px] text-[#8A94A6]">
                          <span>SEKAR VIBE MATCH</span>
                          <span className="text-[#0038C8] font-medium">MEMPROSES...</span>
                        </div>
                      </motion.div>
                    )}

                    {sceneIdx === 2 && (
                      <motion.div
                        key={`scene-c-${selectedOptionIdx}`}
                        initial={{ opacity: 0, y: 14, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={SPRING_GENTLE}
                        className="flex flex-col h-full justify-between"
                      >
                        <div>
                          <div className="inline-block rounded-sm bg-[#111317] px-2 py-0.5 font-mono text-[7.5px] font-semibold tracking-wider text-white">
                            {activeModel.matchLabel}
                          </div>

                          <div className="mt-1.5 overflow-hidden rounded-lg border border-[#E5E7EB] bg-white aspect-[16/9]">
                            <motion.img
                              initial={{ scale: 1.08 }}
                              animate={{ scale: 1 }}
                              transition={{ duration: 0.65, ease: KINETIC_EASE }}
                              src={activeModel.image}
                              alt={activeModel.name}
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <div className="mt-1.5">
                            <div className="font-mono text-[7.5px] tracking-widest uppercase text-[#667085]">
                              {activeModel.series}
                            </div>
                            <h3 className="text-[13.5px] font-bold tracking-tight text-[#111317]">
                              {activeModel.name}
                            </h3>
                            <p className="mt-0.5 text-[9px] leading-snug text-[#525866]">
                              {activeModel.note}
                            </p>
                          </div>
                        </div>

                        <div className="mt-1 rounded-lg border border-[#E2E5EC] bg-white p-1.5 flex items-center gap-2">
                          <MinimalQrArt />
                          <div className="min-w-0">
                            <div className="inline-flex items-center gap-1 font-mono text-[7.5px] font-semibold uppercase text-[#0038C8]">
                              <Ticket className="h-2.5 w-2.5" />
                              KLAIM VIA QR
                            </div>
                            <div className="text-[9.5px] font-semibold text-[#111317] leading-tight">
                              Simpan ke WhatsApp
                            </div>
                            <p className="text-[8px] text-[#525866] leading-tight mt-0.5">
                              {activeModel.voucher}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="h-4 w-9 bg-gradient-to-b from-[#232730] to-[#525866]" />
            <div className="h-2 w-36 rounded-full bg-[#DCE0E8] border border-[#C8CDD8]" />
          </div>
        </motion.div>
      </div>
    </LightSlideFrame>
  )
}
