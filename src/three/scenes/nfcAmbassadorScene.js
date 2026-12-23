import * as THREE from 'three/webgpu'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { LIGHT_MEDIA } from '../../assets/media'
import {
  createNfcCardTexture,
  createObsidianFloorTexture,
  loadImage,
} from '../studioEngine'

/**
 * Scene 01: Blender-style Obsidian Studio Macro — Titanium Smartphone & NFC Smart Lanyard Card
 * Interactive 360° orbit + live cinematic NFC tap choreography + dynamic screen CanvasTexture.
 */
export async function setupNfcAmbassadorScene({ scene, camera, controls }) {
  const disposables = []
  const track = (x) => {
    disposables.push(x)
    return x
  }

  // Camera framing
  camera.position.set(2.4, 1.55, 5.1)
  controls.target.set(0, 0.2, 0)
  controls.minDistance = 2.8
  controls.maxDistance = 8.5

  // Studio 3-Point PBR Lighting
  const hemi = new THREE.HemisphereLight('#DCE8FF', '#111520', 0.9)
  scene.add(hemi)

  const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.8)
  keyLight.position.set(4.5, 6.2, 4.5)
  keyLight.castShadow = true
  keyLight.shadow.mapSize.set(1024, 1024)
  keyLight.shadow.bias = -0.0005
  scene.add(keyLight)

  const rimBlue = new THREE.DirectionalLight('#3B82F6', 2.2)
  rimBlue.position.set(-4.5, 3.0, -3.5)
  scene.add(rimBlue)

  const fillWarm = new THREE.DirectionalLight('#FFEAD6', 0.9)
  fillWarm.position.set(-3.5, 1.8, 3.5)
  scene.add(fillWarm)

  // Architectural Obsidian Pedestal Floor
  const floorTex = track(createObsidianFloorTexture())
  const floorGeo = track(new THREE.CylinderGeometry(7, 7, 0.2, 64))
  const floorMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#101522',
      map: floorTex,
      roughness: 0.38,
      metalness: 0.15,
      clearcoat: 0.45,
      clearcoatRoughness: 0.28,
    })
  )
  const floor = new THREE.Mesh(floorGeo, floorMat)
  floor.position.y = -1.6
  floor.receiveShadow = true
  scene.add(floor)

  // Load real Yamaha NMAX Turbo & SEKAR Ambassador photos for smartphone screen
  const [nmaxImg, sekarImg] = await Promise.all([
    loadImage(LIGHT_MEDIA.nmaxLight),
    loadImage(LIGHT_MEDIA.sekar),
  ])

  // Dynamic high-resolution smartphone screen CanvasTexture
  const scrW = 512
  const scrH = 1024
  const scrCanvas = document.createElement('canvas')
  scrCanvas.width = scrW
  scrCanvas.height = scrH
  const scrCtx = scrCanvas.getContext('2d')
  const scrTex = track(new THREE.CanvasTexture(scrCanvas))
  scrTex.colorSpace = THREE.SRGBColorSpace
  scrTex.anisotropy = 4

  function paintPhoneScreen(stage, waProgress) {
    scrCtx.fillStyle = stage === 0 ? '#0B0F18' : '#F8FAFC'
    scrCtx.fillRect(0, 0, scrW, scrH)

    // Dynamic Island pill
    scrCtx.fillStyle = '#07090D'
    scrCtx.beginPath()
    scrCtx.roundRect(scrW / 2 - 74, 22, 148, 34, 17)
    scrCtx.fill()

    // Status time
    scrCtx.fillStyle = stage === 0 ? '#FFFFFF' : '#0B0F17'
    scrCtx.font = '600 22px "IBM Plex Mono", monospace'
    scrCtx.textAlign = 'left'
    scrCtx.fillText('09:41', 42, 47)
    scrCtx.textAlign = 'right'
    scrCtx.fillText('5G', scrW - 42, 47)

    if (stage === 0) {
      // Elegant standby lockscreen
      scrCtx.textAlign = 'center'
      scrCtx.fillStyle = '#FFFFFF'
      scrCtx.font = '300 124px "Instrument Sans", Inter, sans-serif'
      scrCtx.fillText('09:41', scrW / 2, 290)
      scrCtx.fillStyle = '#93C5FD'
      scrCtx.font = '500 22px "IBM Plex Mono", monospace'
      scrCtx.fillText('YAMAHA · SEKAR READY', scrW / 2, 340)

      // Pulsing NFC target ring on lockscreen
      scrCtx.strokeStyle = 'rgba(96, 165, 250, 0.7)'
      scrCtx.lineWidth = 4
      scrCtx.beginPath()
      scrCtx.arc(scrW / 2, 590, 86, 0, Math.PI * 2)
      scrCtx.stroke()
      scrCtx.fillStyle = 'rgba(0, 68, 255, 0.25)'
      scrCtx.fill()
      scrCtx.fillStyle = '#FFFFFF'
      scrCtx.font = '600 24px "IBM Plex Mono", monospace'
      scrCtx.fillText('SIAP TAP NFC', scrW / 2, 600)
      return
    }

    // Unlocked SEKAR AI Experience
    scrCtx.save()
    scrCtx.beginPath()
    scrCtx.arc(82, 134, 34, 0, Math.PI * 2)
    scrCtx.clip()
    const avScale = Math.max(68 / sekarImg.width, 68 / sekarImg.height)
    scrCtx.drawImage(
      sekarImg,
      82 - (sekarImg.width * avScale) / 2,
      100,
      sekarImg.width * avScale,
      sekarImg.height * avScale
    )
    scrCtx.restore()

    scrCtx.textAlign = 'left'
    scrCtx.fillStyle = '#0B0F17'
    scrCtx.font = '700 28px "Instrument Sans", Inter, sans-serif'
    scrCtx.fillText('SEKAR AI Yamaha', 132, 128)
    scrCtx.fillStyle = '#0044FF'
    scrCtx.font = '600 18px "IBM Plex Mono", monospace'
    scrCtx.fillText('TERHUBUNG VIA NFC ✓', 132, 158)

    // Uncropped authentic Yamaha NMAX Turbo card
    scrCtx.fillStyle = '#FFFFFF'
    scrCtx.strokeStyle = '#DCE2EE'
    scrCtx.lineWidth = 3
    scrCtx.beginPath()
    scrCtx.roundRect(32, 206, scrW - 64, 480, 32)
    scrCtx.fill()
    scrCtx.stroke()

    const maxW = scrW - 108
    const maxH = 290
    const s = Math.min(maxW / nmaxImg.width, maxH / nmaxImg.height)
    const nw = nmaxImg.width * s
    const nh = nmaxImg.height * s
    scrCtx.drawImage(nmaxImg, (scrW - nw) / 2, 232 + (maxH - nh) / 2, nw, nh)

    scrCtx.textAlign = 'left'
    scrCtx.fillStyle = '#0B0F17'
    scrCtx.font = '700 36px "Instrument Sans", Inter, sans-serif'
    scrCtx.fillText('Yamaha NMAX Turbo', 60, 578)
    scrCtx.fillStyle = '#475569'
    scrCtx.font = '500 23px "Instrument Sans", Inter, sans-serif'
    scrCtx.fillText('Info unit & simulasi DP ringan', 60, 616)
    scrCtx.fillStyle = '#0044FF'
    scrCtx.font = '600 20px "IBM Plex Mono", monospace'
    scrCtx.fillText('MAXI FLAGSHIP · YECVT', 60, 654)

    // Primary CTA Button
    scrCtx.fillStyle = '#0044FF'
    scrCtx.beginPath()
    scrCtx.roundRect(32, 720, scrW - 64, 86, 24)
    scrCtx.fill()
    scrCtx.textAlign = 'center'
    scrCtx.fillStyle = '#FFFFFF'
    scrCtx.font = '700 28px "Instrument Sans", Inter, sans-serif'
    scrCtx.fillText('Klaim E-Voucher WA ✓', scrW / 2, 773)

    // CRM Sync pill
    scrCtx.fillStyle = '#0B0F17'
    scrCtx.beginPath()
    scrCtx.roundRect(32, 836, scrW - 64, 72, 20)
    scrCtx.fill()
    scrCtx.fillStyle = '#6EE7B7'
    scrCtx.font = '600 21px "IBM Plex Mono", monospace'
    scrCtx.fillText('SYNC CRM DEALER · AKTIF', scrW / 2, 880)

    // Sliding WhatsApp Banner Drop-down
    if (waProgress > 0.01) {
      const y = -180 + waProgress * 256
      scrCtx.save()
      scrCtx.shadowColor = 'rgba(0,0,0,0.3)'
      scrCtx.shadowBlur = 24
      scrCtx.fillStyle = '#FFFFFF'
      scrCtx.strokeStyle = '#E2E8F0'
      scrCtx.lineWidth = 2
      scrCtx.beginPath()
      scrCtx.roundRect(24, y, scrW - 48, 138, 28)
      scrCtx.fill()
      scrCtx.stroke()
      scrCtx.restore()

      scrCtx.fillStyle = '#10B981'
      scrCtx.beginPath()
      scrCtx.roundRect(46, y + 32, 72, 72, 18)
      scrCtx.fill()
      scrCtx.textAlign = 'center'
      scrCtx.fillStyle = '#FFFFFF'
      scrCtx.font = '700 26px "IBM Plex Mono", monospace'
      scrCtx.fillText('WA', 82, y + 77)

      scrCtx.textAlign = 'left'
      scrCtx.fillStyle = '#0B0F17'
      scrCtx.font = '700 24px "Instrument Sans", Inter, sans-serif'
      scrCtx.fillText('SEKAR AI Yamaha', 136, y + 54)
      scrCtx.fillStyle = '#475569'
      scrCtx.font = '500 20px "Instrument Sans", Inter, sans-serif'
      scrCtx.fillText('E-Voucher Servis Rp 50rb aktif!', 136, y + 86)
      scrCtx.fillStyle = '#059669'
      scrCtx.font = '600 17px "IBM Plex Mono", monospace'
      scrCtx.fillText('Baru saja · NMAX Turbo', 136, y + 114)
    }
  }

  paintPhoneScreen(0, 0)
  scrTex.needsUpdate = true

  // ================= SCULPTED TITANIUM SMARTPHONE =================
  const phoneGroup = new THREE.Group()
  phoneGroup.position.set(0.75, 0.25, 0)
  scene.add(phoneGroup)

  const titaniumMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#4B5565',
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.4,
    })
  )
  const phoneBodyGeo = track(new RoundedBoxGeometry(1.52, 3.06, 0.16, 6, 0.16))
  const phoneBody = new THREE.Mesh(phoneBodyGeo, titaniumMat)
  phoneBody.castShadow = true
  phoneBody.receiveShadow = true
  phoneGroup.add(phoneBody)

  // Back Matte Glass & Triple-Lens Sapphire Camera Island
  const backMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#171C28',
      metalness: 0.25,
      roughness: 0.18,
      clearcoat: 0.95,
      clearcoatRoughness: 0.08,
    })
  )
  const camIslandGeo = track(new RoundedBoxGeometry(0.62, 0.68, 0.06, 4, 0.09))
  const camIsland = new THREE.Mesh(camIslandGeo, backMat)
  camIsland.position.set(-0.32, 1.0, -0.09)
  phoneGroup.add(camIsland)

  const lensRingGeo = track(new THREE.TorusGeometry(0.11, 0.02, 16, 32))
  const lensGlassGeo = track(new THREE.CylinderGeometry(0.1, 0.1, 0.025, 24))
  const lensGlassMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#0A1024',
      metalness: 0.1,
      roughness: 0.02,
      clearcoat: 1.0,
    })
  )
  ;[
    [-0.45, 1.15],
    [-0.45, 0.85],
    [-0.2, 1.0],
  ].forEach(([lx, ly]) => {
    const ring = new THREE.Mesh(lensRingGeo, titaniumMat)
    ring.position.set(lx, ly, -0.125)
    phoneGroup.add(ring)
    const glass = new THREE.Mesh(lensGlassGeo, lensGlassMat)
    glass.rotation.x = Math.PI / 2
    glass.position.set(lx, ly, -0.12)
    phoneGroup.add(glass)
  })

  // Side machined buttons
  const btnGeo = track(new RoundedBoxGeometry(0.03, 0.36, 0.05, 2, 0.01))
  const pwrBtn = new THREE.Mesh(btnGeo, titaniumMat)
  pwrBtn.position.set(0.765, 0.45, 0)
  phoneGroup.add(pwrBtn)
  const volUp = new THREE.Mesh(btnGeo, titaniumMat)
  volUp.position.set(-0.765, 0.6, 0)
  phoneGroup.add(volUp)

  // Glowing Front Glass Display
  const screenGeo = track(new THREE.PlaneGeometry(1.38, 2.86))
  const screenMat = track(
    new THREE.MeshPhysicalMaterial({
      map: scrTex,
      emissive: new THREE.Color('#FFFFFF'),
      emissiveMap: scrTex,
      emissiveIntensity: 0.55,
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    })
  )
  const screen = new THREE.Mesh(screenGeo, screenMat)
  screen.position.z = 0.084
  phoneGroup.add(screen)

  // ================= SCULPTED NFC CARD & WOVEN LANYARD =================
  const cardGroup = new THREE.Group()
  scene.add(cardGroup)

  const cardTex = track(createNfcCardTexture())
  const cardEdgeMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#0044FF',
      metalness: 0.45,
      roughness: 0.25,
      clearcoat: 0.7,
    })
  )
  const cardFaceMat = track(
    new THREE.MeshPhysicalMaterial({
      map: cardTex,
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    })
  )
  const cardGeo = track(new RoundedBoxGeometry(1.24, 1.88, 0.045, 4, 0.04))
  const cardBody = new THREE.Mesh(cardGeo, cardEdgeMat)
  cardBody.castShadow = true
  cardGroup.add(cardBody)

  const faceGeo = track(new THREE.PlaneGeometry(1.18, 1.82))
  const frontFace = new THREE.Mesh(faceGeo, cardFaceMat)
  frontFace.position.z = 0.025
  cardGroup.add(frontFace)
  const backFace = new THREE.Mesh(faceGeo, cardFaceMat)
  backFace.rotation.y = Math.PI
  backFace.position.z = -0.025
  cardGroup.add(backFace)

  // Machined Chrome Lanyard Clasp
  const chromeMat = track(
    new THREE.MeshStandardMaterial({ color: '#DCE3EE', metalness: 0.96, roughness: 0.14 })
  )
  const ring = new THREE.Mesh(track(new THREE.TorusGeometry(0.11, 0.022, 16, 32)), chromeMat)
  ring.position.set(0, 1.0, 0)
  cardGroup.add(ring)

  // Woven Cobalt Lanyard Strap Curves
  const strapMat = track(
    new THREE.MeshStandardMaterial({ color: '#0038C8', roughness: 0.78, metalness: 0.05 })
  )
  const leftCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.04, 1.08, 0),
    new THREE.Vector3(-0.26, 1.85, -0.08),
    new THREE.Vector3(-0.46, 2.9, -0.18),
  ])
  const rightCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.04, 1.08, 0),
    new THREE.Vector3(0.24, 1.85, -0.06),
    new THREE.Vector3(0.42, 2.9, -0.14),
  ])
  const leftStrap = new THREE.Mesh(track(new THREE.TubeGeometry(leftCurve, 24, 0.032, 8, false)), strapMat)
  const rightStrap = new THREE.Mesh(track(new THREE.TubeGeometry(rightCurve, 24, 0.032, 8, false)), strapMat)
  cardGroup.add(leftStrap, rightStrap)

  // ================= VOLUMETRIC COBALT NFC WAVE RINGS =================
  const waveRings = []
  const waveGeo = track(new THREE.TorusGeometry(0.32, 0.022, 16, 64))
  for (let i = 0; i < 3; i++) {
    const mat = track(
      new THREE.MeshBasicMaterial({
        color: '#60A5FA',
        transparent: true,
        opacity: 0,
      })
    )
    const mesh = new THREE.Mesh(waveGeo, mat)
    mesh.position.set(0.12, 0.62, 0.02)
    scene.add(mesh)
    waveRings.push(mesh)
  }

  // Interactive chapter target presets
  let desiredStage = null
  const loopDur = 9.5
  let simTime = 0
  let lastDrawKey = ''

  const camTargets = {
    0: { pos: new THREE.Vector3(2.4, 1.45, 5.2), tgt: new THREE.Vector3(-0.15, 0.25, 0) },
    1: { pos: new THREE.Vector3(0.2, 0.9, 3.85), tgt: new THREE.Vector3(0.15, 0.45, 0) },
    2: { pos: new THREE.Vector3(1.15, 0.5, 4.15), tgt: new THREE.Vector3(0.65, 0.25, 0) },
  }
  let activeCamPreset = camTargets[0]
  let cameraLerping = false

  function onParamChange(stepIdx) {
    if (typeof stepIdx !== 'number') return
    desiredStage = stepIdx
    activeCamPreset = camTargets[stepIdx] ?? camTargets[0]
    cameraLerping = true
    if (stepIdx === 0) simTime = 0.6
    if (stepIdx === 1) simTime = 3.1
    if (stepIdx === 2) simTime = 6.2
  }

  function update(elapsed, dt, isDragging) {
    if (isDragging) cameraLerping = false
    if (cameraLerping) {
      camera.position.lerp(activeCamPreset.pos, Math.min(1, dt * 3.5))
      controls.target.lerp(activeCamPreset.tgt, Math.min(1, dt * 3.5))
      if (camera.position.distanceTo(activeCamPreset.pos) < 0.03) {
        cameraLerping = false
      }
    }

    simTime = (simTime + dt) % loopDur
    const phase = desiredStage !== null && simTime < 0.05 ? desiredStage : null
    void phase

    // Smooth cinematic card tap arc
    const t = simTime
    let tapAmt = 0
    if (t >= 1.2 && t < 3.6) {
      tapAmt = Math.sin(((t - 1.2) / 2.4) * Math.PI)
    }
    const cardX = THREE.MathUtils.lerp(-1.25, -0.02, tapAmt)
    const cardY = THREE.MathUtils.lerp(0.35 + Math.sin(elapsed * 1.4) * 0.08, 0.58, tapAmt)
    const cardZ = THREE.MathUtils.lerp(0.28, 0.22, tapAmt)
    cardGroup.position.set(cardX, cardY, cardZ)
    cardGroup.rotation.set(
      THREE.MathUtils.lerp(0.06, -0.04, tapAmt),
      THREE.MathUtils.lerp(0.32, 0.06, tapAmt),
      THREE.MathUtils.lerp(-0.08, -0.18, tapAmt)
    )

    // Subtle phone floating & recoil on NFC tap
    const recoil = t > 2.1 && t < 2.8 ? Math.sin(((t - 2.1) / 0.7) * Math.PI * 3) * 0.035 : 0
    phoneGroup.position.set(0.75 + recoil, 0.25 + Math.cos(elapsed * 1.1) * 0.05, 0)
    phoneGroup.rotation.set(-0.05, -0.22 + Math.sin(elapsed * 0.65) * 0.04, 0.02)

    // NFC EM wave pulse rings
    const waveActive = t > 1.8 && t < 4.5
    waveRings.forEach((ringMesh, i) => {
      if (waveActive) {
        const p = ((t - 1.8) * 1.15 + i * 0.33) % 1
        ringMesh.scale.setScalar(0.65 + p * 3.1)
        ringMesh.material.opacity = (1 - p) * 0.85
        ringMesh.rotation.y = -0.18
      } else {
        ringMesh.material.opacity = 0
      }
    })

    // Screen CanvasTexture update
    const stage = t < 2.35 ? 0 : 1
    const waProgress = t > 5.0 ? Math.min(1, (t - 5.0) / 0.45) : 0
    const drawKey = `${stage}-${Math.round(waProgress * 20)}`
    if (drawKey !== lastDrawKey) {
      paintPhoneScreen(stage, waProgress)
      scrTex.needsUpdate = true
      lastDrawKey = drawKey
    }
  }

  function dispose() {
    disposables.forEach((d) => d?.dispose?.())
  }

  return { update, onParamChange, dispose }
}
