import { motion } from 'framer-motion'
import { KINETIC_EASE } from '../utils/motion'

/**
 * Slide-aware subtle architectural ambient light coordinates.
 * Shifts gently per slide so every transition feels fresh and spatially alive
 * while keeping the ultra-clean #FBFBFD porcelain aesthetic completely serene.
 */
const LIGHT_POSITIONS = [
  { x1: '68%', y1: '18%', x2: '18%', y2: '78%' },
  { x1: '24%', y1: '22%', x2: '80%', y2: '74%' },
  { x1: '74%', y1: '28%', x2: '22%', y2: '72%' },
  { x1: '28%', y1: '20%', x2: '76%', y2: '80%' },
  { x1: '70%', y1: '24%', x2: '20%', y2: '74%' },
  { x1: '50%', y1: '22%', x2: '82%', y2: '78%' },
  { x1: '22%', y1: '28%', x2: '78%', y2: '68%' },
  { x1: '72%', y1: '22%', x2: '26%', y2: '76%' },
  { x1: '32%', y1: '20%', x2: '74%', y2: '78%' },
  { x1: '50%', y1: '16%', x2: '50%', y2: '84%' },
]

export function BreathingBackdrop({ currentSlide = 0 }) {
  const pos = LIGHT_POSITIONS[currentSlide % LIGHT_POSITIONS.length]

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FBFBFD]"
    >
      {/* Clean overhead daylight wash */}
      <div
        className="absolute inset-x-0 top-0 h-[55vh]"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 50% -10%, rgba(255, 255, 255, 1) 0%, rgba(244, 246, 251, 0.5) 65%, transparent 100%)',
        }}
      />

      {/* Primary Whisper-Soft Yamaha Cobalt Light Field (drifts smoothly per slide) */}
      <motion.div
        animate={{ left: pos.x1, top: pos.y1 }}
        transition={{ duration: 1.15, ease: KINETIC_EASE }}
        className="absolute -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 56, 200, 0.055) 0%, rgba(0, 56, 200, 0.015) 45%, transparent 72%)',
        }}
      />

      {/* Secondary Cool Mist Architectural Daylight Orb */}
      <motion.div
        animate={{ left: pos.x2, top: pos.y2 }}
        transition={{ duration: 1.25, ease: KINETIC_EASE }}
        className="absolute -translate-x-1/2 -translate-y-1/2 h-[460px] w-[460px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.048) 0%, rgba(226, 232, 240, 0.03) 48%, transparent 72%)',
        }}
      />

      {/* Quiet hairline framing rules top & bottom */}
      <div className="fixed inset-x-6 sm:inset-x-10 lg:inset-x-14 top-12 h-[1px] bg-[#E8EAEF]" />
      <div className="fixed inset-x-6 sm:inset-x-10 lg:inset-x-14 bottom-11 h-[1px] bg-[#E8EAEF]" />
    </div>
  )
}
