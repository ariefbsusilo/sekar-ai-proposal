import { VideoShowcasePlayer } from '../components/VideoShowcasePlayer'
import { NFC_VIDEO_DATA } from '../data/proposalData'

export function Slide4NfcPrototype() {
  return (
    <section className="relative h-full w-full overflow-hidden bg-[#070A12] text-white px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] flex flex-col gap-4 items-center justify-center">
        <div className="w-full flex flex-col lg:flex-row lg:items-end lg:justify-between gap-2">
          <div className="min-w-0">
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#60A5FA] mb-1">
              {NFC_VIDEO_DATA.eyebrow}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.25rem] font-bold tracking-[-0.03em] leading-[1.08] text-white whitespace-nowrap">
              {NFC_VIDEO_DATA.title}{' '}
              <span className="font-editorial font-normal text-[#60A5FA] text-[1.12em]">
                {NFC_VIDEO_DATA.accent}
              </span>
            </h1>
          </div>
          <p className="text-[14px] text-slate-300 max-w-sm lg:text-right leading-snug shrink-0">
            {NFC_VIDEO_DATA.subtitle}
          </p>
        </div>

        <div className="w-full max-w-[740px] xl:max-w-[760px]">
          <VideoShowcasePlayer
            video={NFC_VIDEO_DATA.video}
            chapters={NFC_VIDEO_DATA.chapters}
            dark={true}
          />
        </div>
      </div>
    </section>
  )
}
