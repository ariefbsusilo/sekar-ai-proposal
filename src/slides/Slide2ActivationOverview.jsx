import { AnimatePresence, motion } from 'framer-motion'
import { ACTIVATION_OVERVIEW_DATA } from '../data/proposalData'
import { EXPO_EASE, SPRING_TACTILE } from '../utils/motion'

export function Slide2ActivationOverview({ step, onSelectStep }) {
  const channels = ACTIVATION_OVERVIEW_DATA.channels
  const active = channels[step] ?? channels[0]

  return (
    <section className="relative h-full w-full overflow-hidden bg-[#F7F8FA] text-[#0B0F17] px-6 sm:px-10 lg:px-14 pt-18 pb-18 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center h-full max-h-[590px]">
        {/* LEFT 6 COLS: OVERSIZED READABLE EDITORIAL COPY & CLEAN 4-ROW INDEX */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#0044FF] mb-2">
              {ACTIVATION_OVERVIEW_DATA.eyebrow}
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-[#0B0F17]">
              {ACTIVATION_OVERVIEW_DATA.title}{' '}
              <span className="font-editorial font-normal text-[#0044FF] text-[1.12em]">
                {ACTIVATION_OVERVIEW_DATA.accent}
              </span>
            </h1>
          </div>

          {/* ACTIVE FOCUS STORY (GIANT 01–04 NUMERAL + 16–17px READABLE TEXT) */}
          <div className="min-h-[168px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.36, ease: EXPO_EASE }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl font-bold text-[#0044FF] font-mono leading-none tabular-nums">
                    {active.code}
                  </span>
                  <span className="rounded-full bg-[#0B0F17] px-3 py-1 font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-white">
                    {active.badge}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-[1.7rem] font-bold tracking-tight text-[#0B0F17]">
                  {active.title}
                </h2>
                <p className="mt-2.5 text-[16px] leading-[1.55] text-[#334155]">
                  {active.description}
                </p>
                <p className="mt-2 text-[14.5px] font-semibold text-[#0044FF]">
                  → {active.impact}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CLEAN 4-CHANNEL SELECTOR LIST (100% READABLE — ZERO OPACITY 0.44!) */}
          <div className="border-t border-[#D8DEE9] pt-3.5 grid grid-cols-2 gap-2.5">
            {channels.map((ch, idx) => {
              const isSelected = idx === step
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectStep?.(idx)}
                  className={`relative text-left rounded-xl px-3.5 py-2.5 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B0F17] border-[#0B0F17] text-white'
                      : 'bg-white border-[#D8DEE9] text-[#1E293B] hover:border-[#0B0F17]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="act-tab-dot"
                      transition={SPRING_TACTILE}
                      className="absolute right-3 top-3 h-2 w-2 rounded-full bg-[#60A5FA]"
                    />
                  )}
                  <div
                    className={`font-mono text-[11px] font-semibold ${
                      isSelected ? 'text-[#93C5FD]' : 'text-[#0044FF]'
                    }`}
                  >
                    {ch.code}
                  </div>
                  <div className="text-[13.5px] font-semibold leading-snug mt-0.5 pr-4">
                    {ch.title}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* RIGHT 6 COLS: FULL-SIZE CLIP-PATH PHOTO SWITCHER */}
        <div className="lg:col-span-6 h-full flex items-center justify-center">
          <div className="relative w-full aspect-[4/3] max-h-[490px] overflow-hidden rounded-3xl gallery-frame bg-[#E8ECF3]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0.4, clipPath: 'inset(0% 0% 0% 100%)', scale: 1.05 }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                exit={{ opacity: 0.2, scale: 0.98 }}
                transition={{ duration: 0.56, ease: EXPO_EASE }}
                className="absolute inset-0"
              >
                <img
                  src={active.image}
                  alt={active.imageCaption}
                  className={`h-full w-full ${
                    active.id === 'unit-hangtag' ? 'object-contain bg-white p-6' : 'object-cover'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070A12]/88 via-[#070A12]/40 to-transparent px-6 pt-12 pb-5 text-white">
                  <div className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-[#93C5FD]">
                    {active.location}
                  </div>
                  <div className="text-[16px] font-semibold mt-0.5">
                    {active.imageCaption}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
