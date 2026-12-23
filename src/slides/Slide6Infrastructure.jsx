import { AnimatePresence, motion } from 'framer-motion'
import { INFRASTRUCTURE_DATA } from '../data/proposalData'
import { EXPO_EASE } from '../utils/motion'

export function Slide6Infrastructure({ step, onSelectStep }) {
  const cards = INFRASTRUCTURE_DATA.cards
  const active = cards[step] ?? cards[0]

  return (
    <section className="relative h-full w-full overflow-hidden bg-[#070A12] text-white px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center h-full max-h-[590px]">
        {/* LEFT 5 COLS: CRISP 4-ROW NUMBERED LEDGER (100% READABLE!) */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#60A5FA] mb-2">
              {INFRASTRUCTURE_DATA.eyebrow}
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-white">
              {INFRASTRUCTURE_DATA.title}{' '}
              <span className="font-editorial font-normal text-[#60A5FA] text-[1.12em]">
                {INFRASTRUCTURE_DATA.accent}
              </span>
            </h1>
          </div>

          <div className="divide-y divide-white/15 border-y border-white/15">
            {cards.map((c, idx) => {
              const selected = idx === step
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectStep?.(idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-lg font-bold transition-colors ${
                        selected ? 'text-[#60A5FA]' : 'text-slate-400 group-hover:text-white'
                      }`}
                    >
                      {c.number}
                    </span>
                    <span
                      className={`text-[16.5px] font-semibold transition-colors ${
                        selected ? 'text-white' : 'text-slate-300 group-hover:text-white'
                      }`}
                    >
                      {c.title}
                    </span>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 rounded-full shrink-0 transition-all ${
                      selected ? 'bg-[#0044FF] scale-125 shadow-[0_0_12px_#0044FF]' : 'bg-white/20'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* RIGHT 7 COLS: SINGLE OVERSIZED EDITORIAL SPEC SHOWCASE */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.98 }}
              transition={{ duration: 0.42, ease: EXPO_EASE }}
              className="rounded-3xl bg-white/6 border border-white/15 overflow-hidden cinema-frame"
            >
              <div className="relative h-[250px] sm:h-[275px] w-full overflow-hidden bg-[#0F1523]">
                <img
                  src={active.image}
                  alt={active.title}
                  className={`h-full w-full ${
                    active.id === 'cloud' ? 'object-contain bg-[#F4F6FA] p-5' : 'object-cover'
                  }`}
                />
                <div className="absolute left-5 top-5 rounded-full bg-[#070A12]/85 border border-white/20 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#93C5FD] backdrop-blur-md">
                  {active.number} · {active.tag}
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <h2 className="text-2xl sm:text-[1.85rem] font-bold tracking-tight text-white">
                  {active.title}
                </h2>
                <p className="mt-2.5 text-[16px] leading-[1.55] text-slate-200">
                  {active.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {active.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-lg bg-[#0044FF]/20 border border-[#60A5FA]/40 px-3.5 py-1.5 font-mono text-xs font-medium text-[#BFDBFE]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
