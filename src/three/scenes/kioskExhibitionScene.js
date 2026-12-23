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
 * Scene 03: Full Architectural 3D Yamaha Mall Exhibition Island Booth
 * Features brushed-oak elevated stage deck, cobalt LED trim, backlit YAMAHA wall,
 * twin illuminated plinths with authentic Grand Filano & NMAX Turbo studio panels,
 * minimalist indoor greenery, and a realistic 55" Vertical Standing Touchscreen Kiosk.
 */
export async function setupKioskExhibitionScene({ scene, camera, controls }) {
  const disposables = []
  const track = (x) => {
    disposables.push(x)
    return x
  }

  camera.position.set(4.6, 3.25, 7.6)
  controls.target.set(0.15, 1.35, 0)
  controls.minDistance = 2.8
  controls.maxDistance = 12.5

  // Mall Atrium Daylight + Architectural Spotlights
  const hemi = new THREE.HemisphereLight('#F0F5FF', '#242936', 1.25)
  scene.add(hemi)

  const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.4)
  keyLight.position.set(6.5, 9.5, 6.5)
  keyLight.castShadow = true
  keyLight.shadow.mapSize.set(1024, 1024)
  keyLight.shadow.bias = -0.0005
  scene.add(keyLight)

  const accentBlue = new THREE.DirectionalLight('#60A5FA', 1.5)
  accentBlue.position.set(-5.5, 4.5, 3.0)
  scene.add(accentBlue)

  // Subtle seamless obsidian studio void floor surrounding island
  const groundMat = track(
    new THREE.MeshStandardMaterial({ color: '#0C111C', roughness: 0.55, metalness: 0.15 })
  )
  const ground = new THREE.Mesh(track(new THREE.CylinderGeometry(18, 18, 0.2, 64)), groundMat)
  ground.position.y = -0.1
  ground.receiveShadow = true
  scene.add(ground)

  // ================= ELEVATED BRUSHED-OAK EXHIBITION DECK =================
  const oak = createOakWoodTextures()
  track(oak.map)
  track(oak.roughnessMap)
  const deckGeo = track(new RoundedBoxGeometry(7.8, 0.24, 4.6, 3, 0.04))
  const deckMat = track(
    new THREE.MeshStandardMaterial({
      map: oak.map,
      roughnessMap: oak.roughnessMap,
      roughness: 0.62,
      metalness: 0.05,
    })
  )
  const deck = new THREE.Mesh(deckGeo, deckMat)
  deck.position.y = 0.12
  deck.receiveShadow = true
  deck.castShadow = true
  scene.add(deck)

  // Recessed Cobalt LED Perimeter Accent Strip
  const ledMat = track(
    new THREE.MeshBasicMaterial({ color: '#3B82F6' })
  )
  const ledStrip = new THREE.Mesh(track(new THREE.BoxGeometry(7.72, 0.03, 4.52)), ledMat)
  ledStrip.position.y = 0.04
  scene.add(ledStrip)

  // ================= ARCHITECTURAL YAMAHA BACK WALL =================
  const wallGeo = track(new RoundedBoxGeometry(7.2, 3.05, 0.26, 3, 0.04))
  const wallMat = track(
    new THREE.MeshPhysicalMaterial({ color: '#F3F6FA', roughness: 0.65, metalness: 0.02 })
  )
  const backWall = new THREE.Mesh(wallGeo, wallMat)
  backWall.position.set(0, 1.76, -1.78)
  backWall.receiveShadow = true
  backWall.castShadow = true
  scene.add(backWall)

  const wallSignTex = track(createYamahaWallTexture())
  const signMesh = new THREE.Mesh(
    track(new THREE.PlaneGeometry(5.8, 2.15)),
    track(
      new THREE.MeshPhysicalMaterial({
        map: wallSignTex,
        emissive: new THREE.Color('#FFFFFF'),
        emissiveMap: wallSignTex,
        emissiveIntensity: 0.18,
        roughness: 0.35,
      })
    )
  )
  signMesh.position.set(0, 2.02, -1.64)
  scene.add(signMesh)

  // Load real authentic Yamaha photos
  const [filanoImg, nmaxImg] = await Promise.all([
    loadImage(LIGHT_MEDIA.filanoLight),
    loadImage(LIGHT_MEDIA.nmaxLight),
  ])

  // ================= TWIN ILLUMINATED MOTORCYCLE DISPLAY PLINTHS =================
  const plinthMat = track(
    new THREE.MeshPhysicalMaterial({ color: '#FFFFFF', roughness: 0.18, clearcoat: 0.8 })
  )
  const metalFrameMat = track(
    new THREE.MeshStandardMaterial({ color: '#1A202E', metalness: 0.88, roughness: 0.25 })
  )

  const plinthData = [
    { x: -2.05, img: filanoImg, name: 'Grand Filano', sub: 'CLASSY HYBRID 125' },
    { x: 0.35, img: nmaxImg, name: 'NMAX Turbo', sub: 'MAXI FLAGSHIP YECVT' },
  ]
  plinthData.forEach((p) => {
    const plinth = new THREE.Mesh(track(new RoundedBoxGeometry(1.95, 0.2, 1.65, 3, 0.04)), plinthMat)
    plinth.position.set(p.x, 0.34, -0.35)
    plinth.castShadow = true
    plinth.receiveShadow = true
    scene.add(plinth)

    const glow = new THREE.Mesh(track(new THREE.BoxGeometry(1.88, 0.025, 1.58)), ledMat)
    glow.position.set(p.x, 0.25, -0.35)
    scene.add(glow)

    // Backlit Exhibition Museum Panel displaying the authentic uncropped Yamaha motorcycle
    const pTex = track(createBikePlinthPanelTexture(p.img, p.name, p.sub))
    const panelFrame = new THREE.Mesh(
      track(new RoundedBoxGeometry(1.78, 1.46, 0.09, 3, 0.03)),
      metalFrameMat
    )
    panelFrame.position.set(p.x, 1.24, -0.45)
    panelFrame.castShadow = true
    scene.add(panelFrame)

    const panelFace = new THREE.Mesh(
      track(new THREE.PlaneGeometry(1.66, 1.34)),
      track(
        new THREE.MeshPhysicalMaterial({
          map: pTex,
          emissive: new THREE.Color('#FFFFFF'),
          emissiveMap: pTex,
          emissiveIntensity: 0.22,
          clearcoat: 0.75,
          roughness: 0.14,
        })
      )
    )
    panelFace.position.set(p.x, 1.24, -0.4)
    scene.add(panelFace)
  })

  // Minimalist Architectural Planter Box + Sculpted Greenery
  const leafMat = track(new THREE.MeshStandardMaterial({ color: '#2E6B47', roughness: 0.65 }))
  const potMat = track(new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.8 }))
  ;[-3.45, 3.45].forEach((px) => {
    const pot = new THREE.Mesh(track(new RoundedBoxGeometry(0.68, 0.56, 0.68, 3, 0.03)), potMat)
    pot.position.set(px, 0.52, -1.35)
    pot.castShadow = true
    scene.add(pot)

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2
      const frond = new THREE.Mesh(track(new THREE.SphereGeometry(0.28, 12, 10)), leafMat)
      frond.scale.set(0.65, 1.65, 0.35)
      frond.position.set(px + Math.cos(ang) * 0.16, 1.05 + (i % 2) * 0.12, -1.35 + Math.sin(ang) * 0.16)
      frond.rotation.z = Math.cos(ang) * 0.38
      frond.rotation.x = Math.sin(ang) * 0.38
      scene.add(frond)
    }
  })

  // ================= HERO 55" VERTICAL STANDING TOUCHSCREEN KIOSK =================
  const kioskGroup = new THREE.Group()
  kioskGroup.position.set(2.48, 0.24, 0.65)
  kioskGroup.rotation.y = -0.34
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

  // Live High-Res Kiosk Screen CanvasTexture (3 scenes auto-cycling!)
  const kCanvas = document.createElement('canvas')
  kCanvas.width = 512
  kCanvas.height = 920
  const kCtx = kCanvas.getContext('2d')
  const kTex = track(new THREE.CanvasTexture(kCanvas))
  kTex.colorSpace = THREE.SRGBColorSpace
  kTex.anisotropy = 4

  function paintKioskScreen(sceneMode) {
    kCtx.fillStyle = '#F8FAFC'
    kCtx.fillRect(0, 0, 512, 920)
    kCtx.fillStyle = '#0044FF'
    kCtx.fillRect(0, 0, 512, 16)

    kCtx.textAlign = 'left'
    kCtx.fillStyle = '#0B0F17'
    kCtx.font = '700 24px "Instrument Sans", Inter, sans-serif'
    kCtx.fillText('SEKAR KIOSK 55"', 36, 62)
    kCtx.textAlign = 'right'
    kCtx.fillStyle = '#0044FF'
    kCtx.font = '600 18px "IBM Plex Mono", monospace'
    kCtx.fillText('LIVE DEMO', 476, 60)

    if (sceneMode === 0) {
      kCtx.textAlign = 'center'
      kCtx.fillStyle = '#0B0F17'
      kCtx.font = '700 44px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Temukan Yamaha', 256, 178)
      kCtx.fillText('Idealmu', 256, 228)

      const s = Math.min(430 / filanoImg.width, 310 / filanoImg.height)
      kCtx.drawImage(filanoImg, 256 - (filanoImg.width * s) / 2, 270, filanoImg.width * s, filanoImg.height * s)

      kCtx.fillStyle = '#0044FF'
      kCtx.beginPath()
      kCtx.roundRect(56, 650, 400, 96, 24)
      kCtx.fill()
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 30px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Mulai Eksplorasi →', 256, 708)

      kCtx.fillStyle = '#475569'
      kCtx.font = '500 20px "IBM Plex Mono", monospace'
      kCtx.fillText('30 DETIK · KLAIM VOUCHER WA', 256, 804)
    } else if (sceneMode === 1) {
      kCtx.textAlign = 'center'
      kCtx.fillStyle = '#0044FF'
      kCtx.font = '600 20px "IBM Plex Mono", monospace'
      kCtx.fillText('LANGKAH 01 / 02', 256, 146)
      kCtx.fillStyle = '#0B0F17'
      kCtx.font = '700 38px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Gaya Berkendara', 256, 200)

      // Option 1
      kCtx.fillStyle = '#FFFFFF'
      kCtx.strokeStyle = '#CBD5E1'
      kCtx.lineWidth = 4
      kCtx.beginPath()
      kCtx.roundRect(44, 270, 424, 175, 24)
      kCtx.fill()
      kCtx.stroke()
      kCtx.textAlign = 'left'
      kCtx.fillStyle = '#0B0F17'
      kCtx.font = '700 32px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Stylish City Ride', 76, 342)
      kCtx.fillStyle = '#475569'
      kCtx.font = '500 22px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Yamaha Grand Filano Hybrid', 76, 384)

      // Option 2 (Active blue selected!)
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

      // Animated touch indicator ring
      kCtx.strokeStyle = 'rgba(255,255,255,0.85)'
      kCtx.lineWidth = 6
      kCtx.beginPath()
      kCtx.arc(400, 566, 34, 0, Math.PI * 2)
      kCtx.stroke()
    } else {
      kCtx.textAlign = 'center'
      kCtx.fillStyle = '#0B0F17'
      kCtx.beginPath()
      kCtx.roundRect(106, 108, 300, 44, 22)
      kCtx.fill()
      kCtx.fillStyle = '#93C5FD'
      kCtx.font = '600 18px "IBM Plex Mono", monospace'
      kCtx.fillText('98% MATCH · MAXI', 256, 137)

      const s = Math.min(410 / nmaxImg.width, 260 / nmaxImg.height)
      kCtx.drawImage(nmaxImg, 256 - (nmaxImg.width * s) / 2, 178, nmaxImg.width * s, nmaxImg.height * s)

      kCtx.fillStyle = '#0B0F17'
      kCtx.font = '700 38px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Yamaha NMAX Turbo', 256, 488)
      kCtx.fillStyle = '#0044FF'
      kCtx.font = '600 22px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Bonus Helmet & Priority Test Ride', 256, 526)

      // Big crisp QR Card
      kCtx.fillStyle = '#FFFFFF'
      kCtx.strokeStyle = '#DCE2EE'
      kCtx.lineWidth = 3
      kCtx.beginPath()
      kCtx.roundRect(140, 568, 232, 232, 20)
      kCtx.fill()
      kCtx.stroke()
      drawQrCanvas(kCtx, 160, 588, 192, '#0B0F17')

      kCtx.fillStyle = '#059669'
      kCtx.font = '600 20px "IBM Plex Mono", monospace'
      kCtx.fillText('SCAN → SIMPAN KE WA', 256, 846)
    }
  }

  paintKioskScreen(0)
  kTex.needsUpdate = true

  const kScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1.24, 2.24)),
    track(
      new THREE.MeshPhysicalMaterial({
        map: kTex,
        emissive: new THREE.Color('#FFFFFF'),
        emissiveMap: kTex,
        emissiveIntensity: 0.45,
        clearcoat: 1.0,
        roughness: 0.06,
      })
    )
  )
  kScreen.position.set(0, 1.66, 0.064)
  kioskGroup.add(kScreen)

  // Camera Viewpoint Presets
  const presets = [
    { pos: new THREE.Vector3(4.5, 3.15, 7.6), tgt: new THREE.Vector3(0.15, 1.32, 0) },
    { pos: new THREE.Vector3(1.15, 1.95, 4.1), tgt: new THREE.Vector3(2.42, 1.65, 0.65) },
    { pos: new THREE.Vector3(-2.1, 2.05, 4.6), tgt: new THREE.Vector3(-0.85, 1.15, -0.35) },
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
