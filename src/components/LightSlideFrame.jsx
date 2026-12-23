import { motion } from 'framer-motion'
import { KINETIC_EASE } from '../utils/motion'

export function LightSlideFrame({
  children,
  indexLabel,
  title,
  serifAccent,
  titleAfter,
  subtitle,
  centered = false,
  maxWidthClass = 'max-w-[1160px]',
}) {
  const fullTitle = [title, serifAccent, titleAfter].filter(Boolean).join(' ')

  return (
    <section className="relative z-10 flex h-full w-full flex-col justify-center pt-14 pb-13 px-6 sm:px-10 lg:px-14 overflow-hidden">
      <div
        className={`mx-auto flex w-full ${maxWidthClass} flex-col ${
          centered
            ? 'items-center justify-center my-auto'
            : 'h-full max-h-[600px] xl:max-h-[680px] justify-center'
        }`}
      >
        {(indexLabel || fullTitle) && (
          <div className="mb-4 lg:mb-5 shrink-0">
            {indexLabel && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.42, ease: KINETIC_EASE }}
                className="mb-1.5 flex items-center gap-2"
              >
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.45, delay: 0.04, ease: KINETIC_EASE }}
                  style={{ originX: 0 }}
                  className="inline-block h-[1.5px] w-4 bg-[#0038C8]"
                />
                <span className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#0038C8]">
                  {indexLabel}
                </span>
              </motion.div>
            )}

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-2 lg:gap-8">
              {fullTitle && (
                <div className="overflow-hidden py-0.5">
                  <motion.h1
                    initial={{ opacity: 0, y: '100%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.56, delay: 0.04, ease: KINETIC_EASE }}
                    className="text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold tracking-[-0.03em] text-[#111317] leading-[1.12]"
                  >
                    {title}
                    {serifAccent && (
                      <>
                        {' '}
                        <span className="text-[#0038C8]">{serifAccent}</span>
                      </>
                    )}
                    {titleAfter && <> {titleAfter}</>}
                  </motion.h1>
                </div>
              )}

              {subtitle && (
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12, ease: KINETIC_EASE }}
                  className="text-xs sm:text-[13.5px] text-[#525866] max-w-lg lg:text-right leading-relaxed shrink-0"
                >
                  {subtitle}
                </motion.p>
              )}
            </div>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.12, ease: KINETIC_EASE }}
          className={centered ? 'w-full' : 'flex-1 min-h-0 flex flex-col justify-center'}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
