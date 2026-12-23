import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three/webgpu'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { Move3d } from 'lucide-react'

/**
 * Reusable Blender-Grade Three.js WebGPU Stage Component.
 * Automatically initializes WebGPURenderer (primary) with seamless WebGL2 fallback,
 * studio softbox PMREM environment reflections, ACES Filmic tone mapping,
 * damped OrbitControls, ResizeObserver DPI capping, and clean GPU disposal.
 */
export function ThreeWebGPUStage({
  setupScene,
  backgroundColor = '#070A12',
  dark = true,
  className = '',
  activeParam,
  hintText = 'Drag 360° · Scroll Zoom',
}) {
  const containerRef = useRef(null)
  const sceneStateRef = useRef(null)
  const [backendLabel, setBackendLabel] = useState('INITIALIZING')
  const [ready, setReady] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  // Forward reactive React prop changes (camera preset / tag selection) to live 3D loop
  useEffect(() => {
    if (sceneStateRef.current?.onParamChange) {
      sceneStateRef.current.onParamChange(activeParam)
    }
  }, [activeParam])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false
    let renderer = null
    let controls = null
    let pmrem = null
    let envRT = null
    let resizeObs = null
    let sceneDispose = null
    let lastTime = performance.now()
    let userDragging = false

    const init = async () => {
      try {
        const width = Math.max(container.clientWidth, 320)
        const height = Math.max(container.clientHeight, 240)

        renderer = new THREE.WebGPURenderer({
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(width, height)
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.08
        renderer.shadowMap.enabled = true
        renderer.shadowMap.type = THREE.PCFShadowMap

        await renderer.init()

        if (disposed) {
          renderer.dispose()
          return
        }

        const isWebGPU = Boolean(renderer.backend?.isWebGPUBackend)
        setBackendLabel(isWebGPU ? 'WEBGPU PBR' : 'WEBGL2 PBR')

        const canvas = renderer.domElement
        canvas.style.width = '100%'
        canvas.style.height = '100%'
        canvas.style.display = 'block'
        canvas.style.outline = 'none'
        container.appendChild(canvas)

        const scene = new THREE.Scene()
        scene.background = new THREE.Color(backgroundColor)

        // Studio Softbox Reflections (Blender HDRI look with zero external downloads!)
        pmrem = new THREE.PMREMGenerator(renderer)
        envRT = pmrem.fromScene(new RoomEnvironment(), 0.04)
        scene.environment = envRT.texture

        const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
        controls = new OrbitControls(camera, canvas)
        controls.enableDamping = true
        controls.dampingFactor = 0.06
        controls.enablePan = false
        controls.minDistance = 2.6
        controls.maxDistance = 14
        controls.maxPolarAngle = Math.PI * 0.495

        controls.addEventListener('start', () => {
          userDragging = true
        })
        controls.addEventListener('end', () => {
          userDragging = false
        })

        // Mount specific scene diorama
        const api = await setupScene({ scene, camera, controls, renderer })
        if (disposed) {
          api?.dispose?.()
          renderer.dispose()
          return
        }

        sceneStateRef.current = api
        sceneDispose = api?.dispose
        if (activeParam !== undefined && api?.onParamChange) {
          api.onParamChange(activeParam)
        }

        setReady(true)

        resizeObs = new ResizeObserver(() => {
          if (disposed || !container) return
          const w = Math.max(container.clientWidth, 1)
          const h = Math.max(container.clientHeight, 1)
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        })
        resizeObs.observe(container)

        renderer.setAnimationLoop(() => {
          if (disposed) return
          const now = performance.now()
          const dt = Math.min((now - lastTime) / 1000, 0.05)
          lastTime = now

          api?.update?.(now / 1000, dt, userDragging)
          controls.update()
          renderer.render(scene, camera)
        })
      } catch (err) {
        if (!disposed) {
          console.error('ThreeWebGPUStage init failed:', err)
          setErrorMsg(String(err?.message || err))
          setBackendLabel('FALLBACK')
        }
      }
    }

    init()

    return () => {
      disposed = true
      sceneStateRef.current = null
      if (resizeObs) resizeObs.disconnect()
      if (renderer) {
        renderer.setAnimationLoop(null)
      }
      sceneDispose?.()
      controls?.dispose()
      envRT?.dispose?.()
      pmrem?.dispose?.()
      if (renderer) {
        const el = renderer.domElement
        renderer.dispose()
        if (el?.parentNode === container) {
          container.removeChild(el)
        }
      }
    }
  }, [setupScene, backgroundColor])

  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-2xl ${
        dark ? 'cinema-frame bg-[#070A12]' : 'gallery-frame bg-[#EEF1F6]'
      } ${className}`}
    >
      {/* Live WebGPU/WebGL2 Canvas Host */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Loading Indicator */}
      {!ready && !errorMsg && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#070A12]/80 text-white">
          <div className="h-8 w-8 rounded-full border-2 border-[#0044FF] border-t-transparent animate-spin" />
          <span className="font-mono text-xs tracking-[0.14em] uppercase text-slate-300">
            Menyiapkan Studio 3D WebGPU…
          </span>
        </div>
      )}

      {/* Clean Fallback Notice if GPU Unavailable */}
      {errorMsg && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center bg-[#0B0F17] text-white">
          <div className="font-mono text-xs text-[#60A5FA]">3D WEBGPU UNAVAILABLE</div>
          <p className="text-sm text-slate-300 max-w-sm">
            Perangkat ini tidak mengaktifkan akselerasi WebGPU/WebGL. Silakan klik tombol Video MP4 di kanan atas.
          </p>
        </div>
      )}

      {/* Minimal Live Engine Badge */}
      <div className="pointer-events-none absolute left-3.5 top-3.5 flex items-center gap-2 rounded-full bg-[#070A12]/80 border border-white/15 px-3 py-1 backdrop-blur-md">
        <span
          className={`h-2 w-2 rounded-full ${
            ready ? 'bg-emerald-400 shadow-[0_0_8px_#34D399]' : 'bg-amber-400'
          }`}
        />
        <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-white">
          {backendLabel}
        </span>
      </div>

      {/* Subtle Orbit Hint */}
      {ready && (
        <div className="pointer-events-none absolute right-3.5 bottom-3.5 flex items-center gap-1.5 rounded-full bg-[#070A12]/72 border border-white/12 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-slate-200 backdrop-blur-md">
          <Move3d className="h-3.5 w-3.5 text-[#60A5FA]" />
          <span>{hintText}</span>
        </div>
      )}
    </div>
  )
}
