import { useState } from 'react'
import { Box, Film } from 'lucide-react'
import { ThreeWebGPUStage } from '../components/ThreeWebGPUStage'
import { VideoShowcasePlayer } from '../components/VideoShowcasePlayer'
import { KIOSK_VIDEO_DATA } from '../data/proposalData'
import { setupKioskExhibitionScene } from '../three/scenes/kioskExhibitionScene'

const BOOTH_VIEWS = [
  { code: 'CAM 01', label: 'Overview Island Booth' },
  { code: 'CAM 02', label: 'Close-Up Layar Kiosk 55"' },
  { code: 'CAM 03', label: 'Plinth Filano & NMAX Turbo' },
]

export function Slide3TouchscreenPrototype() {
  const [mode, setMode] = useState('3d')
  const [camIdx, setCamIdx] = useState(0)

  return (
    <section className="relative h-full w-full overflow-hidden bg-[#070A12] text-white px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] grid grid-cols-1 lg:grid-cols-12 gap-7 items-center h-full max-h-[580px]">
        {/* LEFT 8 COLS: INTERACTIVE 3D YAMAHA EXHIBITION BOOTH OR MP4 */}
        <div className="lg:col-span-8 order-2 lg:order-1 h-[420px] sm:h-[465px]">
          {mode === '3d' ? (
            <ThreeWebGPUStage
              setupScene={setupKioskExhibitionScene}
              backgroundColor="#090D18"
              dark={true}
              activeParam={camIdx}
              hintText="Drag 360° · Booth & Kiosk 55&quot; Interaktif"
            />
          ) : (
            <div className="h-full flex flex-col justify-center">
              <VideoShowcasePlayer
                video={KIOSK_VIDEO_DATA.video}
                chapters={KIOSK_VIDEO_DATA.chapters}
                dark={true}
              />
            </div>
          )}
        </div>

        {/* RIGHT 4 COLS: CRISP STORY + CAMERA PRESETS + TOGGLE */}
        <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col gap-4">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#60A5FA] mb-1.5">
              05 · STUDIO 3D EXHIBITION BOOTH
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.35rem] font-bold tracking-[-0.03em] leading-[1.08] text-white">
              {KIOSK_VIDEO_DATA.title}{' '}
              <span className="font-editorial font-normal text-[#60A5FA] text-[1.12em]">
                {KIOSK_VIDEO_DATA.accent}
              </span>
            </h1>
            <p className="mt-2.5 text-[14.5px] leading-[1.55] text-slate-300">
              {KIOSK_VIDEO_DATA.subtitle}
            </p>
          </div>

          <div className="inline-flex w-fit rounded-full bg-white/10 border border-white/15 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setMode('3d')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                mode === '3d' ? 'bg-[#0044FF] text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>3D WebGPU</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('video')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                mode === 'video' ? 'bg-[#0044FF] text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Video MP4</span>
            </button>
          </div>

          {mode === '3d' && (
            <div className="flex flex-col gap-2">
              {BOOTH_VIEWS.map((v, idx) => (
                <button
                  key={v.code}
                  type="button"
                  onClick={() => setCamIdx(idx)}
                  className={`text-left rounded-xl px-4 py-2.5 border transition-all cursor-pointer ${
                    camIdx === idx
                      ? 'bg-[#0044FF] border-[#0044FF] text-white'
                      : 'bg-white/6 border-white/12 text-slate-200 hover:bg-white/12'
                  }`}
                >
                  <div className={`font-mono text-[11px] font-medium ${camIdx === idx ? 'text-blue-100' : 'text-[#60A5FA]'}`}>
                    {v.code}
                  </div>
                  <div className="text-[13.5px] font-semibold">{v.label}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
