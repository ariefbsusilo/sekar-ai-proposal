import { AnimatePresence, motion } from 'framer-motion'
import { SLIDES_CONFIG } from '../data/proposalData'
import { KINETIC_EASE, SPRING_SNAPPY } from '../utils/motion'

export function MinimalDeckHud({
  currentSlide,
  currentStep,
  direction = 1,
  globalProgressPct,
}) {
  const slideMeta = SLIDES_CONFIG[currentSlide]
  const totalSlides = SLIDES_CONFIG.length
  const totalStepsInSlide = slideMeta.steps
  const slideNumText = String(currentSlide + 1).padStart(2, '0')

  return (
    <>
      {/* 2.5px Crisp Dynamic Progress Hairline with leading dot */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2.5px] bg-[#ECEEF2]"
      >
        <motion.div
          className="relative h-full bg-[#0038C8]"
          animate={{ width: `${globalProgressPct}%` }}
          transition={{ duration: 0.48, ease: KINETIC_EASE }}
        >
          <span className="absolute right-0 top-1/2 -translate-y-1/2 h-[5px] w-[5px] rounded-full bg-[#0038C8] shadow-[0_0_8px_rgba(0,56,200,0.6)]" />
        </motion.div>
      </div>

      {/* Top Minimalist Studio Masthead with kinetic section flip */}
      <div className="pointer-events-none fixed inset-x-6 sm:inset-x-10 lg:inset-x-14 top-0 h-12 z-30 flex items-center justify-between">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#111317] shrink-0">
            SEKAR AI
          </span>
          <span className="text-[#D0D5DD] shrink-0">/</span>
          <div className="relative h-4 overflow-hidden flex items-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={slideMeta.section}
                initial={{ opacity: 0, y: direction >= 0 ? 10 : -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: direction >= 0 ? -10 : 10 }}
                transition={{ duration: 0.28, ease: KINETIC_EASE }}
                className="block font-mono text-[10px] tracking-[0.16em] uppercase text-[#667085] whitespace-nowrap"
              >
                {slideMeta.section}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[#667085]">
          <span className="text-[#111317] font-medium">YAMAHA DCX</span>
          <span className="text-[#D0D5DD]">·</span>
          <span>EXECUTIVE PROPOSAL</span>
        </div>
      </div>

      {/* Bottom Minimalist Clicker Footer with rolling slide counter */}
      <div className="pointer-events-none fixed inset-x-6 sm:inset-x-10 lg:inset-x-14 bottom-0 h-11 z-30 flex items-center justify-between">
        <div className="hidden sm:flex items-center gap-2 font-mono text-[9.5px] tracking-[0.14em] uppercase text-[#8A94A6]">
          <span>CLICKER / KEYBOARD</span>
          <span className="text-[#D0D5DD]">·</span>
          <span>← → SPACE</span>
        </div>

        <div
          id="slide-indicator"
          className="ml-auto flex items-center gap-3"
          aria-live="polite"
        >
          {totalStepsInSlide > 1 && (
            <div className="flex items-center gap-1.5" aria-label="Sub-langkah slide">
              {Array.from({ length: totalStepsInSlide }).map((_, idx) => {
                const isCurrent = idx === currentStep
                const isPassed = idx < currentStep
                return (
                  <motion.span
                    key={idx}
                    animate={{
                      width: isCurrent ? 20 : isPassed ? 10 : 6,
                      backgroundColor: isCurrent
                        ? '#0038C8'
                        : isPassed
                          ? '#111317'
                          : '#D5D9E2',
                    }}
                    transition={SPRING_SNAPPY}
                    className="block h-[2.5px] rounded-full"
                  />
                )
              })}
            </div>
          )}

          <div className="flex items-center font-mono text-[11px] font-medium tracking-[0.18em] text-[#8A94A6]">
            <span className="relative inline-flex h-4 w-5 items-center justify-end overflow-hidden text-[#111317] font-semibold">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={slideNumText}
                  initial={{ opacity: 0, y: direction >= 0 ? 11 : -11 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: direction >= 0 ? -11 : 11 }}
                  transition={{ duration: 0.26, ease: KINETIC_EASE }}
                  className="block tabular-nums"
                >
                  {slideNumText}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="mx-1 text-[#D0D5DD]">/</span>
            <span className="tabular-nums">{String(totalSlides).padStart(2, '0')}</span>
          </div>
        </div>
      </div>
    </>
  )
}
