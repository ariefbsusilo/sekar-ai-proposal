/**
 * V2 Cinema Transition Library — 6 Distinct Transition Signatures
 * Alternating Daylight Gallery & Deep Obsidian Cinema polarity with varied
 * clip-path curtains, iris apertures, vertical shutters, and depth zooms.
 */

export const CINE_EASE = [0.22, 1, 0.36, 1]
export const EXPO_EASE = [0.16, 1, 0.3, 1]

export const SPRING_TACTILE = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
  mass: 0.85,
}

export const SPRING_CINEMA = {
  type: 'spring',
  stiffness: 220,
  damping: 28,
  mass: 1.0,
}

/**
 * Distinct per-slide transition style so advancing never feels monotonous.
 */
export function getSlideTransition(slideId, direction) {
  const forward = direction >= 0
  const styleIndex = slideId % 5

  switch (styleIndex) {
    case 0:
      // Iris / Aperture Depth Reveal
      return {
        initial: {
          opacity: 0,
          scale: forward ? 1.06 : 0.94,
          clipPath: 'inset(4% 4% 4% 4% round 28px)',
        },
        animate: {
          opacity: 1,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          transition: { duration: 0.72, ease: EXPO_EASE },
        },
        exit: {
          opacity: 0,
          scale: forward ? 0.95 : 1.04,
          transition: { duration: 0.38, ease: CINE_EASE },
        },
      }
    case 1:
      // Architectural Curtain Wipe (Left ↔ Right)
      return {
        initial: {
          opacity: 1,
          clipPath: forward ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
          x: forward ? 36 : -36,
        },
        animate: {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          x: 0,
          transition: { duration: 0.68, ease: EXPO_EASE },
        },
        exit: {
          opacity: 0,
          x: forward ? -48 : 48,
          transition: { duration: 0.42, ease: CINE_EASE },
        },
      }
    case 2:
      // Vertical Cinema Shutter Rise
      return {
        initial: {
          opacity: 1,
          clipPath: forward ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
          y: forward ? 28 : -28,
        },
        animate: {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          transition: { duration: 0.68, ease: EXPO_EASE },
        },
        exit: {
          opacity: 0,
          scale: 0.97,
          y: forward ? -26 : 26,
          transition: { duration: 0.38, ease: CINE_EASE },
        },
      }
    case 3:
      // Macro Scale-Up Crossfade
      return {
        initial: {
          opacity: 0,
          scale: 0.92,
          y: forward ? 18 : -18,
        },
        animate: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: 0.62, ease: EXPO_EASE },
        },
        exit: {
          opacity: 0,
          scale: 1.05,
          transition: { duration: 0.36, ease: CINE_EASE },
        },
      }
    default:
      // Diagonal Editorial Reveal
      return {
        initial: {
          opacity: 0.85,
          clipPath: forward
            ? 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)'
            : 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
          y: forward ? -18 : 18,
        },
        animate: {
          opacity: 1,
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          y: 0,
          transition: { duration: 0.65, ease: EXPO_EASE },
        },
        exit: {
          opacity: 0,
          y: forward ? 24 : -24,
          transition: { duration: 0.36, ease: CINE_EASE },
        },
      }
  }
}
