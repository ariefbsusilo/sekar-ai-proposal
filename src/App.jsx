import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MinimalDeckHud } from './components/MinimalDeckHud'
import { SLIDES_CONFIG } from './data/proposalData'
import { Slide1Cover } from './slides/Slide1Cover'
import { Slide2ActivationOverview } from './slides/Slide2ActivationOverview'
import { Slide2BigConcept } from './slides/Slide2BigConcept'
import { Slide3TouchscreenPrototype } from './slides/Slide3TouchscreenPrototype'
import { Slide4NfcPrototype } from './slides/Slide4NfcPrototype'
import { Slide5DataFlow } from './slides/Slide5DataFlow'
import { Slide6Infrastructure } from './slides/Slide6Infrastructure'
import { Slide7Budget } from './slides/Slide7Budget'
import { Slide8TimelineClosing } from './slides/Slide8TimelineClosing'
import { SlideQrStorePrototype } from './slides/SlideQrStorePrototype'
import { getSlideTransition } from './utils/motion'

const LINEAR_TIMELINE = SLIDES_CONFIG.flatMap((slide) =>
  Array.from({ length: slide.steps }, (_, step) => ({
    slide: slide.id,
    step,
  }))
)

const TOTAL_BEATS = LINEAR_TIMELINE.length

export default function App() {
  const [globalIdx, setGlobalIdx] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const touchStartX = useRef(null)

  const current = LINEAR_TIMELINE[globalIdx]
  const currentSlide = current.slide
  const currentStep = current.step
  const isDark = Boolean(SLIDES_CONFIG[currentSlide]?.dark)
  const globalProgressPct = ((globalIdx + 1) / TOTAL_BEATS) * 100

  const stepNext = useCallback(() => {
    setDirection(1)
    setGlobalIdx((prev) => Math.min(TOTAL_BEATS - 1, prev + 1))
  }, [])

  const stepPrev = useCallback(() => {
    setDirection(-1)
    setGlobalIdx((prev) => Math.max(0, prev - 1))
  }, [])

  const jumpToSlideStep = useCallback((slideId, stepIdx) => {
    const targetIdx = LINEAR_TIMELINE.findIndex(
      (b) => b.slide === slideId && b.step === stepIdx
    )
    if (targetIdx === -1) return
    setDirection(targetIdx >= globalIdx ? 1 : -1)
    setGlobalIdx(targetIdx)
  }, [globalIdx])

  const restart = useCallback(() => {
    setDirection(-1)
    setGlobalIdx(0)
  }, [])

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  }, [])

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === 'ArrowRight' ||
        e.key === 'PageDown' ||
        e.key === 'Enter' ||
        e.code === 'Space'
      ) {
        e.preventDefault()
        stepNext()
      } else if (
        e.key === 'ArrowLeft' ||
        e.key === 'PageUp' ||
        e.key === 'Backspace'
      ) {
        e.preventDefault()
        stepPrev()
      } else if (e.key === 'Home') {
        e.preventDefault()
        restart()
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault()
        toggleFullscreen()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [stepNext, stepPrev, restart, toggleFullscreen])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current == null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (dx < -48) stepNext()
    if (dx > 48) stepPrev()
  }

  const transition = getSlideTransition(currentSlide, direction)

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide1Cover onStart={stepNext} />
      case 1:
        return (
          <Slide2ActivationOverview
            step={currentStep}
            onSelectStep={(s) => jumpToSlideStep(1, s)}
          />
        )
      case 2:
        return <Slide4NfcPrototype />
      case 3:
        return <SlideQrStorePrototype />
      case 4:
        return <Slide3TouchscreenPrototype />
      case 5:
        return <Slide5DataFlow />
      case 6:
        return (
          <Slide6Infrastructure
            step={currentStep}
            onSelectStep={(s) => jumpToSlideStep(6, s)}
          />
        )
      case 7:
        return (
          <Slide2BigConcept
            step={currentStep}
            onSelectStep={(s) => jumpToSlideStep(7, s)}
          />
        )
      case 8:
        return <Slide7Budget step={currentStep} />
      case 9:
        return <Slide8TimelineClosing step={currentStep} onRestart={restart} />
      default:
        return <Slide1Cover onStart={stepNext} />
    }
  }

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`relative h-dvh w-screen overflow-hidden select-none transition-colors duration-500 ${
        isDark ? 'bg-[#070A12] text-white' : 'bg-[#F7F8FA] text-[#0B0F17]'
      }`}
    >
      <MinimalDeckHud
        currentSlide={currentSlide}
        currentStep={currentStep}
        direction={direction}
        globalProgressPct={globalProgressPct}
        isDark={isDark}
        isFullscreen={isFullscreen}
        onPrev={stepPrev}
        onNext={stepNext}
        onToggleFullscreen={toggleFullscreen}
        canPrev={globalIdx > 0}
        canNext={globalIdx < TOTAL_BEATS - 1}
      />

      <main
        className="relative z-10 h-full w-full overflow-hidden"
        style={{ perspective: '1450px' }}
      >
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={currentSlide}
            initial={transition.initial}
            animate={transition.animate}
            exit={transition.exit}
            style={{ transformOrigin: 'center center' }}
            className="absolute inset-0 h-full w-full will-change-transform"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>

        {/* Subtle Architectural Cobalt Seam Sweep during Slide Changes */}
        <motion.div
          key={`seam-${currentSlide}-${direction}`}
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0.85, transformOrigin: direction >= 0 ? 'left' : 'right' }}
          animate={{ scaleX: [0, 1, 1], opacity: [0.85, 0.45, 0] }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-x-0 top-[55px] z-30 h-[1.5px] bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent"
        />
      </main>
    </div>
  )
}
