import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LightSlideFrame } from '../components/LightSlideFrame'
import { BUDGET_PROPOSAL, formatRupiah } from '../data/proposalData'
import { KINETIC_EASE, SPRING_GENTLE, SPRING_SNAPPY } from '../utils/motion'

function AnimatedRupiah({ target, active }) {
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!active) {
      setVal(0)
      return
    }
    let rafId = 0
    const duration = 720
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 4)
      setVal(Math.round(eased * target))
      if (p < 1) rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [target, active])

  return <>{formatRupiah(active ? val : target)}</>
}

export function Slide7Budget({ step }) {
  const capexTotal = BUDGET_PROPOSAL.capex.items.reduce((s, r) => s + r.amount, 0)
  const opexTotal = BUDGET_PROPOSAL.opex.items.reduce((s, r) => s + r.amount, 0)

  const opexRevealed = step >= 1

  return (
    <LightSlideFrame
      indexLabel={BUDGET_PROPOSAL.indexLabel}
      title={BUDGET_PROPOSAL.title}
      serifAccent={BUDGET_PROPOSAL.serifAccent}
      titleAfter={BUDGET_PROPOSAL.titleAfter}
      subtitle={BUDGET_PROPOSAL.subtitle}
    >
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* STEP 1 LEDGER: ONE-TIME SETUP (CapEx) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{
              opacity: 1,
              y: step === 0 ? -3 : 0,
              scale: step === 0 ? 1.005 : 1,
            }}
            transition={SPRING_SNAPPY}
            className={`relative rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-300 ${
              step === 0 ? 'studio-card-active' : 'studio-card'
            }`}
          >
            <div>
              <div className="px-5 pt-4 pb-3.5 bg-[#111317] text-white">
                <div className="font-mono text-[9.5px] font-medium tracking-[0.18em] uppercase text-[#93C5FD]">
                  {BUDGET_PROPOSAL.capex.stepLabel}
                </div>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">
                  {BUDGET_PROPOSAL.capex.title}
                </h2>
                <p className="mt-0.5 text-[11.5px] text-slate-400">
                  {BUDGET_PROPOSAL.capex.subtitle}
                </p>
              </div>

              <div className="divide-y divide-[#ECEEF2] px-5 bg-white">
                {BUDGET_PROPOSAL.capex.items.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + idx * 0.06, ease: KINETIC_EASE }}
                    className="py-2.5 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-[#111317] leading-snug">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-[#525866] mt-0.5 leading-snug">
                        {item.note}
                      </div>
                    </div>
                    <div className="font-mono text-xs sm:text-[13px] font-medium text-[#111317] whitespace-nowrap tabular-nums">
                      {formatRupiah(item.amount)}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="px-5 py-3.5 bg-[#F8F9FB] border-t border-[#E5E7EB]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#111317]">
                    Total Estimasi CapEx
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-[#667085]">
                    Belanja Satu Kali
                  </div>
                </div>
                <div
                  id="total-capex"
                  className="font-mono text-lg sm:text-xl font-semibold text-[#0038C8] tabular-nums"
                >
                  <AnimatedRupiah target={capexTotal} active={true} />
                </div>
              </div>
              <div className="mt-2 h-[2px] w-full bg-[#E5E7EB] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.72, delay: 0.15, ease: KINETIC_EASE }}
                  className="h-full bg-[#0038C8]"
                />
              </div>
            </div>
          </motion.div>

          {/* STEP 2 LEDGER: MONTHLY OPERATIONAL (OpEx) */}
          <motion.div
            initial={false}
            animate={{
              opacity: opexRevealed ? 1 : 0.24,
              y: opexRevealed ? -3 : 16,
              scale: opexRevealed ? 1.005 : 0.99,
            }}
            transition={SPRING_GENTLE}
            className={`relative rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-300 ${
              opexRevealed ? 'studio-card-active' : 'studio-card'
            }`}
          >
            <div>
              <div className="px-5 pt-4 pb-3.5 bg-[#111317] text-white">
                <div className="font-mono text-[9.5px] font-medium tracking-[0.18em] uppercase text-[#93C5FD]">
                  {BUDGET_PROPOSAL.opex.stepLabel}
                </div>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">
                  {BUDGET_PROPOSAL.opex.title}
                </h2>
                <p className="mt-0.5 text-[11.5px] text-slate-400">
                  {BUDGET_PROPOSAL.opex.subtitle}
                </p>
              </div>

              <div className="divide-y divide-[#ECEEF2] px-5 bg-white">
                {BUDGET_PROPOSAL.opex.items.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    animate={{
                      opacity: opexRevealed ? 1 : 0.65,
                      x: opexRevealed ? 0 : 8,
                    }}
                    transition={{
                      duration: 0.38,
                      delay: opexRevealed ? idx * 0.06 : 0,
                      ease: KINETIC_EASE,
                    }}
                    className="py-3 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-[#111317] leading-snug">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-[#525866] mt-0.5 leading-snug">
                        {item.note}
                      </div>
                    </div>
                    <div className="font-mono text-xs sm:text-[13px] font-medium text-[#111317] whitespace-nowrap tabular-nums">
                      {formatRupiah(item.amount)}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="px-5 py-3.5 bg-[#F8F9FB] border-t border-[#E5E7EB]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#111317]">
                    Total Estimasi OpEx
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-[#667085]">
                    Biaya Rutin / Bulan
                  </div>
                </div>
                <div
                  id="total-opex"
                  className="font-mono text-lg sm:text-xl font-semibold text-[#0038C8] tabular-nums"
                >
                  <AnimatedRupiah target={opexTotal} active={opexRevealed} />
                </div>
              </div>
              <div className="mt-2 h-[2px] w-full bg-[#E5E7EB] rounded-full overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: opexRevealed ? '100%' : '0%' }}
                  transition={{ duration: 0.72, ease: KINETIC_EASE }}
                  className="h-full bg-[#0038C8]"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="font-mono text-[10px] text-[#8A94A6]"
        >
          {BUDGET_PROPOSAL.footnote}
        </motion.p>
      </div>
    </LightSlideFrame>
  )
}
