import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BreathingBackdrop } from './components/BreathingBackdrop'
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
import { slideDeckVariants } from './utils/motion'

/**
 * Flattened deterministic Linear Step Progression timeline (10 Slides · 21 Beats).
 * Pressing Next advances sub-steps inside a slide seamlessly and moves
 * automatically to the next slide; pressing Prev reverses identically.
 */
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

  const current = LINEAR_TIMELINE[globalIdx]
  const currentSlide = current.slide
  const currentStep = current.step
  const globalProgressPct = ((globalIdx + 1) / TOTAL_BEATS) * 100

  const stepNext = useCallback(() => {
    setDirection(1)
    setGlobalIdx((prev) => Math.min(TOTAL_BEATS - 1, prev + 1))
  }, [])

  const stepPrev = useCallback(() => {
    setDirection(-1)
    setGlobalIdx((prev) => Math.max(0, prev - 1))
  }, [])

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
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
        setDirection(-1)
        setGlobalIdx(0)
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault()
        toggleFullscreen()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [stepNext, stepPrev, toggleFullscreen])

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide1Cover />
      case 1:
        return <Slide2ActivationOverview step={currentStep} />
      case 2:
        return <Slide4NfcPrototype />
      case 3:
        return <SlideQrStorePrototype />
      case 4:
        return <Slide3TouchscreenPrototype />
      case 5:
        return <Slide5DataFlow />
      case 6:
        return <Slide6Infrastructure step={currentStep} />
      case 7:
        return <Slide2BigConcept step={currentStep} />
      case 8:
        return <Slide7Budget step={currentStep} />
      case 9:
        return <Slide8TimelineClosing step={currentStep} />
      default:
        return <Slide1Cover />
    }
  }

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-[#FBFBFD] text-[#111317] select-none">
      <BreathingBackdrop currentSlide={currentSlide} />

      <MinimalDeckHud
        currentSlide={currentSlide}
        currentStep={currentStep}
        direction={direction}
        globalProgressPct={globalProgressPct}
      />

      <main className="relative z-10 h-full w-full overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideDeckVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 h-full w-full will-change-transform"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
