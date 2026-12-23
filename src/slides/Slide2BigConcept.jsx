import { AnimatePresence, motion } from 'framer-motion'
import { Calculator, Camera, Flag, Gauge } from 'lucide-react'
import { ApproachPrototypeStage } from '../components/ApproachPrototypes'
import { LightSlideFrame } from '../components/LightSlideFrame'
import { APPROACHING_OPTIONS } from '../data/proposalData'
import { KINETIC_EASE, SPRING_SNAPPY, fadeRiseItem, staggerContainer } from '../utils/motion'

const OPTION_ICONS = [Flag, Camera, Gauge, Calculator]

export function Slide2BigConcept({ step }) {
  const activeOption = APPROACHING_OPTIONS.options[step] ?? APPROACHING_OPTIONS.options[0]

  return (
    <LightSlideFrame
      indexLabel={APPROACHING_OPTIONS.indexLabel}
      title={APPROACHING_OPTIONS.title}
      serifAccent={APPROACHING_OPTIONS.serifAccent}
      titleAfter={APPROACHING_OPTIONS.titleAfter}
      subtitle={APPROACHING_OPTIONS.subtitle}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
        {/* LEFT 4 COLS: COMPACT 4-OPTION INDEX RAIL WITH MORPHING SPRING INDICATOR */}
        <motion.div
          variants={staggerContainer(0.055, 0.05)}
          initial="hidden"
          animate="show"
          className="lg:col-span-4 flex flex-col justify-between gap-2"
        >
          {APPROACHING_OPTIONS.options.map((opt, idx) => {
            const Icon = OPTION_ICONS[idx]
            const isActive = idx === step

            return (
              <motion.div
                key={opt.id}
                variants={fadeRiseItem}
                animate={{
                  opacity: isActive ? 1 : 0.56,
                  x: isActive ? 4 : 0,
                }}
                transition={SPRING_SNAPPY}
                className={`relative rounded-xl px-3.5 py-2.5 transition-colors duration-300 ${
                  isActive ? 'studio-card-active' : 'studio-card'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="approach-rail-bar"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-2 left-0 w-[3px] rounded-r bg-[#0038C8]"
                  />
                )}

                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`font-mono text-[9px] font-semibold tracking-[0.14em] ${
                          isActive ? 'text-[#0038C8]' : 'text-[#8A94A6]'
                        }`}
                      >
                        {opt.code} · {opt.category}
                      </span>
                      {opt.recommended && (
                        <span className="rounded bg-[#111317] px-1.5 py-[1px] font-mono text-[7.5px] font-medium text-white">
                          PILOT
                        </span>
                      )}
                    </div>

                    <h2 className="mt-0.5 text-[13.5px] font-semibold tracking-tight text-[#111317] leading-snug">
                      {opt.name}
                    </h2>

                    {isActive ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.3, ease: KINETIC_EASE }}
                        className="mt-1.5 space-y-1 overflow-hidden"
                      >
                        <p className="text-[11px] italic text-[#111317] leading-snug">
                          {opt.hookLine}
                        </p>
                        <p className="font-mono text-[9px] text-[#667085]">
                          {opt.bestFor}
                        </p>
                      </motion.div>
                    ) : (
                      <p className="mt-0.5 text-[10.5px] text-[#667085] truncate">
                        {opt.bestFor}
                      </p>
                    )}
                  </div>

                  <motion.span
                    animate={{ scale: isActive ? 1.06 : 1 }}
                    transition={SPRING_SNAPPY}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isActive ? 'bg-[#111317] text-white' : 'bg-[#F3F4F7] text-[#525866]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </motion.span>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* RIGHT 8 COLS: EXPANSIVE REAL-WORLD + LIVE UI PROTOTYPE STAGE */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: KINETIC_EASE }}
          className="lg:col-span-8 studio-stage rounded-2xl p-4 flex flex-col justify-between min-h-[415px] overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E5EC]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeOption.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: KINETIC_EASE }}
              >
                <span className="font-mono text-[9px] font-semibold tracking-[0.18em] uppercase text-[#0038C8]">
                  PROTOTIPE REAL-WORLD · {activeOption.code}
                </span>
                <h3 className="text-sm font-semibold text-[#111317] leading-tight">
                  {activeOption.name}
                </h3>
              </motion.div>
            </AnimatePresence>
            <span className="rounded-md bg-white border border-[#E2E5EC] px-2.5 py-1 font-mono text-[8.5px] text-[#525866]">
              SIMULASI OTOMATIS
            </span>
          </div>

          <div className="flex-1 min-h-0">
            <ApproachPrototypeStage optionIndex={step} />
          </div>
        </motion.div>
      </div>
    </LightSlideFrame>
  )
}
