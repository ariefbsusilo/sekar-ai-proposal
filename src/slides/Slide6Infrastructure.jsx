import { motion } from 'framer-motion'
import { Cloud, Laptop, Monitor, QrCode } from 'lucide-react'
import { LightSlideFrame } from '../components/LightSlideFrame'
import { INFRASTRUCTURE_DATA } from '../data/proposalData'
import { KINETIC_EASE, SPRING_SNAPPY, fadeRiseItem, staggerContainer } from '../utils/motion'

const CARD_ICONS = [QrCode, Monitor, Laptop, Cloud]

export function Slide6Infrastructure({ step }) {
  return (
    <LightSlideFrame
      indexLabel={INFRASTRUCTURE_DATA.indexLabel}
      title={INFRASTRUCTURE_DATA.title}
      serifAccent={INFRASTRUCTURE_DATA.serifAccent}
      titleAfter={INFRASTRUCTURE_DATA.titleAfter}
      subtitle={INFRASTRUCTURE_DATA.subtitle}
    >
      <motion.div
        variants={staggerContainer(0.06, 0.06)}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5"
      >
        {INFRASTRUCTURE_DATA.cards.map((card, idx) => {
          const Icon = CARD_ICONS[idx]
          const isHighlighted = idx === step
          const isVisited = idx < step

          return (
            <motion.div
              key={card.id}
              variants={fadeRiseItem}
              animate={{
                opacity: isHighlighted ? 1 : isVisited ? 0.74 : 0.44,
                y: isHighlighted ? -3 : 0,
                scale: isHighlighted ? 1.008 : 1,
              }}
              transition={SPRING_SNAPPY}
              className={`relative rounded-2xl p-5 lg:p-6 flex flex-col justify-between min-h-[186px] lg:min-h-[204px] transition-colors duration-300 ${
                isHighlighted ? 'studio-card-active' : 'studio-card'
              }`}
            >
              {isHighlighted && (
                <motion.span
                  layoutId="infra-card-bar"
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] rounded-t-2xl bg-[#0038C8]"
                />
              )}

              <div>
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-3">
                    <motion.span
                      animate={{ scale: isHighlighted ? 1.06 : 1 }}
                      transition={SPRING_SNAPPY}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isHighlighted
                          ? 'bg-[#111317] text-white'
                          : 'bg-[#F4F5F8] text-[#111317]'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </motion.span>
                    <div>
                      <div className="font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#667085]">
                        {card.number} · {card.tag}
                      </div>
                      <h2 className="text-base sm:text-[17px] font-semibold tracking-tight text-[#111317]">
                        {card.title}
                      </h2>
                    </div>
                  </div>

                  {isHighlighted && (
                    <motion.span
                      layoutId="infra-spec-pill"
                      transition={SPRING_SNAPPY}
                      className="rounded-md bg-[#111317] px-2.5 py-0.5 font-mono text-[9px] font-medium tracking-[0.14em] uppercase text-white"
                    >
                      SPEC 0{idx + 1}/04
                    </motion.span>
                  )}
                </div>

                <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#525866]">
                  {card.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#ECEEF2]">
                <div className="font-mono text-[10px] text-[#667085]">
                  {card.specs}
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
    </LightSlideFrame>
  )
}
