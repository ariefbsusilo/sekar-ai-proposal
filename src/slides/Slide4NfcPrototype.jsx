import { useState } from 'react'
import { Box, Film } from 'lucide-react'
import { ThreeWebGPUStage } from '../components/ThreeWebGPUStage'
import { VideoShowcasePlayer } from '../components/VideoShowcasePlayer'
import { NFC_VIDEO_DATA } from '../data/proposalData'
import { setupNfcAmbassadorScene } from '../three/scenes/nfcAmbassadorScene'

const CAMERA_VIEWS = [
  { code: 'VIEW 01', label: 'Overview Tap NFC' },
  { code: 'VIEW 02', label: 'Macro Gelombang NFC' },
  { code: 'VIEW 03', label: 'Layar WA & NMAX Turbo' },
]

export function Slide4NfcPrototype() {
  const [mode, setMode] = useState('3d')
  const [camIdx, setCamIdx] = useState(0)

  return (
    <section className="relative h-full w-full overflow-hidden bg-[#070A12] text-white px-6 sm:px-10 lg:px-14 pt-16 pb-16 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] flex flex-col gap-3.5 h-full max-h-[580px] justify-center">
        {/* TOP HEADER + 3D / VIDEO TOGGLE */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 shrink-0">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#60A5FA] mb-1">
              03 · STUDIO 3D INTERAKTIF
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.25rem] font-bold tracking-[-0.03em] leading-[1.08] text-white whitespace-nowrap">
              {NFC_VIDEO_DATA.title}{' '}
              <span className="font-editorial font-normal text-[#60A5FA] text-[1.12em]">
                {NFC_VIDEO_DATA.accent}
              </span>
            </h1>
          </div>

          <div className="inline-flex rounded-full bg-white/10 border border-white/15 p-1 backdrop-blur-md shrink-0">
            <button
              type="button"
              onClick={() => setMode('3d')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                mode === '3d' ? 'bg-[#0044FF] text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>3D WebGPU</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('video')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                mode === 'video' ? 'bg-[#0044FF] text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Video MP4</span>
            </button>
          </div>
        </div>

        {/* STAGE: LIVE 3D WEBGPU STUDIO OR MP4 DEMO */}
        {mode === '3d' ? (
          <div className="flex-1 min-h-0 flex flex-col gap-3">
            <div className="flex-1 min-h-[340px]">
              <ThreeWebGPUStage
                setupScene={setupNfcAmbassadorScene}
                backgroundColor="#080C16"
                dark={true}
                activeParam={camIdx}
                hintText="Drag 360° · Titanium Phone & NFC Card"
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5 shrink-0">
              {CAMERA_VIEWS.map((v, idx) => (
                <button
                  key={v.code}
                  type="button"
                  onClick={() => setCamIdx(idx)}
                  className={`text-left rounded-xl px-4 py-2 border transition-all cursor-pointer ${
                    camIdx === idx
                      ? 'bg-[#0044FF] border-[#0044FF] text-white'
                      : 'bg-white/6 border-white/12 text-slate-200 hover:bg-white/12'
                  }`}
                >
                  <div className={`font-mono text-[11px] font-medium ${camIdx === idx ? 'text-blue-100' : 'text-[#60A5FA]'}`}>
                    {v.code}
                  </div>
                  <div className="text-[13.5px] font-semibold leading-snug">{v.label}</div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto w-full max-w-[740px]">
            <VideoShowcasePlayer
              video={NFC_VIDEO_DATA.video}
              chapters={NFC_VIDEO_DATA.chapters}
              dark={true}
            />
          </div>
        )}
      </div>
    </section>
  )
}
