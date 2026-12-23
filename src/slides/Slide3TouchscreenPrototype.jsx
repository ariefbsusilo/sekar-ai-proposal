import { VideoShowcasePlayer } from '../components/VideoShowcasePlayer'
import { KIOSK_VIDEO_DATA } from '../data/proposalData'

export function Slide3TouchscreenPrototype() {
  return (
    <section className="relative h-full w-full overflow-hidden bg-[#070A12] text-white px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] grid grid-cols-1 lg:grid-cols-12 gap-7 items-center h-full max-h-[580px]">
        {/* LEFT 8 COLS: GIANT REVERSED-SPLIT MP4 VIDEO THEATRE */}
        <div className="lg:col-span-8 order-2 lg:order-1">
          <VideoShowcasePlayer
            video={KIOSK_VIDEO_DATA.video}
            chapters={KIOSK_VIDEO_DATA.chapters}
            dark={true}
          />
        </div>

        {/* RIGHT 4 COLS: CRISP EDITORIAL STORY (DISTINCT FROM SLIDES 03 & 04) */}
        <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col gap-5">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#60A5FA] mb-2">
              {KIOSK_VIDEO_DATA.eyebrow}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-[-0.03em] leading-[1.08] text-white">
              {KIOSK_VIDEO_DATA.title}{' '}
              <span className="font-editorial font-normal text-[#60A5FA] text-[1.12em]">
                {KIOSK_VIDEO_DATA.accent}
              </span>
            </h1>
            <p className="mt-3 text-[15.5px] leading-[1.55] text-slate-300">
              {KIOSK_VIDEO_DATA.subtitle}
            </p>
          </div>

          <div className="rounded-2xl bg-white/8 border border-white/15 p-4 space-y-2.5 text-[14px] text-slate-200">
            <div className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#93C5FD]">
              FITUR UTAMA KIOSK 55&quot;
            </div>
            <div>• Display vertikal 4K kapasitif multi-touch</div>
            <div>• Cocok di samping Grand Filano &amp; NMAX Turbo</div>
            <div>• QR besar langsung simpan promo ke WhatsApp</div>
          </div>
        </div>
      </div>
    </section>
  )
}
