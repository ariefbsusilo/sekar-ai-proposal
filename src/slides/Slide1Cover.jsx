import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { LIGHT_MEDIA } from '../assets/media'
import { COVER_DATA } from '../data/proposalData'
import { EXPO_EASE } from '../utils/motion'

export function Slide1Cover({ onStart }) {
  return (
    <section className="relative h-full w-full overflow-hidden bg-[#070A12] text-white">
      {/* FULL-BLEED CINEMATIC YAMAHA ATRIUM BACKDROP WITH SLOW KEN BURNS */}
      <motion.img
        src={LIGHT_MEDIA.boothKiosk}
        alt="Booth Yamaha Grand Filano, NMAX Turbo dan Kiosk 55 inci"
        initial={{ scale: 1.09, opacity: 0.45 }}
        animate={{ scale: 1.01, opacity: 0.72 }}
        transition={{ duration: 1.6, ease: EXPO_EASE }}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Clean Architectural Dark Gradient Scrim for Maximum Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(7,10,18,0.92) 0%, rgba(7,10,18,0.74) 48%, rgba(7,10,18,0.34) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(7,10,18,0.55) 0%, transparent 25%, rgba(7,10,18,0.78) 100%)',
        }}
      />

      {/* MAIN EDITORIAL COVER STAGE */}
      <div className="relative z-10 h-full w-full px-6 sm:px-10 lg:px-14 pt-20 pb-20 flex flex-col justify-center">
        <div className="mx-auto w-full max-w-[1180px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: EXPO_EASE }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-[2px] w-8 bg-[#0044FF]" />
              <span className="font-mono text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase text-[#93C5FD]">
                {COVER_DATA.eyebrow}
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.72, delay: 0.08, ease: EXPO_EASE }}
                className="text-6xl sm:text-8xl lg:text-[6.8rem] font-bold tracking-[-0.045em] leading-[0.92] text-white"
              >
                {COVER_DATA.titleMain}
              </motion.h1>
            </div>

            <div className="overflow-hidden mt-3">
              <motion.p
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.72, delay: 0.16, ease: EXPO_EASE }}
                className="font-editorial text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] text-[#DCE6FF]"
              >
                {COVER_DATA.titleAccent}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: EXPO_EASE }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl"
            >
              {COVER_DATA.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: EXPO_EASE }}
              className="mt-8 flex items-center gap-5"
            >
              <button
                type="button"
                onClick={onStart}
                className="group inline-flex items-center gap-3 rounded-full bg-[#0044FF] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_34px_-10px_rgba(0,68,255,0.65)] hover:bg-white hover:text-[#0B0F17] transition-all duration-300 cursor-pointer"
              >
                <span>{COVER_DATA.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <span className="font-mono text-xs text-slate-300 hidden sm:inline">
                10 Slide · 3 Studio 3D &amp; Video MP4
              </span>
            </motion.div>
          </div>

          {/* Right Crisp SEKAR Official Portrait Card — Pemeran Utama */}
          <motion.div
            initial={{ opacity: 0, y: 34, scale: 0.92, rotateY: -6 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.95, delay: 0.2, ease: EXPO_EASE }}
            style={{ transformPerspective: 1100 }}
            className="hidden lg:flex lg:col-span-4 justify-end"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[292px] rounded-[24px] overflow-hidden bg-white/[0.08] border border-white/25 backdrop-blur-xl p-2.5 cinema-frame"
            >
              <div className="relative aspect-[3/3.9] w-full overflow-hidden rounded-[18px] bg-[#0F1523]">
                <motion.img
                  src={LIGHT_MEDIA.sekar}
                  alt="SEKAR AI Yamaha Digital Ambassador & Pemeran Utama Kiosk"
                  initial={{ scale: 1.07 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.4, ease: EXPO_EASE }}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#070A12]/80 border border-white/20 px-2.5 py-1 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-slate-100 uppercase">
                    Main Host · Kiosk 55&quot;
                  </span>
                </div>
              </div>
              <div className="px-2.5 py-3 flex items-center justify-between">
                <div>
                  <div className="text-[15px] font-bold tracking-tight text-white">SEKAR</div>
                  <div className="font-mono text-[11px] text-[#93C5FD]">Pemeran Utama · Yamaha DCX</div>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8] shadow-[0_0_12px_#38BDF8]" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
