import { useState } from 'react'
import { Box, Film, Lightbulb } from 'lucide-react'
import { ThreeWebGPUStage } from '../components/ThreeWebGPUStage'
import { VideoShowcasePlayer } from '../components/VideoShowcasePlayer'
import { QR_VIDEO_DATA } from '../data/proposalData'
import { setupQrRetailScene } from '../three/scenes/qrRetailScene'

const TAG_VIEWS = [
  { code: 'TAG 01', label: 'Acrylic Standee Toko & Kafe' },
  { code: 'TAG 02', label: 'Hangtag Spion Grand Filano' },
  { code: 'TAG 03', label: 'Dock Servis & Trade-In' },
]

export function SlideQrStorePrototype() {
  const [mode, setMode] = useState('3d')
  const [tagIdx, setTagIdx] = useState(0)

  return (
    <section className="relative h-full w-full overflow-hidden bg-[#F7F8FA] text-[#0B0F17] px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] grid grid-cols-1 lg:grid-cols-12 gap-7 items-center h-full max-h-[580px]">
        {/* LEFT 4 COLS: CRISP STORY + 3D CAMERA TAG SWITCHER + TOGGLE */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#0044FF] mb-1.5">
              04 · STUDIO 3D RETAIL QR
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.35rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#0B0F17]">
              {QR_VIDEO_DATA.title}{' '}
              <span className="font-editorial font-normal text-[#0044FF] text-[1.12em]">
                {QR_VIDEO_DATA.accent}
              </span>
            </h1>
            <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[#334155]">
              {QR_VIDEO_DATA.subtitle}
            </p>
          </div>

          <div className="inline-flex w-fit rounded-full bg-[#E6ECF5] border border-[#CBD5E1] p-1">
            <button
              type="button"
              onClick={() => setMode('3d')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                mode === '3d' ? 'bg-[#0B0F17] text-white shadow' : 'text-[#334155] hover:text-[#0B0F17]'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>3D WebGPU</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('video')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                mode === 'video' ? 'bg-[#0B0F17] text-white shadow' : 'text-[#334155] hover:text-[#0B0F17]'
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Video MP4</span>
            </button>
          </div>

          {mode === '3d' && (
            <div className="flex flex-col gap-2">
              {TAG_VIEWS.map((t, idx) => (
                <button
                  key={t.code}
                  type="button"
                  onClick={() => setTagIdx(idx)}
                  className={`text-left rounded-xl px-4 py-2.5 border transition-all cursor-pointer ${
                    tagIdx === idx
                      ? 'bg-[#0B0F17] border-[#0B0F17] text-white'
                      : 'bg-white border-[#D8DEE9] text-[#1E293B] hover:border-[#0B0F17]'
                  }`}
                >
                  <div className={`font-mono text-[11px] font-semibold ${tagIdx === idx ? 'text-[#93C5FD]' : 'text-[#0044FF]'}`}>
                    {t.code}
                  </div>
                  <div className="text-[13.5px] font-semibold">{t.label}</div>
                </button>
              ))}
            </div>
          )}

          <div className="rounded-xl bg-white border border-[#D8DEE9] p-3 flex items-start gap-2.5">
            <Lightbulb className="h-4 w-4 text-[#0044FF] shrink-0 mt-0.5" />
            <p className="text-[12.5px] leading-snug text-[#334155]">
              {QR_VIDEO_DATA.bonusNote}
            </p>
          </div>
        </div>

        {/* RIGHT 8 COLS: INTERACTIVE 3D OAK TABLETOP OR MP4 */}
        <div className="lg:col-span-8 h-[420px] sm:h-[465px]">
          {mode === '3d' ? (
            <ThreeWebGPUStage
              setupScene={setupQrRetailScene}
              backgroundColor="#EEF1F6"
              dark={false}
              activeParam={tagIdx}
              hintText="Drag 360° · Klik TAG 01–03 untuk Zoom"
            />
          ) : (
            <div className="h-full flex flex-col justify-center">
              <VideoShowcasePlayer
                video={QR_VIDEO_DATA.video}
                chapters={QR_VIDEO_DATA.chapters}
                dark={false}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
