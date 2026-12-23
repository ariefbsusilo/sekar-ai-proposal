import { motion } from 'framer-motion'
import { LIGHT_MEDIA } from '../assets/media'
import { LightSlideFrame } from '../components/LightSlideFrame'
import { TIMELINE_CLOSING_DATA } from '../data/proposalData'
import { KINETIC_EASE, SPRING_GENTLE, SPRING_SNAPPY } from '../utils/motion'

export function Slide8TimelineClosing({ step }) {
  const showClosing = step >= 1

  return (
    <LightSlideFrame
      indexLabel={TIMELINE_CLOSING_DATA.indexLabel}
      title={TIMELINE_CLOSING_DATA.title}
      serifAccent={TIMELINE_CLOSING_DATA.serifAccent}
      titleAfter={TIMELINE_CLOSING_DATA.titleAfter}
      subtitle={TIMELINE_CLOSING_DATA.subtitle}
    >
      <div className="flex flex-col gap-5 lg:gap-6">
        {/* TOP: HORIZONTAL 4-STAGE ARCHITECTURAL TIMELINE */}
        <div className="relative pt-1">
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute left-2 right-2 top-[11px] h-[1.5px] bg-[#E2E5EC] overflow-hidden"
          >
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.15, ease: KINETIC_EASE }}
              className="h-full bg-[#0038C8]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {TIMELINE_CLOSING_DATA.phases.map((phase, idx) => (
              <motion.div
                key={phase.period}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.12 + idx * 0.12, ease: KINETIC_EASE }}
                className="relative"
              >
                <div className="flex items-center h-4 mb-3">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ ...SPRING_SNAPPY, delay: 0.16 + idx * 0.16 }}
                    className="relative z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#0038C8] bg-[#FBFBFD]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0038C8]" />
                  </motion.span>
                </div>

                <div className="studio-card rounded-xl p-4 min-h-[112px] flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#0038C8] mb-1">
                      {phase.period}
                    </div>
                    <h2 className="text-sm sm:text-[15px] font-semibold tracking-tight text-[#111317]">
                      {phase.title}
                    </h2>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#525866]">
                    {phase.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* BOTTOM: CLEAN OBSIDIAN MONOLITH CLOSING CARD (FINAL NEXT) */}
        <motion.div
          id="closing-statement-card"
          initial={false}
          animate={{
            opacity: showClosing ? 1 : 0,
            y: showClosing ? 0 : 22,
            scale: showClosing ? 1 : 0.975,
          }}
          transition={SPRING_GENTLE}
          className="studio-dark-panel rounded-2xl px-8 py-6 sm:py-7 text-center flex flex-col items-center justify-center"
        >
          <motion.div
            animate={{ scale: showClosing ? 1 : 0.85 }}
            transition={{ ...SPRING_SNAPPY, delay: 0.08 }}
            className="mb-3 h-12 w-12 rounded-full overflow-hidden border border-white/25"
          >
            <img
              src={LIGHT_MEDIA.sekar}
              alt="SEKAR AI Yamaha"
              className="h-full w-full object-cover object-top"
            />
          </motion.div>

          <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold tracking-[-0.025em] text-white leading-snug max-w-3xl">
            {TIMELINE_CLOSING_DATA.closingPrefix}{' '}
            <span className="text-[#60A5FA]">{TIMELINE_CLOSING_DATA.closingSerif}</span>{' '}
            {TIMELINE_CLOSING_DATA.closingSuffix}
          </h2>

          <div className="mt-3.5 font-mono text-[10px] font-medium tracking-[0.22em] uppercase text-slate-400">
            {TIMELINE_CLOSING_DATA.closingSignature}
          </div>
        </motion.div>
      </div>
    </LightSlideFrame>
  )
}
