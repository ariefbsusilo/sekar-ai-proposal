import { motion } from 'framer-motion'
import { Lightbulb, Monitor, Nfc, QrCode, Tag } from 'lucide-react'
import { LightSlideFrame } from '../components/LightSlideFrame'
import { ACTIVATION_OVERVIEW_DATA } from '../data/proposalData'
import { KINETIC_EASE, SPRING_SNAPPY, fadeRiseItem, staggerContainer } from '../utils/motion'

const CHANNEL_ICONS = [Nfc, QrCode, Tag, Monitor]

export function Slide2ActivationOverview({ step }) {
  return (
    <LightSlideFrame
      indexLabel={ACTIVATION_OVERVIEW_DATA.indexLabel}
      title={ACTIVATION_OVERVIEW_DATA.title}
      serifAccent={ACTIVATION_OVERVIEW_DATA.serifAccent}
      titleAfter={ACTIVATION_OVERVIEW_DATA.titleAfter}
      subtitle={ACTIVATION_OVERVIEW_DATA.subtitle}
    >
      <div className="flex flex-col gap-3.5">
        {/* 2x2 ARCHITECTURAL ACTIVATION & ENABLEMENT CHANNELS */}
        <motion.div
          variants={staggerContainer(0.06, 0.06)}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-3.5 lg:gap-4"
        >
          {ACTIVATION_OVERVIEW_DATA.channels.map((ch, idx) => {
            const Icon = CHANNEL_ICONS[idx]
            const isHighlighted = idx === step
            const isVisited = idx < step

            return (
              <motion.div
                key={ch.id}
                variants={fadeRiseItem}
                animate={{
                  opacity: isHighlighted ? 1 : isVisited ? 0.78 : 0.44,
                  y: isHighlighted ? -3 : 0,
                  scale: isHighlighted ? 1.008 : 1,
                }}
                transition={SPRING_SNAPPY}
                className={`relative rounded-2xl p-4 lg:p-5 flex flex-col justify-between min-h-[160px] lg:min-h-[172px] transition-colors duration-300 ${
                  isHighlighted ? 'studio-card-active' : 'studio-card'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="activation-card-bar"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] rounded-t-2xl bg-[#0038C8]"
                  />
                )}

                <div>
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-3">
                      <motion.span
                        animate={{ scale: isHighlighted ? 1.06 : 1 }}
                        transition={SPRING_SNAPPY}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                          isHighlighted
                            ? 'bg-[#111317] text-white'
                            : 'bg-[#F4F5F8] text-[#111317]'
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </motion.span>
                      <div className="min-w-0">
                        <div className="font-mono text-[9px] font-semibold tracking-[0.15em] uppercase text-[#0038C8]">
                          {ch.code} · {ch.badge}
                        </div>
                        <h2 className="text-[15px] sm:text-base font-semibold tracking-tight text-[#111317] leading-snug">
                          {ch.title}
                        </h2>
                      </div>
                    </div>

                    {isHighlighted && (
                      <motion.span
                        layoutId="activation-step-pill"
                        transition={SPRING_SNAPPY}
                        className="shrink-0 rounded-md bg-[#111317] px-2 py-0.5 font-mono text-[8.5px] font-medium tracking-[0.12em] uppercase text-white"
                      >
                        KANAL 0{idx + 1}/04
                      </motion.span>
                    )}
                  </div>

                  <p className="text-xs sm:text-[12.5px] leading-relaxed text-[#525866]">
                    {ch.description}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#ECEEF2]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9.5px] text-[#667085] truncate">
                      {ch.touchpoint}
                    </span>
                    <span className="text-[10.5px] font-medium text-[#111317] shrink-0 hidden sm:inline">
                      {ch.outcome}
                    </span>
                  </div>
                  <div className="mt-2 h-[2px] w-full bg-[#ECEEF2] overflow-hidden rounded-full">
                    <motion.div
                      initial={false}
                      animate={{ width: isHighlighted || isVisited ? '100%' : '0%' }}
                      transition={{ duration: 0.52, ease: KINETIC_EASE }}
                      className="h-full bg-[#0038C8]"
                    />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* BOTTOM EXTRA ENABLEMENT INSIGHT STRIP */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: step >= 2 ? 1 : 0.72, y: 0 }}
          transition={{ duration: 0.48, delay: 0.24, ease: KINETIC_EASE }}
          className="rounded-xl border border-[#DCE0E8] bg-white px-4 py-2.5 flex items-center gap-3"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0038C8]/10 text-[#0038C8]">
            <Lightbulb className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0 flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2.5">
            <span className="font-mono text-[9px] font-semibold tracking-[0.15em] uppercase text-[#0038C8] shrink-0">
              {ACTIVATION_OVERVIEW_DATA.extraIdeaLabel}
            </span>
            <span className="hidden sm:inline text-[#D0D5DD]">·</span>
            <p className="text-xs text-[#525866] leading-snug truncate sm:whitespace-normal">
              {ACTIVATION_OVERVIEW_DATA.extraIdeaText}
            </p>
          </div>
        </motion.div>
      </div>
    </LightSlideFrame>
  )
}
