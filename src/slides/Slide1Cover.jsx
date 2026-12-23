import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Monitor, Nfc, QrCode } from 'lucide-react'
import { LIGHT_MEDIA } from '../assets/media'
import { LightSlideFrame } from '../components/LightSlideFrame'
import { COVER_DATA } from '../data/proposalData'
import { KINETIC_EASE, SPRING_SNAPPY, fadeRiseItem, staggerContainer } from '../utils/motion'

const PILLAR_ICONS = [Nfc, QrCode, Monitor]

export function Slide1Cover() {
  const [activeCol, setActiveCol] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveCol((prev) => (prev + 1) % COVER_DATA.pillars.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <LightSlideFrame maxWidthClass="max-w-[1160px]">
      <div className="flex flex-col justify-between h-full py-2 lg:py-4">
        {/* MAIN ARCHITECTURAL COVER SPLIT */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Crisp Masked Editorial Typography */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: KINETIC_EASE }}
              className="mb-5 flex items-center gap-2.5"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: KINETIC_EASE }}
                style={{ originX: 0 }}
                className="inline-block h-[1.5px] w-5 bg-[#0038C8]"
              />
              <span className="font-mono text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#0038C8]">
                {COVER_DATA.eyebrow}
              </span>
            </motion.div>

            <div className="overflow-hidden py-1">
              <motion.h1
                initial={{ opacity: 0, y: '105%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.62, delay: 0.05, ease: KINETIC_EASE }}
                className="text-6xl sm:text-7xl lg:text-[5.25rem] font-semibold tracking-[-0.045em] leading-[0.95] text-[#111317]"
              >
                {COVER_DATA.titleMain}
              </motion.h1>
            </div>

            <div className="overflow-hidden mt-3">
              <motion.div
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.6, delay: 0.14, ease: KINETIC_EASE }}
                className="text-2xl sm:text-3xl lg:text-[2.15rem] font-medium tracking-[-0.025em] leading-tight text-[#525866]"
              >
                {COVER_DATA.titleEditorialLine}
              </motion.div>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.24, ease: KINETIC_EASE }}
              style={{ originX: 0 }}
              className="my-5 h-[1.5px] w-16 bg-[#111317]"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.28, ease: KINETIC_EASE }}
              className="text-sm sm:text-base lg:text-[1.02rem] leading-relaxed text-[#525866] max-w-xl"
            >
              {COVER_DATA.subtitle}
            </motion.p>
          </div>

          {/* Right Framed Editorial Portrait with subtle floating breath & lens settle */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.66, delay: 0.14, ease: KINETIC_EASE }}
            className="lg:col-span-5 flex items-center justify-center lg:justify-end"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-[250px] sm:w-[272px] rounded-2xl border border-[#E2E5EC] bg-white p-2.5 shadow-[0_24px_60px_-28px_rgba(17,19,23,0.2)]"
            >
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-[#F4F5F8]">
                <motion.img
                  src={LIGHT_MEDIA.sekar}
                  alt="SEKAR AI Yamaha Digital Ambassador"
                  initial={{ scale: 1.06 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.85, ease: KINETIC_EASE }}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-2.5 px-1 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#111317]">SEKAR</div>
                  <div className="font-mono text-[9px] text-[#667085]">
                    DIGITAL AMBASSADOR · YAMAHA
                  </div>
                </div>
                <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                  <motion.span
                    animate={{ scale: [1, 2.2], opacity: [0.55, 0] }}
                    transition={{ duration: 2.0, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full bg-[#0038C8]"
                  />
                  <span className="relative h-2 w-2 rounded-full bg-[#0038C8]" />
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* BOTTOM 3-COLUMN ARCHITECTURAL SPEC BAR WITH MORPHING SPRING ACCENT */}
        <motion.div
          variants={staggerContainer(0.08, 0.28)}
          initial="hidden"
          animate="show"
          className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3.5"
        >
          {COVER_DATA.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx]
            const isActive = activeCol === idx

            return (
              <motion.div
                key={pillar.code}
                variants={fadeRiseItem}
                animate={{
                  y: isActive ? -3 : 0,
                  opacity: isActive ? 1 : 0.78,
                }}
                transition={SPRING_SNAPPY}
                className={`relative rounded-xl px-5 py-3.5 transition-colors duration-300 ${
                  isActive ? 'studio-card-active' : 'studio-card'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cover-pillar-bar"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] rounded-t-xl bg-[#0038C8]"
                  />
                )}

                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`font-mono text-[10px] font-semibold tracking-[0.18em] transition-colors ${
                      isActive ? 'text-[#0038C8]' : 'text-[#8A94A6]'
                    }`}
                  >
                    {pillar.code}
                  </span>
                  <motion.span
                    animate={{ scale: isActive ? 1.08 : 1 }}
                    transition={SPRING_SNAPPY}
                  >
                    <Icon
                      className={`h-4 w-4 transition-colors duration-300 ${
                        isActive ? 'text-[#0038C8]' : 'text-[#8A94A6]'
                      }`}
                    />
                  </motion.span>
                </div>

                <div className="text-sm font-semibold tracking-tight text-[#111317]">
                  {pillar.label}
                </div>
                <p className="mt-0.5 text-xs leading-snug text-[#525866]">
                  {pillar.detail}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </LightSlideFrame>
  )
}
