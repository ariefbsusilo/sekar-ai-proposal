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
      // Cinema Lens Aperture + Depth Settle
      return {
        initial: {
          opacity: 0,
          scale: forward ? 1.07 : 0.93,
          rotateX: forward ? 2.2 : -2.2,
          clipPath: 'inset(3.5% 3.5% 3.5% 3.5% round 32px)',
        },
        animate: {
          opacity: 1,
          scale: 1,
          rotateX: 0,
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          transition: { duration: 0.78, ease: EXPO_EASE },
        },
        exit: {
          opacity: 0,
          scale: forward ? 0.94 : 1.05,
          rotateX: forward ? -1.8 : 1.8,
          transition: { duration: 0.42, ease: CINE_EASE },
        },
      }
    case 1:
      // Architectural Curtain Wipe + Subtle 3D Swing
      return {
        initial: {
          opacity: 0.92,
          clipPath: forward ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
          x: forward ? 44 : -44,
          rotateY: forward ? -3 : 3,
        },
        animate: {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          x: 0,
          rotateY: 0,
          transition: { duration: 0.74, ease: EXPO_EASE },
        },
        exit: {
          opacity: 0,
          x: forward ? -56 : 56,
          scale: 0.97,
          transition: { duration: 0.44, ease: CINE_EASE },
        },
      }
    case 2:
      // Vertical Cinema Shutter + Slight Elevation Glide
      return {
        initial: {
          opacity: 0.94,
          clipPath: forward ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
          y: forward ? 36 : -36,
          scale: 1.02,
        },
        animate: {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          scale: 1,
          transition: { duration: 0.74, ease: EXPO_EASE },
        },
        exit: {
          opacity: 0,
          scale: 0.96,
          y: forward ? -34 : 34,
          transition: { duration: 0.42, ease: CINE_EASE },
        },
      }
    case 3:
      // Macro Anamorphic Scale-Up + Perspective Settle
      return {
        initial: {
          opacity: 0,
          scale: forward ? 0.9 : 1.08,
          y: forward ? 24 : -24,
          rotateX: forward ? -2.4 : 2.4,
        },
        animate: {
          opacity: 1,
          scale: 1,
          y: 0,
          rotateX: 0,
          transition: { duration: 0.72, ease: EXPO_EASE },
        },
        exit: {
          opacity: 0,
          scale: forward ? 1.06 : 0.94,
          transition: { duration: 0.4, ease: CINE_EASE },
        },
      }
    default:
      // Angled Editorial Film-Gate Reveal
      return {
        initial: {
          opacity: 0.88,
          clipPath: forward
            ? 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)'
            : 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
          y: forward ? -24 : 24,
          scale: 1.03,
        },
        animate: {
          opacity: 1,
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          y: 0,
          scale: 1,
          transition: { duration: 0.72, ease: EXPO_EASE },
        },
        exit: {
          opacity: 0,
          y: forward ? 28 : -28,
          scale: 0.97,
          transition: { duration: 0.4, ease: CINE_EASE },
        },
      }
  }
}
