import * as THREE from 'three/webgpu'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { LIGHT_MEDIA } from '../../assets/media'
import {
  createBikePlinthPanelTexture,
  createOakWoodTextures,
  createYamahaWallTexture,
  drawQrCanvas,
  loadImage,
} from '../studioEngine'

/**
 * Scene 03 (Blender Cycles Look-Dev Pass):
 * Architectural 3D Yamaha Mall Exhibition Island inside seamless dark studio cyclorama.
 */
export async function setupKioskExhibitionScene({ scene, camera, controls }) {
  const disposables = []
  const track = (x) => {
    disposables.push(x)
    return x
  }

  // Seamless infinite Blender dark studio fog fade
  scene.fog = new THREE.Fog('#090D18', 9.5, 21)

  camera.position.set(1.2, 2.55, 8.2)
  controls.target.set(0.05, 1.32, -0.15)
  controls.minDistance = 2.8
  controls.maxDistance = 12.5

  // Balanced low-key Blender studio lighting (no white blowout!)
  const hemi = new THREE.HemisphereLight('#DCE6FA', '#111622', 0.42)
  scene.add(hemi)

  const keyLight = new THREE.DirectionalLight('#FFFBF4', 1.65)
  keyLight.position.set(5.5, 8.5, 6.0)
  keyLight.castShadow = true
  keyLight.shadow.mapSize.set(1024, 1024)
  keyLight.shadow.bias = -0.0005
  scene.add(keyLight)

  const rimBlue = new THREE.DirectionalLight('#3B82F6', 1.45)
  rimBlue.position.set(-6.0, 4.2, 1.5)
  scene.add(rimBlue)

  const backRim = new THREE.DirectionalLight('#93C5FD', 0.9)
  backRim.position.set(0, 5.0, -6.5)
  scene.add(backRim)

  // Seamless dark reflective studio cyclorama floor
  const groundMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#090D18',
      roughness: 0.48,
      metalness: 0.2,
      clearcoat: 0.35,
      clearcoatRoughness: 0.35,
    })
  )
  const ground = new THREE.Mesh(track(new THREE.PlaneGeometry(50, 50)), groundMat)
  ground.rotation.x = -Math.PI / 2
  ground.position.y = 0
  ground.receiveShadow = true
  scene.add(ground)

  // ================= ELEVATED WARM-OAK EXHIBITION DECK =================
  const oak = createOakWoodTextures()
  track(oak.map)
  track(oak.roughnessMap)
  const deckGeo = track(new RoundedBoxGeometry(8.2, 0.22, 4.6, 4, 0.04))
  const deckMat = track(
    new THREE.MeshStandardMaterial({
      color: '#D4B896',
      map: oak.map,
      roughnessMap: oak.roughnessMap,
      roughness: 0.72,
      metalness: 0.04,
    })
  )
  const deck = new THREE.Mesh(deckGeo, deckMat)
  deck.position.y = 0.11
  deck.receiveShadow = true
  deck.castShadow = true
  scene.add(deck)

  // Crisp Cobalt LED Base Perimeter Trim
  const ledMat = track(new THREE.MeshBasicMaterial({ color: '#2563EB' }))
  const ledStrip = new THREE.Mesh(track(new THREE.BoxGeometry(8.1, 0.032, 4.5)), ledMat)
  ledStrip.position.y = 0.025
  scene.add(ledStrip)

  // ================= ARCHITECTURAL YAMAHA BACK WALL =================
  const wallGeo = track(new RoundedBoxGeometry(7.6, 3.1, 0.26, 4, 0.04))
  const wallMat = track(
    new THREE.MeshStandardMaterial({ color: '#D6DCE6', roughness: 0.78, metalness: 0.04 })
  )
  const backWall = new THREE.Mesh(wallGeo, wallMat)
  backWall.position.set(0, 1.76, -1.78)
  backWall.receiveShadow = true
  backWall.castShadow = true
  scene.add(backWall)

  const wallSignTex = track(createYamahaWallTexture())
  const signMesh = new THREE.Mesh(
    track(new THREE.PlaneGeometry(5.6, 2.08)),
    track(
      new THREE.MeshStandardMaterial({
        map: wallSignTex,
        emissive: new THREE.Color('#DCE6F5'),
        emissiveMap: wallSignTex,
        emissiveIntensity: 0.12,
        roughness: 0.55,
      })
    )
  )
  signMesh.position.set(-0.25, 2.05, -1.64)
  scene.add(signMesh)

  // Load real authentic Yamaha photos
  const [filanoImg, nmaxImg] = await Promise.all([
    loadImage(LIGHT_MEDIA.filanoLight),
    loadImage(LIGHT_MEDIA.nmaxLight),
  ])

  // ================= TWIN ILLUMINATED MOTORCYCLE PLINTHS =================
  const plinthMat = track(
    new THREE.MeshPhysicalMaterial({ color: '#E2E7EF', roughness: 0.26, clearcoat: 0.55 })
  )
  const metalFrameMat = track(
    new THREE.MeshStandardMaterial({ color: '#141923', metalness: 0.88, roughness: 0.26 })
  )

  const plinthData = [
    { x: -2.25, img: filanoImg, name: 'Grand Filano', sub: 'CLASSY HYBRID 125' },
    { x: 0.15, img: nmaxImg, name: 'NMAX Turbo', sub: 'MAXI FLAGSHIP YECVT' },
  ]
  plinthData.forEach((p) => {
    const plinth = new THREE.Mesh(track(new RoundedBoxGeometry(1.96, 0.2, 1.62, 3, 0.04)), plinthMat)
    plinth.position.set(p.x, 0.32, -0.35)
    plinth.castShadow = true
    plinth.receiveShadow = true
    scene.add(plinth)

    const glow = new THREE.Mesh(track(new THREE.BoxGeometry(1.88, 0.025, 1.54)), ledMat)
    glow.position.set(p.x, 0.23, -0.35)
    scene.add(glow)

    // Backlit Exhibition Display Frame (balanced albedo so colors pop!)
    const pTex = track(createBikePlinthPanelTexture(p.img, p.name, p.sub))
    const panelFrame = new THREE.Mesh(
      track(new RoundedBoxGeometry(1.78, 1.46, 0.09, 3, 0.03)),
      metalFrameMat
    )
    panelFrame.position.set(p.x, 1.22, -0.45)
    panelFrame.castShadow = true
    scene.add(panelFrame)

    const panelFace = new THREE.Mesh(
      track(new THREE.PlaneGeometry(1.66, 1.34)),
      track(
        new THREE.MeshPhysicalMaterial({
          map: pTex,
          emissive: new THREE.Color('#FFFFFF'),
          emissiveMap: pTex,
          emissiveIntensity: 0.1,
          clearcoat: 0.45,
          roughness: 0.22,
        })
      )
    )
    panelFace.position.set(p.x, 1.22, -0.4)
    scene.add(panelFace)
  })

  // ================= SLEEK ARCHITECTURAL BOTANICAL PLANTERS =================
  const potMat = track(
    new THREE.MeshStandardMaterial({ color: '#272E3B', roughness: 0.72, metalness: 0.12 })
  )
  const stemMat = track(new THREE.MeshStandardMaterial({ color: '#2B3A2E', roughness: 0.85 }))
  const bladeMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#1E5236',
      roughness: 0.42,
      clearcoat: 0.25,
      side: THREE.DoubleSide,
    })
  )

  const leafShape = new THREE.Shape()
  leafShape.moveTo(0, 0)
  leafShape.quadraticCurveTo(0.18, 0.25, 0.1, 0.62)
  leafShape.quadraticCurveTo(0, 0.78, -0.1, 0.62)
  leafShape.quadraticCurveTo(-0.18, 0.25, 0, 0)
  const leafGeo = track(new THREE.ShapeGeometry(leafShape, 12))

  ;[-3.6, 3.6].forEach((px) => {
    const pot = new THREE.Mesh(track(new RoundedBoxGeometry(0.62, 0.56, 0.62, 3, 0.03)), potMat)
    pot.position.set(px, 0.5, -1.32)
    pot.castShadow = true
    scene.add(pot)

    // Thin dark architectural stems + curved botanical blades
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2 + 0.3
      const stemH = 0.68 + (i % 3) * 0.22
      const stem = new THREE.Mesh(track(new THREE.CylinderGeometry(0.014, 0.02, stemH, 8)), stemMat)
      stem.position.set(px + Math.cos(ang) * 0.08, 0.72 + stemH / 2, -1.32 + Math.sin(ang) * 0.08)
      stem.rotation.z = -Math.cos(ang) * 0.28
      stem.rotation.x = Math.sin(ang) * 0.28
      scene.add(stem)

      const leaf = new THREE.Mesh(leafGeo, bladeMat)
      leaf.position.set(
        px + Math.cos(ang) * (0.1 + stemH * 0.24),
        0.72 + stemH * 0.92,
        -1.32 + Math.sin(ang) * (0.1 + stemH * 0.24)
      )
      leaf.rotation.y = -ang + Math.PI / 2
      leaf.rotation.x = -0.68 - (i % 2) * 0.16
      leaf.scale.setScalar(0.88 + (i % 3) * 0.14)
      scene.add(leaf)
    }
  })

  // ================= HERO 55" VERTICAL STANDING TOUCHSCREEN KIOSK =================
  const kioskGroup = new THREE.Group()
  kioskGroup.position.set(2.68, 0.22, 0.62)
  kioskGroup.rotation.y = -0.36
  scene.add(kioskGroup)

  const kBase = new THREE.Mesh(
    track(new RoundedBoxGeometry(1.18, 0.08, 0.88, 3, 0.025)),
    metalFrameMat
  )
  kBase.position.y = 0.04
  kBase.castShadow = true
  kioskGroup.add(kBase)

  const kNeck = new THREE.Mesh(
    track(new RoundedBoxGeometry(0.32, 0.52, 0.16, 2, 0.02)),
    metalFrameMat
  )
  kNeck.position.set(0, 0.32, -0.02)
  kNeck.castShadow = true
  kioskGroup.add(kNeck)

  const kChassis = new THREE.Mesh(
    track(new RoundedBoxGeometry(1.36, 2.38, 0.12, 4, 0.04)),
    metalFrameMat
  )
  kChassis.position.set(0, 1.66, 0)
  kChassis.castShadow = true
  kioskGroup.add(kChassis)

  // Live High-Res Kiosk Screen CanvasTexture (rich dark contrast so text pops!)
  const kCanvas = document.createElement('canvas')
  kCanvas.width = 512
  kCanvas.height = 920
  const kCtx = kCanvas.getContext('2d')
  const kTex = track(new THREE.CanvasTexture(kCanvas))
  kTex.colorSpace = THREE.SRGBColorSpace
  kTex.anisotropy = 4

  function paintKioskScreen(sceneMode) {
    kCtx.fillStyle = '#0F1523'
    kCtx.fillRect(0, 0, 512, 920)
    kCtx.fillStyle = '#0044FF'
    kCtx.fillRect(0, 0, 512, 16)

    kCtx.textAlign = 'left'
    kCtx.fillStyle = '#FFFFFF'
    kCtx.font = '700 24px "Instrument Sans", Inter, sans-serif'
    kCtx.fillText('SEKAR KIOSK 55"', 36, 62)
    kCtx.textAlign = 'right'
    kCtx.fillStyle = '#60A5FA'
    kCtx.font = '600 18px "IBM Plex Mono", monospace'
    kCtx.fillText('LIVE DEMO', 476, 60)

    if (sceneMode === 0) {
      kCtx.textAlign = 'center'
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 44px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Temukan Yamaha', 256, 174)
      kCtx.fillStyle = '#93C5FD'
      kCtx.fillText('Idealmu', 256, 224)

      kCtx.fillStyle = '#FFFFFF'
      kCtx.beginPath()
      kCtx.roundRect(44, 268, 424, 326, 24)
      kCtx.fill()
      const s = Math.min(392 / filanoImg.width, 286 / filanoImg.height)
      kCtx.drawImage(filanoImg, 256 - (filanoImg.width * s) / 2, 290, filanoImg.width * s, filanoImg.height * s)

      kCtx.fillStyle = '#0044FF'
      kCtx.beginPath()
      kCtx.roundRect(56, 646, 400, 96, 24)
      kCtx.fill()
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 30px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Mulai Eksplorasi →', 256, 704)

      kCtx.fillStyle = '#94A3B8'
      kCtx.font = '500 20px "IBM Plex Mono", monospace'
      kCtx.fillText('30 DETIK · KLAIM VOUCHER WA', 256, 804)
    } else if (sceneMode === 1) {
      kCtx.textAlign = 'center'
      kCtx.fillStyle = '#60A5FA'
      kCtx.font = '600 20px "IBM Plex Mono", monospace'
      kCtx.fillText('LANGKAH 01 / 02', 256, 146)
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 38px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Gaya Berkendara', 256, 200)

      kCtx.fillStyle = '#1E2738'
      kCtx.strokeStyle = '#334155'
      kCtx.lineWidth = 3
      kCtx.beginPath()
      kCtx.roundRect(44, 270, 424, 175, 24)
      kCtx.fill()
      kCtx.stroke()
      kCtx.textAlign = 'left'
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 32px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Stylish City Ride', 76, 342)
      kCtx.fillStyle = '#94A3B8'
      kCtx.font = '500 22px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Yamaha Grand Filano Hybrid', 76, 384)

      kCtx.fillStyle = '#0044FF'
      kCtx.beginPath()
      kCtx.roundRect(44, 480, 424, 175, 24)
      kCtx.fill()
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 32px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Maxi Touring Comfort', 76, 552)
      kCtx.fillStyle = '#DBEAFE'
      kCtx.font = '500 22px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Yamaha NMAX Turbo Tech MAX', 76, 594)

      kCtx.strokeStyle = 'rgba(255,255,255,0.88)'
      kCtx.lineWidth = 6
      kCtx.beginPath()
      kCtx.arc(400, 566, 34, 0, Math.PI * 2)
      kCtx.stroke()
    } else {
      kCtx.textAlign = 'center'
      kCtx.fillStyle = '#0044FF'
      kCtx.beginPath()
      kCtx.roundRect(106, 108, 300, 44, 22)
      kCtx.fill()
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '600 18px "IBM Plex Mono", monospace'
      kCtx.fillText('98% MATCH · MAXI', 256, 137)

      kCtx.fillStyle = '#FFFFFF'
      kCtx.beginPath()
      kCtx.roundRect(48, 172, 416, 266, 22)
      kCtx.fill()
      const s = Math.min(390 / nmaxImg.width, 236 / nmaxImg.height)
      kCtx.drawImage(nmaxImg, 256 - (nmaxImg.width * s) / 2, 188, nmaxImg.width * s, nmaxImg.height * s)

      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 36px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Yamaha NMAX Turbo', 256, 488)
      kCtx.fillStyle = '#93C5FD'
      kCtx.font = '500 22px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Bonus Helmet & Priority Test Ride', 256, 526)

      kCtx.fillStyle = '#FFFFFF'
      kCtx.beginPath()
      kCtx.roundRect(140, 568, 232, 232, 20)
      kCtx.fill()
      drawQrCanvas(kCtx, 160, 588, 192, '#0B0F17')

      kCtx.fillStyle = '#6EE7B7'
      kCtx.font = '600 20px "IBM Plex Mono", monospace'
      kCtx.fillText('SCAN → SIMPAN KE WA', 256, 846)
    }
  }

  paintKioskScreen(0)
  kTex.needsUpdate = true

  const kScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1.24, 2.24)),
    track(
      new THREE.MeshStandardMaterial({
        map: kTex,
        emissive: new THREE.Color('#FFFFFF'),
        emissiveMap: kTex,
        emissiveIntensity: 0.36,
        roughness: 0.14,
      })
    )
  )
  kScreen.position.set(0, 1.66, 0.064)
  kioskGroup.add(kScreen)

  const presets = [
    { pos: new THREE.Vector3(1.2, 2.55, 8.2), tgt: new THREE.Vector3(0.05, 1.32, -0.15) },
    { pos: new THREE.Vector3(1.5, 1.9, 4.15), tgt: new THREE.Vector3(2.62, 1.65, 0.62) },
    { pos: new THREE.Vector3(-1.4, 1.95, 4.4), tgt: new THREE.Vector3(-1.05, 1.15, -0.35) },
  ]
  let activePreset = presets[0]
  let lerping = false
  let lastSceneMode = 0

  function onParamChange(idx) {
    if (typeof idx !== 'number' || !presets[idx]) return
    activePreset = presets[idx]
    lerping = true
  }

  function update(elapsed, dt, isDragging) {
    if (isDragging) lerping = false
    if (lerping) {
      camera.position.lerp(activePreset.pos, Math.min(1, dt * 3.5))
      controls.target.lerp(activePreset.tgt, Math.min(1, dt * 3.5))
      if (camera.position.distanceTo(activePreset.pos) < 0.04) {
        lerping = false
      }
    }

    const mode = Math.floor(elapsed / 3.4) % 3
    if (mode !== lastSceneMode) {
      paintKioskScreen(mode)
      kTex.needsUpdate = true
      lastSceneMode = mode
    }
  }

  function dispose() {
    disposables.forEach((d) => d?.dispose?.())
  }

  return { update, onParamChange, dispose }
}
