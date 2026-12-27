import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { BUDGET_PROPOSAL, formatRupiah } from '../data/proposalData'
import { EXPO_EASE, SPRING_CINEMA } from '../utils/motion'

function AnimatedRupiah({ target, active }) {
  const [val, setVal] = useState(active ? 0 : target)

  useEffect(() => {
    if (!active) return
    let raf = 0
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 800)
      setVal(Math.round((1 - Math.pow(1 - p, 4)) * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, active])

  return <>{formatRupiah(active ? val : target)}</>
}

export function Slide7Budget({ step }) {
  const capexTotal = BUDGET_PROPOSAL.capex.items.reduce((s, r) => s + r.amount, 0)
  const opexTotal = BUDGET_PROPOSAL.opex.items.reduce((s, r) => s + r.amount, 0)
  const showOpex = step >= 1

  return (
    <section className="relative h-full w-full overflow-hidden bg-[#070A12] text-white px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] flex flex-col gap-4 h-full max-h-[584px] justify-center">
        <div>
          <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#60A5FA] mb-1">
            {BUDGET_PROPOSAL.eyebrow}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.035em] leading-[1.06] text-white">
            {BUDGET_PROPOSAL.title}{' '}
            <span className="font-editorial font-normal text-[#60A5FA] text-[1.12em]">
              {BUDGET_PROPOSAL.accent}
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* CAPEX INVESTOR LEDGER (5 MINIMALIST ROWS) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EXPO_EASE }}
            className="rounded-3xl bg-white/6 border border-white/15 px-6 py-5 flex flex-col justify-between cinema-frame"
          >
            <div>
              <div className="font-mono text-xs font-semibold tracking-[0.16em] text-[#93C5FD]">
                {BUDGET_PROPOSAL.capex.label}
              </div>
              <div
                id="total-capex"
                className="mt-1 font-mono text-3xl sm:text-[2.45rem] font-bold tracking-tight text-white tabular-nums"
              >
                <AnimatedRupiah target={capexTotal} active={true} />
              </div>

              <div className="mt-4 space-y-2.5 border-t border-white/15 pt-3.5">
                {BUDGET_PROPOSAL.capex.items.map((item) => {
                  const pct = Math.max(4, Math.round((item.amount / capexTotal) * 100))
                  return (
                    <div key={item.id}>
                      <div className="flex items-baseline justify-between gap-3 text-[14px]">
                        <span className="text-white font-semibold leading-snug">{item.name}</span>
                        <span className="font-mono font-semibold text-white whitespace-nowrap tabular-nums">
                          {formatRupiah(item.amount)}
                        </span>
                      </div>
                      {item.note && (
                        <div className="text-[11.5px] text-slate-300 leading-tight mt-0.5">
                          {item.note}
                        </div>
                      )}
                      <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: '0%' }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.75, delay: 0.2, ease: EXPO_EASE }}
                          className="h-full rounded-full bg-[#0044FF]"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* OPEX INVESTOR LEDGER (4 MINIMALIST ROWS) */}
          <motion.div
            initial={false}
            animate={{
              opacity: showOpex ? 1 : 0.34,
              y: showOpex ? 0 : 16,
              scale: showOpex ? 1 : 0.985,
            }}
            transition={SPRING_CINEMA}
            className="rounded-3xl bg-white text-[#0B0F17] px-6 py-5 flex flex-col justify-between gallery-frame"
          >
            <div>
              <div className="font-mono text-xs font-semibold tracking-[0.16em] text-[#0044FF]">
                {BUDGET_PROPOSAL.opex.label}
              </div>
              <div
                id="total-opex"
                className="mt-1 font-mono text-3xl sm:text-[2.45rem] font-bold tracking-tight text-[#0B0F17] tabular-nums"
              >
                <AnimatedRupiah target={opexTotal} active={showOpex} />
              </div>

              <div className="mt-4 space-y-3 border-t border-[#DCE2EC] pt-3.5">
                {BUDGET_PROPOSAL.opex.items.map((item) => {
                  const pct = Math.max(8, Math.round((item.amount / opexTotal) * 100))
                  return (
                    <div key={item.id}>
                      <div className="flex items-baseline justify-between gap-3 text-[14px]">
                        <span className="text-[#0B0F17] font-semibold leading-snug">{item.name}</span>
                        <span className="font-mono font-bold text-[#0B0F17] whitespace-nowrap tabular-nums">
                          {formatRupiah(item.amount)}
                        </span>
                      </div>
                      {item.note && (
                        <div className="text-[11.5px] text-[#475569] leading-tight mt-0.5">
                          {item.note}
                        </div>
                      )}
                      <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#E6ECF5] overflow-hidden">
                        <motion.div
                          initial={false}
                          animate={{ width: showOpex ? `${pct}%` : '0%' }}
                          transition={{ duration: 0.75, ease: EXPO_EASE }}
                          className="h-full rounded-full bg-[#0044FF]"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#E6ECF5] font-mono text-[11px] text-[#475569]">
              Biaya rutin bulanan · aktif 24/7 lintas seluruh titik QR &amp; NFC.
            </div>
          </motion.div>
        </div>

        <p className="font-mono text-[11px] text-slate-300 leading-snug">{BUDGET_PROPOSAL.footnote}</p>
      </div>
    </section>
  )
}
