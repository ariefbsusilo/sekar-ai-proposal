import { useEffect, useRef, useState } from 'react'
import { Download, Pause, Play, RotateCcw } from 'lucide-react'

/**
 * Cinema-grade looping MP4 player with instant inline HD poster,
 * working clickable chapter jump markers, scrub bar, and MP4 download.
 */
export function VideoShowcasePlayer({
  video,
  chapters = [],
  dark = true,
  layout = 'bottom',
  className = '',
}) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(11)
  const [manualChapter, setManualChapter] = useState(0)
  const [videoFailed, setVideoFailed] = useState(false)

  useEffect(() => {
    setVideoFailed(false)
    setCurrentTime(0)
    setManualChapter(0)
    const el = videoRef.current
    if (!el) return
    el.play().catch(() => setPlaying(false))
  }, [video.src])

  // Keep chapter progress flowing smoothly even if a proxy blocks MP4 streaming
  useEffect(() => {
    if (!videoFailed || !playing) return
    const timer = window.setInterval(() => {
      setCurrentTime((prev) => (prev + 0.15 >= duration ? 0 : prev + 0.15))
    }, 150)
    return () => window.clearInterval(timer)
  }, [videoFailed, playing, duration])

  const togglePlay = (e) => {
    e?.stopPropagation()
    if (videoFailed) {
      setPlaying((p) => !p)
      return
    }
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      el.play().catch(() => {})
      setPlaying(true)
    } else {
      el.pause()
      setPlaying(false)
    }
  }

  const jumpTo = (timeSec, idx, e) => {
    e?.stopPropagation()
    setManualChapter(idx)
    setCurrentTime(timeSec)
    const el = videoRef.current
    if (el && !videoFailed) {
      try {
        el.currentTime = timeSec
        el.play().catch(() => {})
      } catch {
        // Ignore seek errors before metadata loads
      }
    }
    setPlaying(true)
  }

  const restart = (e) => jumpTo(0, 0, e)

  const handleScrub = (e) => {
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    const targetSec = pct * duration
    setCurrentTime(targetSec)
    const el = videoRef.current
    if (el && !videoFailed && el.duration) {
      el.currentTime = targetSec
    }
  }

  const activeChapterIdx = videoFailed
    ? chapters.reduce((acc, ch, i) => (currentTime >= ch.start ? i : acc), 0)
    : currentTime > 0
      ? chapters.reduce((acc, ch, i) => (currentTime >= ch.start ? i : acc), 0)
      : manualChapter

  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0
  const activeChapter = chapters[activeChapterIdx] ?? chapters[0]

  return (
    <div className={`flex flex-col gap-2.5 w-full ${className}`}>
      <div
        onClick={togglePlay}
        className={`group relative aspect-video w-full overflow-hidden rounded-2xl cursor-pointer bg-[#0B0F17] ${
          dark ? 'cinema-frame' : 'gallery-frame'
        }`}
      >
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onError={() => setVideoFailed(true)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => {
              if (e.currentTarget.duration) setDuration(e.currentTarget.duration)
            }}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="relative h-full w-full">
            <img
              src={video.poster}
              alt={activeChapter?.label ?? 'Preview demo'}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070A12]/88 via-[#070A12]/25 to-transparent flex flex-col justify-end p-6 text-white">
              <div className="inline-block w-fit rounded-md bg-[#0044FF] px-2.5 py-1 font-mono text-[11px] font-semibold mb-2">
                {activeChapter?.code}
              </div>
              <div className="text-2xl font-bold">{activeChapter?.label}</div>
              <div className="text-sm text-slate-200 mt-1">
                Video MP4 tersedia pada versi live GitHub Pages &amp; tombol unduh MP4.
              </div>
            </div>
          </div>
        )}

        {/* Paused Overlay */}
        {!playing && !videoFailed && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30">
            <span className="flex h-15 w-15 items-center justify-center rounded-full bg-white text-[#0B0F17] shadow-2xl">
              <Play className="h-6 w-6 ml-0.5 fill-current" />
            </span>
          </div>
        )}

        {/* Hover Mini Control Bar */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute right-3 top-3 flex items-center gap-2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause video' : 'Play video'}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0A0D14]/85 text-white border border-white/20 backdrop-blur-md hover:bg-[#0044FF] transition-colors cursor-pointer"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={restart}
            aria-label="Ulangi video"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0A0D14]/85 text-white border border-white/20 backdrop-blur-md hover:bg-[#0044FF] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <a
            href={video.src}
            download={video.downloadName}
            aria-label="Unduh video MP4"
            className="flex h-9 items-center gap-1.5 rounded-full bg-[#0A0D14]/85 px-3.5 text-xs font-medium text-white border border-white/20 backdrop-blur-md hover:bg-[#0044FF] transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>MP4</span>
          </a>
        </div>
      </div>

      {/* Scrub Bar */}
      <div
        onClick={handleScrub}
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`h-1.5 w-full rounded-full overflow-hidden cursor-pointer ${
          dark ? 'bg-white/15' : 'bg-[#DDE3EE]'
        }`}
      >
        <div
          style={{ width: `${pct}%` }}
          className="h-full bg-[#0044FF] rounded-full transition-[width] duration-100"
        />
      </div>

      {/* Chapter Buttons */}
      {layout === 'bottom' && chapters.length > 0 && (
        <div className="grid grid-cols-3 gap-2.5">
          {chapters.map((ch, idx) => {
            const active = idx === activeChapterIdx
            return (
              <button
                key={ch.label}
                type="button"
                onClick={(e) => jumpTo(ch.start, idx, e)}
                className={`text-left rounded-xl px-3.5 py-2 transition-all cursor-pointer border ${
                  active
                    ? dark
                      ? 'bg-[#0044FF] border-[#0044FF] text-white'
                      : 'bg-[#0B0F17] border-[#0B0F17] text-white'
                    : dark
                      ? 'bg-white/6 border-white/12 text-slate-200 hover:bg-white/12'
                      : 'bg-white border-[#D8DEE9] text-[#27303F] hover:border-[#0B0F17]'
                }`}
              >
                <div
                  className={`font-mono text-[11px] font-medium tracking-[0.1em] uppercase ${
                    active ? 'text-blue-100' : dark ? 'text-[#60A5FA]' : 'text-[#0044FF]'
                  }`}
                >
                  {ch.code}
                </div>
                <div className="text-[13px] font-semibold leading-snug mt-0.5">
                  {ch.label}
                </div>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
