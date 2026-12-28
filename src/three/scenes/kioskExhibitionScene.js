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

  camera.position.set(1.55, 2.75, 9.2)
  controls.target.set(0.22, 1.56, -0.05)
  controls.minDistance = 2.8
  controls.maxDistance = 13.5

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

  // Load real authentic Yamaha photos + official SEKAR main host portrait
  const [filanoImg, nmaxImg, sekarImg] = await Promise.all([
    loadImage(LIGHT_MEDIA.filanoLight),
    loadImage(LIGHT_MEDIA.nmaxLight),
    loadImage(LIGHT_MEDIA.sekar),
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

  // ================= MOUNTED AI VISION CCTV CAMERA ASSEMBLY =================
  // Sleek anodized aluminum mast rising cleanly behind the 55" kiosk top bezel
  const mountMat = track(
    new THREE.MeshStandardMaterial({ color: '#181E2B', metalness: 0.9, roughness: 0.24 })
  )
  const accentChromeMat = track(
    new THREE.MeshStandardMaterial({ color: '#94A3B8', metalness: 0.92, roughness: 0.2 })
  )

  const cctvMast = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.032, 0.038, 0.62, 16)),
    mountMat
  )
  cctvMast.position.set(0, 3.06, -0.05)
  cctvMast.castShadow = true
  kioskGroup.add(cctvMast)

  const cctvArm = new THREE.Mesh(
    track(new RoundedBoxGeometry(0.09, 0.07, 0.34, 2, 0.015)),
    mountMat
  )
  cctvArm.position.set(0, 3.34, 0.1)
  kioskGroup.add(cctvArm)

  // Camera swivel head tilted slightly down toward booth aisle
  const camHead = new THREE.Group()
  camHead.position.set(0, 3.32, 0.26)
  camHead.rotation.x = 0.48
  kioskGroup.add(camHead)

  const camBody = new THREE.Mesh(
    track(new RoundedBoxGeometry(0.24, 0.16, 0.36, 4, 0.04)),
    track(
      new THREE.MeshPhysicalMaterial({
        color: '#F1F5F9',
        roughness: 0.28,
        metalness: 0.12,
        clearcoat: 0.6,
      })
    )
  )
  camBody.castShadow = true
  camHead.add(camBody)

  const camHood = new THREE.Mesh(
    track(new RoundedBoxGeometry(0.26, 0.045, 0.14, 2, 0.012)),
    mountMat
  )
  camHood.position.set(0, 0.085, 0.18)
  camHead.add(camHood)

  const lensRing = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.064, 0.068, 0.06, 24)),
    accentChromeMat
  )
  lensRing.rotation.x = Math.PI / 2
  lensRing.position.set(0, -0.005, 0.19)
  camHead.add(lensRing)

  const lensGlass = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.046, 0.046, 0.07, 24)),
    track(
      new THREE.MeshPhysicalMaterial({
        color: '#06152B',
        roughness: 0.05,
        metalness: 0.2,
        clearcoat: 1.0,
      })
    )
  )
  lensGlass.rotation.x = Math.PI / 2
  lensGlass.position.set(0, -0.005, 0.195)
  camHead.add(lensGlass)

  // Glowing live ML recording indicator LED
  const statusLedMat = track(new THREE.MeshBasicMaterial({ color: '#10B981' }))
  const statusLed = new THREE.Mesh(track(new THREE.SphereGeometry(0.016, 12, 12)), statusLedMat)
  statusLed.position.set(0.082, 0.036, 0.184)
  camHead.add(statusLed)

  // Subtle translucent AI Computer Vision Field-of-View Cone (architectural Keynote style)
  const coneLen = 4.4
  const fovConeGeo = track(new THREE.ConeGeometry(1.85, coneLen, 32, 1, true))
  // Move cone apex to camera lens origin pointing along +Z after rotation
  fovConeGeo.translate(0, -coneLen / 2, 0)
  fovConeGeo.rotateX(-Math.PI / 2)
  const fovConeMat = track(
    new THREE.MeshBasicMaterial({
      color: '#38BDF8',
      transparent: true,
      opacity: 0.075,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  )
  const fovCone = new THREE.Mesh(fovConeGeo, fovConeMat)
  fovCone.position.set(0, -0.01, 0.22)
  camHead.add(fovCone)

  // Subtle glowing floor counting rings (ML visitor tracking zones on the exhibition deck)
  const trackingRings = []
  const ringCoords = [
    { x: -1.15, z: 1.18, scale: 0.95, phase: 0 },
    { x: 0.85, z: 1.28, scale: 1.1, phase: 1.8 },
    { x: 1.98, z: 1.56, scale: 0.92, phase: 3.4 },
  ]
  ringCoords.forEach((rc) => {
    const rGroup = new THREE.Group()
    rGroup.position.set(rc.x, 0.228, rc.z)
    rGroup.rotation.x = -Math.PI / 2

    const outerMat = track(
      new THREE.MeshBasicMaterial({
        color: '#38BDF8',
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    )
    const outer = new THREE.Mesh(track(new THREE.RingGeometry(0.32, 0.36, 40)), outerMat)
    rGroup.add(outer)

    const innerMat = track(
      new THREE.MeshBasicMaterial({
        color: '#0052FF',
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    )
    const inner = new THREE.Mesh(track(new THREE.CircleGeometry(0.32, 40)), innerMat)
    rGroup.add(inner)

    scene.add(rGroup)
    trackingRings.push({ outer, outerMat, baseScale: rc.scale, phase: rc.phase })
  })

  // Helper: cover-fit rounded image with top bias so SEKAR's face, YAMAHA logo & nameplate stay sharp
  function drawCoverRoundedImage(ctx, img, x, y, w, h, r, topBias = 0.08) {
    ctx.save()
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, r)
    ctx.clip()
    const imgRatio = img.width / img.height
    const boxRatio = w / h
    let sx = 0
    let sy = 0
    let sw = img.width
    let sh = img.height
    if (imgRatio > boxRatio) {
      sw = img.height * boxRatio
      sx = (img.width - sw) / 2
    } else {
      sh = img.width / boxRatio
      sy = (img.height - sh) * topBias
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h)
    ctx.restore()
  }

  // Live High-Res Kiosk Screen CanvasTexture — SEKAR AS MAIN STAR ("PEMERAN UTAMA") + ML Bar
  const kCanvas = document.createElement('canvas')
  kCanvas.width = 512
  kCanvas.height = 920
  const kCtx = kCanvas.getContext('2d')
  const kTex = track(new THREE.CanvasTexture(kCanvas))
  kTex.colorSpace = THREE.SRGBColorSpace
  kTex.anisotropy = 4

  function drawMlFooterBar(visitorCount, interactCount) {
    kCtx.fillStyle = 'rgba(15, 23, 42, 0.96)'
    kCtx.strokeStyle = 'rgba(56, 189, 248, 0.48)'
    kCtx.lineWidth = 2
    kCtx.beginPath()
    kCtx.roundRect(30, 842, 452, 52, 14)
    kCtx.fill()
    kCtx.stroke()

    kCtx.fillStyle = '#10B981'
    kCtx.beginPath()
    kCtx.arc(54, 868, 7, 0, Math.PI * 2)
    kCtx.fill()

    kCtx.textAlign = 'left'
    kCtx.fillStyle = '#E2E8F0'
    kCtx.font = '600 17px "IBM Plex Mono", monospace'
    kCtx.fillText(`CCTV ML · ${visitorCount} Visit · ${interactCount} Lead`, 72, 874)
  }

  function paintKioskScreen(sceneMode) {
    kCtx.fillStyle = '#0A101D'
    kCtx.fillRect(0, 0, 512, 920)
    kCtx.fillStyle = '#0044FF'
    kCtx.fillRect(0, 0, 512, 14)

    kCtx.textAlign = 'left'
    kCtx.fillStyle = '#FFFFFF'
    kCtx.font = '700 22px "Instrument Sans", Inter, sans-serif'
    kCtx.fillText('SEKAR KIOSK 55"', 32, 56)
    kCtx.textAlign = 'right'
    kCtx.fillStyle = '#38BDF8'
    kCtx.font = '600 16px "IBM Plex Mono", monospace'
    kCtx.fillText('STANDARD EVENT', 480, 54)

    if (sceneMode === 0) {
      // SCENE 0: SEKAR AS THE UNMISTAKABLE MAIN HOST / STAR
      drawCoverRoundedImage(kCtx, sekarImg, 36, 82, 440, 468, 28, 0.04)

      // Subtle bottom gradient inside SEKAR portrait card
      const grad = kCtx.createLinearGradient(0, 390, 0, 550)
      grad.addColorStop(0, 'rgba(7,10,18,0)')
      grad.addColorStop(1, 'rgba(7,10,18,0.88)')
      kCtx.fillStyle = grad
      kCtx.beginPath()
      kCtx.roundRect(36, 390, 440, 160, [0, 0, 28, 28])
      kCtx.fill()

      // Live host pill top-left on portrait
      kCtx.fillStyle = 'rgba(7, 10, 18, 0.84)'
      kCtx.beginPath()
      kCtx.roundRect(56, 102, 184, 38, 19)
      kCtx.fill()
      kCtx.fillStyle = '#10B981'
      kCtx.beginPath()
      kCtx.arc(76, 121, 6, 0, Math.PI * 2)
      kCtx.fill()
      kCtx.textAlign = 'left'
      kCtx.fillStyle = '#F8FAFC'
      kCtx.font = '600 15px "IBM Plex Mono", monospace'
      kCtx.fillText('SEKAR · LIVE HOST', 90, 126)

      // Greeting overlaid nicely at bottom of hero portrait
      kCtx.textAlign = 'left'
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 36px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Halo! Saya SEKAR', 60, 502)
      kCtx.fillStyle = '#93C5FD'
      kCtx.font = '500 20px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Pemeran Utama · Asisten Yamaha', 60, 532)

      kCtx.textAlign = 'center'
      kCtx.fillStyle = '#E2E8F0'
      kCtx.font = '600 26px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Temukan Motor Yamaha Idealmu', 256, 608)
      kCtx.fillStyle = '#94A3B8'
      kCtx.font = '500 19px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Dipandu langsung dalam 30 detik', 256, 642)

      kCtx.fillStyle = '#0044FF'
      kCtx.beginPath()
      kCtx.roundRect(48, 682, 416, 98, 24)
      kCtx.fill()
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 30px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Mulai Bicara dengan SEKAR →', 256, 740)

      kCtx.fillStyle = '#60A5FA'
      kCtx.font = '500 17px "IBM Plex Mono", monospace'
      kCtx.fillText('TOUCHSCREEN · VOICE · QR VOUCHER', 256, 814)
      drawMlFooterBar(428, 186)
    } else if (sceneMode === 1) {
      // SCENE 1: SEKAR HOST HEADER + INTERACTIVE CHOICE
      kCtx.fillStyle = '#131D32'
      kCtx.strokeStyle = 'rgba(147,197,253,0.35)'
      kCtx.lineWidth = 2
      kCtx.beginPath()
      kCtx.roundRect(36, 86, 440, 118, 22)
      kCtx.fill()
      kCtx.stroke()
      drawCoverRoundedImage(kCtx, sekarImg, 54, 102, 86, 86, 43, 0.06)
      kCtx.textAlign = 'left'
      kCtx.fillStyle = '#60A5FA'
      kCtx.font = '600 16px "IBM Plex Mono", monospace'
      kCtx.fillText('LANGKAH 01 / 02', 162, 134)
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 28px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Pilih Gaya Berkendara', 162, 170)

      // Option 1
      kCtx.fillStyle = '#182235'
      kCtx.strokeStyle = '#334155'
      kCtx.lineWidth = 3
      kCtx.beginPath()
      kCtx.roundRect(36, 240, 440, 182, 24)
      kCtx.fill()
      kCtx.stroke()
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 32px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Stylish City Ride', 68, 314)
      kCtx.fillStyle = '#94A3B8'
      kCtx.font = '500 22px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Yamaha Grand Filano Hybrid', 68, 358)

      // Option 2 (Active selected by touch)
      kCtx.fillStyle = '#0044FF'
      kCtx.beginPath()
      kCtx.roundRect(36, 456, 440, 182, 24)
      kCtx.fill()
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 32px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Maxi Touring Comfort', 68, 530)
      kCtx.fillStyle = '#DBEAFE'
      kCtx.font = '500 22px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Yamaha NMAX Turbo Tech MAX', 68, 574)

      kCtx.strokeStyle = 'rgba(255,255,255,0.9)'
      kCtx.lineWidth = 6
      kCtx.beginPath()
      kCtx.arc(412, 546, 36, 0, Math.PI * 2)
      kCtx.stroke()

      kCtx.fillStyle = '#131D32'
      kCtx.beginPath()
      kCtx.roundRect(36, 682, 440, 118, 22)
      kCtx.fill()
      kCtx.textAlign = 'center'
      kCtx.fillStyle = '#93C5FD'
      kCtx.font = '600 18px "IBM Plex Mono", monospace'
      kCtx.fillText('AVG DWELL TIME · 2m 14d', 256, 730)
      kCtx.fillStyle = '#CBD5E1'
      kCtx.font = '500 19px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Kamera CCTV ML merekam minat real-time', 256, 766)
      drawMlFooterBar(431, 186)
    } else {
      // SCENE 2: MATCH + SEKAR RECOMMENDATION + QR + DB SYNC
      kCtx.fillStyle = '#0044FF'
      kCtx.beginPath()
      kCtx.roundRect(106, 86, 300, 44, 22)
      kCtx.fill()
      kCtx.textAlign = 'center'
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '600 18px "IBM Plex Mono", monospace'
      kCtx.fillText('98% MATCH · MAXI', 256, 114)

      kCtx.fillStyle = '#FFFFFF'
      kCtx.beginPath()
      kCtx.roundRect(42, 148, 428, 250, 22)
      kCtx.fill()
      const s = Math.min(398 / nmaxImg.width, 220 / nmaxImg.height)
      kCtx.drawImage(nmaxImg, 256 - (nmaxImg.width * s) / 2, 162, nmaxImg.width * s, nmaxImg.height * s)

      // Small SEKAR host endorsement row
      drawCoverRoundedImage(kCtx, sekarImg, 44, 418, 62, 62, 31, 0.05)
      kCtx.textAlign = 'left'
      kCtx.fillStyle = '#FFFFFF'
      kCtx.font = '700 30px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Yamaha NMAX Turbo', 124, 448)
      kCtx.fillStyle = '#93C5FD'
      kCtx.font = '500 18px "Instrument Sans", Inter, sans-serif'
      kCtx.fillText('Pilihan SEKAR · Bonus Test Ride', 124, 476)

      kCtx.fillStyle = '#FFFFFF'
      kCtx.beginPath()
      kCtx.roundRect(142, 514, 228, 228, 20)
      kCtx.fill()
      drawQrCanvas(kCtx, 160, 532, 192, '#0B0F17')

      kCtx.textAlign = 'center'
      kCtx.fillStyle = '#6EE7B7'
      kCtx.font = '600 19px "IBM Plex Mono", monospace'
      kCtx.fillText('SCAN QR · LEAD #187 SYNC ✓', 256, 788)
      drawMlFooterBar(434, 187)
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
    // CAM 01: Standard Event Booth Overview (WALL + PLINTHS + KIOSK SEKAR + CCTV + CONE)
    { pos: new THREE.Vector3(1.55, 2.75, 9.2), tgt: new THREE.Vector3(0.22, 1.56, -0.05) },
    // CAM 02: SEKAR Main Host Close-Up on 55" Kiosk + Complete Top CCTV Camera
    { pos: new THREE.Vector3(1.28, 2.38, 5.45), tgt: new THREE.Vector3(2.62, 2.02, 0.62) },
    // CAM 03: CCTV AI Vision Camera, Forward Cone & Floor ML Counting Zone
    { pos: new THREE.Vector3(0.15, 3.85, 6.85), tgt: new THREE.Vector3(1.55, 1.95, 0.72) },
  ]
  let activePreset = presets[0]
  let lerping = false
  let lastSceneMode = 0

  function onParamChange(idx) {
    if (typeof idx !== 'number' || !presets[idx]) return
    activePreset = presets[idx]
    lerping = true
    if (idx === 1 && lastSceneMode !== 0) {
      paintKioskScreen(0)
      kTex.needsUpdate = true
      lastSceneMode = 0
    }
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

    // Gentle pulse on CCTV live LED, subtle forward FOV cone & crisp ML floor counting rings
    const ledPulse = 0.55 + 0.45 * Math.sin(elapsed * 4.2)
    statusLedMat.color.setHex(ledPulse > 0.35 ? 0x10b981 : 0x047857)
    fovConeMat.opacity = 0.08 + 0.038 * Math.sin(elapsed * 1.9)
    trackingRings.forEach((r) => {
      const wave = 0.92 + 0.14 * Math.sin(elapsed * 2.2 + r.phase)
      r.outer.scale.setScalar(r.baseScale * wave)
      r.outerMat.opacity = 0.52 + 0.28 * (1 - Math.abs(Math.sin(elapsed * 1.1 + r.phase)))
    })

    const mode = Math.floor(elapsed / 3.8) % 3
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
