import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react'
import { SLIDES_CONFIG } from '../data/proposalData'
import { EXPO_EASE, SPRING_TACTILE } from '../utils/motion'

export function MinimalDeckHud({
  currentSlide,
  currentStep,
  direction = 1,
  globalProgressPct,
  isDark = false,
  isFullscreen = false,
  onPrev,
  onNext,
  onToggleFullscreen,
  canPrev = false,
  canNext = true,
}) {
  const slideMeta = SLIDES_CONFIG[currentSlide]
  const totalSlides = SLIDES_CONFIG.length
  const totalStepsInSlide = slideMeta.steps
  const slideNumText = String(currentSlide + 1).padStart(2, '0')

  const inkPrimary = isDark ? 'text-white' : 'text-[#0B0F17]'
  const inkMuted = isDark ? 'text-slate-300' : 'text-[#475569]'
  const divider = isDark ? 'text-white/25' : 'text-[#CBD5E1]'
  const lineBg = isDark ? 'bg-white/12' : 'bg-[#E2E6EE]'
  const btnStyle = isDark
    ? 'border-white/20 bg-white/8 text-white hover:bg-white hover:text-[#0B0F17]'
    : 'border-[#CBD5E1] bg-white/90 text-[#0B0F17] hover:bg-[#0B0F17] hover:text-white'

  return (
    <>
      {/* Top 3px Crisp Progress Line */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] ${lineBg}`}
      >
        <motion.div
          className="h-full bg-[#0044FF]"
          animate={{ width: `${globalProgressPct}%` }}
          transition={{ duration: 0.5, ease: EXPO_EASE }}
        />
      </div>

      {/* Top Masthead — Crisp 12px Readable Contrast */}
      <header className="pointer-events-none fixed inset-x-6 sm:inset-x-10 lg:inset-x-14 top-0 h-14 z-40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={`text-[13px] font-bold tracking-[0.08em] uppercase transition-colors duration-500 ${inkPrimary}`}>
            SEKAR AI
          </span>
          <span className={divider}>/</span>
          <div className="relative h-5 overflow-hidden flex items-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`${slideMeta.section}-${isDark}`}
                initial={{ opacity: 0, y: direction >= 0 ? 12 : -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: direction >= 0 ? -12 : 12 }}
                transition={{ duration: 0.3, ease: EXPO_EASE }}
                className={`block font-mono text-[11.5px] font-medium tracking-[0.14em] uppercase whitespace-nowrap ${inkMuted}`}
              >
                {slideMeta.section}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-3 pointer-events-auto">
          <span className={`hidden sm:inline font-mono text-[11.5px] font-medium tracking-[0.14em] uppercase ${inkMuted}`}>
            YAMAHA DCX
          </span>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar dari fullscreen' : 'Masuk mode fullscreen'}
            className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer ${btnStyle}`}
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </header>

      {/* Bottom Bar: Click/Touch Nav + Step Progress + Rolling Counter */}
      <footer className="pointer-events-none fixed inset-x-6 sm:inset-x-10 lg:inset-x-14 bottom-0 h-14 z-40 flex items-center justify-between">
        <div className={`hidden sm:flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors duration-500 ${inkMuted}`}>
          <span>KEY ← → / SPACE</span>
          <span className={divider}>·</span>
          <span>F FULLSCREEN</span>
        </div>

        <div className="ml-auto flex items-center gap-4 pointer-events-auto">
          {totalStepsInSlide > 1 && (
            <div className="flex items-center gap-1.5" aria-label="Sub-langkah slide">
              {Array.from({ length: totalStepsInSlide }).map((_, idx) => {
                const isCurrent = idx === currentStep
                const isPassed = idx < currentStep
                return (
                  <motion.span
                    key={idx}
                    animate={{
                      width: isCurrent ? 22 : isPassed ? 10 : 6,
                      backgroundColor: isCurrent
                        ? '#0044FF'
                        : isPassed
                          ? isDark
                            ? '#FFFFFF'
                            : '#0B0F17'
                          : isDark
                            ? 'rgba(255,255,255,0.28)'
                            : '#CBD5E1',
                    }}
                    transition={SPRING_TACTILE}
                    className="block h-[3px] rounded-full"
                  />
                )
              })}
            </div>
          )}

          <div
            id="slide-indicator"
            className={`flex items-center font-mono text-[13px] font-medium tracking-[0.12em] ${inkMuted}`}
            aria-live="polite"
          >
            <span className={`relative inline-flex h-5 w-6 items-center justify-end overflow-hidden font-semibold ${inkPrimary}`}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={slideNumText}
                  initial={{ opacity: 0, y: direction >= 0 ? 12 : -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: direction >= 0 ? -12 : 12 }}
                  transition={{ duration: 0.25, ease: EXPO_EASE }}
                  className="tabular-nums"
                >
                  {slideNumText}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className={`mx-1 ${divider}`}>/</span>
            <span className="tabular-nums">{String(totalSlides).padStart(2, '0')}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              disabled={!canPrev}
              aria-label="Slide sebelumnya"
              className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${btnStyle}`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!canNext}
              aria-label="Slide berikutnya"
              className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${btnStyle}`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </footer>
    </>
  )
}
