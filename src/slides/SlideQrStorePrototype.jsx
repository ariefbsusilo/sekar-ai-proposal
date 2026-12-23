import { Lightbulb } from 'lucide-react'
import { VideoShowcasePlayer } from '../components/VideoShowcasePlayer'
import { QR_VIDEO_DATA } from '../data/proposalData'

export function SlideQrStorePrototype() {
  return (
    <section className="relative h-full w-full overflow-hidden bg-[#F7F8FA] text-[#0B0F17] px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] grid grid-cols-1 lg:grid-cols-12 gap-7 items-center h-full max-h-[590px]">
        {/* LEFT 4 COLS: CRISP READABLE STORY & BONUS IDEA */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#0044FF] mb-2">
              {QR_VIDEO_DATA.eyebrow}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#0B0F17]">
              {QR_VIDEO_DATA.title}{' '}
              <span className="font-editorial font-normal text-[#0044FF] text-[1.12em]">
                {QR_VIDEO_DATA.accent}
              </span>
            </h1>
            <p className="mt-3 text-[15.5px] leading-[1.55] text-[#334155]">
              {QR_VIDEO_DATA.subtitle}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#D8DEE9] p-4 flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0044FF]/10 text-[#0044FF]">
              <Lightbulb className="h-4.5 w-4.5" />
            </span>
            <p className="text-[13.5px] leading-relaxed text-[#334155]">
              {QR_VIDEO_DATA.bonusNote}
            </p>
          </div>
        </div>

        {/* RIGHT 8 COLS: GIANT CRYSTAL-CLEAR MP4 VIDEO THEATRE */}
        <div className="lg:col-span-8">
          <VideoShowcasePlayer
            video={QR_VIDEO_DATA.video}
            chapters={QR_VIDEO_DATA.chapters}
            dark={false}
          />
        </div>
      </div>
    </section>
  )
}
