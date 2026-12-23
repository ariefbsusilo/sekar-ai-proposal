/**
 * Unified Kinetic Motion Tokens — Fresh, Simple & Clean (Apple Keynote / Swiss Editorial)
 * Crisp quintic deceleration, tactile springs, and directional spatial slide choreography.
 */

export const KINETIC_EASE = [0.16, 1, 0.3, 1]
export const EXIT_EASE = [0.4, 0, 1, 1]

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.8,
}

export const SPRING_GENTLE = {
  type: 'spring',
  stiffness: 260,
  damping: 28,
  mass: 0.9,
}

/**
 * Directional Spatial Cross-Glide for full-viewport slides.
 * Incoming slide glides crisply in from navigation direction with subtle depth settle;
 * outgoing slide recedes gently in opposite direction so transitions feel fluid with zero dead pause.
 */
export const slideDeckVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? 56 : -56,
    scale: 0.986,
    filter: 'blur(3px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.5,
      ease: KINETIC_EASE,
    },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? -44 : 44,
    scale: 0.984,
    filter: 'blur(2px)',
    transition: {
      duration: 0.32,
      ease: EXIT_EASE,
    },
  }),
}

export const staggerContainer = (stagger = 0.065, delayChildren = 0.08) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
})

export const fadeRiseItem = {
  hidden: { opacity: 0, y: 16, scale: 0.99 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.48,
      ease: KINETIC_EASE,
    },
  },
}

export const lensPhotoReveal = {
  hidden: { opacity: 0, scale: 1.045 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.68,
      ease: KINETIC_EASE,
    },
  },
}
