import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { LIGHT_MEDIA } from '../assets/media'
import { TIMELINE_CLOSING_DATA } from '../data/proposalData'
import { EXPO_EASE, SPRING_CINEMA } from '../utils/motion'

export function Slide8TimelineClosing({ step, onRestart }) {
  const showClosing = step >= 1

  return (
    <section className="relative h-full w-full overflow-hidden bg-[#070A12] text-white px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      {/* Quiet full-bleed blue glow aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 85%, rgba(0, 68, 255, 0.24) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1180px] flex flex-col gap-7 h-full max-h-[590px] justify-center">
        <div>
          <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#60A5FA] mb-1.5">
            {TIMELINE_CLOSING_DATA.eyebrow}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-white">
            {TIMELINE_CLOSING_DATA.title}{' '}
            <span className="font-editorial font-normal text-[#60A5FA] text-[1.12em]">
              {TIMELINE_CLOSING_DATA.accent}
            </span>
          </h1>
        </div>

        {/* 4-STAGE SPINE TIMELINE */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-3 right-3 top-[10px] h-[2px] bg-white/15 overflow-hidden"
          >
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.15, ease: EXPO_EASE }}
              className="h-full bg-[#0044FF]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {TIMELINE_CLOSING_DATA.phases.map((p, idx) => (
              <motion.div
                key={p.period}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + idx * 0.12, ease: EXPO_EASE }}
              >
                <div className="mb-4 flex items-center">
                  <span className="h-5 w-5 rounded-full border-2 border-[#60A5FA] bg-[#070A12] flex items-center justify-center relative z-10">
                    <span className="h-2 w-2 rounded-full bg-[#0044FF]" />
                  </span>
                </div>
                <div className="rounded-2xl bg-white/6 border border-white/15 p-5 h-[142px] flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#60A5FA]">
                      {p.period}
                    </div>
                    <h2 className="text-[17px] font-bold text-white mt-1 leading-snug">
                      {p.title}
                    </h2>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-slate-300">
                    {p.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CLOSING MANIFESTO */}
        <motion.div
          id="closing-statement-card"
          initial={false}
          animate={{
            opacity: showClosing ? 1 : 0,
            y: showClosing ? 0 : 28,
            scale: showClosing ? 1 : 0.96,
          }}
          transition={SPRING_CINEMA}
          className="rounded-3xl bg-white text-[#0B0F17] px-8 py-6 sm:py-7 flex flex-col sm:flex-row items-center justify-between gap-6 gallery-frame"
        >
          <div className="flex items-center gap-5">
            <img
              src={LIGHT_MEDIA.sekar}
              alt="SEKAR AI"
              className="h-16 w-16 rounded-full object-cover object-top border-2 border-[#0044FF] shrink-0"
            />
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0F17] leading-tight">
                {TIMELINE_CLOSING_DATA.closingTitle}{' '}
                <span className="font-editorial font-normal text-[#0044FF] text-[1.12em]">
                  {TIMELINE_CLOSING_DATA.closingAccent}
                </span>
              </h2>
              <div className="mt-1.5 font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#475569]">
                {TIMELINE_CLOSING_DATA.closingSignature}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onRestart}
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#0B0F17] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0044FF] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Ulangi</span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
