import { VideoShowcasePlayer } from '../components/VideoShowcasePlayer'
import { NFC_VIDEO_DATA } from '../data/proposalData'

export function Slide4NfcPrototype() {
  return (
    <section className="relative h-full w-full overflow-hidden bg-[#070A12] text-white px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1160px] flex flex-col gap-3.5 items-center justify-center">
        <div className="w-full max-w-[1040px] flex flex-col lg:flex-row lg:items-end lg:justify-between gap-2">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#60A5FA] mb-1">
              {NFC_VIDEO_DATA.eyebrow}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.45rem] font-bold tracking-[-0.03em] leading-[1.06] text-white">
              {NFC_VIDEO_DATA.title}{' '}
              <span className="font-editorial font-normal text-[#60A5FA] text-[1.12em]">
                {NFC_VIDEO_DATA.accent}
              </span>
            </h1>
          </div>
          <p className="text-[14.5px] text-slate-300 max-w-md lg:text-right leading-snug">
            {NFC_VIDEO_DATA.subtitle}
          </p>
        </div>

        <div className="w-full max-w-[700px] xl:max-w-[720px]">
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
