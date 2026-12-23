import * as THREE from 'three/webgpu'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { LIGHT_MEDIA } from '../../assets/media'
import {
  createOakWoodTextures,
  createQrPrintTexture,
  loadImage,
} from '../studioEngine'

/**
 * Scene 02: Blender-style Scandinavian Oak Studio — 3 Physical Retail QR Touchpoints
 * TAG 01: Clear Bent Acrylic QR Table Standee + Matte Ceramic Coffee Cup
 * TAG 02: Hanging Showroom Mirror Hangtag on Woven Cobalt Cord (Grand Filano)
 * TAG 03: Anodized Aluminum Service Lounge Dock + Trade-In Smartphone (Mio M3 -> NMAX Turbo)
 */
export async function setupQrRetailScene({ scene, camera, controls }) {
  const disposables = []
  const track = (x) => {
    disposables.push(x)
    return x
  }

  // Camera framing
  camera.position.set(-2.35, 1.95, 4.95)
  controls.target.set(-2.1, 0.72, 0)
  controls.minDistance = 2.6
  controls.maxDistance = 10.5

  // Airy balanced studio 3-Point Lighting
  const hemi = new THREE.HemisphereLight('#F4F7FC', '#CFD8E6', 0.85)
  scene.add(hemi)

  const sunKey = new THREE.DirectionalLight('#FFF7EA', 1.85)
  sunKey.position.set(5.5, 7.5, 4.5)
  sunKey.castShadow = true
  sunKey.shadow.mapSize.set(1024, 1024)
  sunKey.shadow.bias = -0.0004
  scene.add(sunKey)

  const coolFill = new THREE.DirectionalLight('#C8DDFF', 0.72)
  coolFill.position.set(-5.0, 4.0, -3.0)
  scene.add(coolFill)

  // Warm Brushed Oak Tabletop
  const oak = createOakWoodTextures()
  track(oak.map)
  track(oak.roughnessMap)
  const tableGeo = track(new RoundedBoxGeometry(11.4, 0.36, 4.8, 4, 0.04))
  const tableMat = track(
    new THREE.MeshStandardMaterial({
      map: oak.map,
      roughnessMap: oak.roughnessMap,
      roughness: 0.72,
      metalness: 0.04,
    })
  )
  const table = new THREE.Mesh(tableGeo, tableMat)
  table.position.y = -0.18
  table.receiveShadow = true
  scene.add(table)

  // Subtle architectural white wall backdrop far behind
  const wallGeo = track(new THREE.PlaneGeometry(18, 9))
  const wallMat = track(
    new THREE.MeshStandardMaterial({ color: '#EEF1F6', roughness: 0.92, metalness: 0.0 })
  )
  const wall = new THREE.Mesh(wallGeo, wallMat)
  wall.position.set(0, 4.0, -2.5)
  wall.receiveShadow = true
  scene.add(wall)

  // =========================================================================
  // TAG 01 (x = -2.85): BENT CRYSTAL ACRYLIC QR TABLE STANDEE + COFFEE CUP
  // =========================================================================
  const standeeGroup = new THREE.Group()
  standeeGroup.position.set(-2.85, 0, 0.1)
  scene.add(standeeGroup)

  const acrylicMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#E8F2FF',
      transparent: true,
      opacity: 0.34,
      roughness: 0.05,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      reflectivity: 0.9,
      ior: 1.49,
    })
  )

  // Thick acrylic base slab
  const aBase = new THREE.Mesh(track(new RoundedBoxGeometry(1.38, 0.09, 0.76, 3, 0.02)), acrylicMat)
  aBase.position.set(0, 0.045, 0.16)
  aBase.castShadow = true
  standeeGroup.add(aBase)

  // Slightly reclined vertical acrylic panel
  const aPanelGroup = new THREE.Group()
  aPanelGroup.position.set(0, 0.07, -0.05)
  aPanelGroup.rotation.x = -0.18
  standeeGroup.add(aPanelGroup)

  const aPanel = new THREE.Mesh(track(new RoundedBoxGeometry(1.38, 1.78, 0.07, 3, 0.02)), acrylicMat)
  aPanel.position.y = 0.89
  aPanel.castShadow = true
  aPanelGroup.add(aPanel)

  // Crisp Printed Insert Card inside Acrylic
  const standeePrint = track(
    createQrPrintTexture({
      eyebrow: 'TOKO & KAFE MITRA',
      headline: 'Voucher Servis 50rb',
      subline: 'Scan langsung masuk WA',
      badge: 'DEALER RADIUS 1,2 KM',
      isHangtag: false,
    })
  )
  const printMat = track(
    new THREE.MeshPhysicalMaterial({
      map: standeePrint,
      roughness: 0.35,
      clearcoat: 0.25,
    })
  )
  const insertCard = new THREE.Mesh(track(new THREE.PlaneGeometry(1.24, 1.64)), printMat)
  insertCard.position.set(0, 0.89, 0.039)
  aPanelGroup.add(insertCard)

  // Animated Glowing Blue Scan Beam on Standee
  const scanBeamMat = track(
    new THREE.MeshBasicMaterial({ color: '#0044FF', transparent: true, opacity: 0.88 })
  )
  const scanBeam = new THREE.Mesh(track(new THREE.BoxGeometry(0.92, 0.022, 0.015)), scanBeamMat)
  scanBeam.position.set(0, 1.0, 0.052)
  aPanelGroup.add(scanBeam)

  // Minimalist Matte Ceramic Espresso Cup & Saucer (scale prop)
  const ceramicMat = track(
    new THREE.MeshPhysicalMaterial({ color: '#F2F0EC', roughness: 0.42, clearcoat: 0.35 })
  )
  const coffeeMat = track(
    new THREE.MeshPhysicalMaterial({ color: '#3E2518', roughness: 0.08, clearcoat: 1.0 })
  )
  const saucer = new THREE.Mesh(track(new THREE.CylinderGeometry(0.42, 0.34, 0.05, 32)), ceramicMat)
  saucer.position.set(-1.18, 0.025, 0.42)
  saucer.castShadow = true
  saucer.receiveShadow = true
  standeeGroup.add(saucer)
  const cup = new THREE.Mesh(track(new THREE.CylinderGeometry(0.24, 0.2, 0.36, 32)), ceramicMat)
  cup.position.set(-1.18, 0.23, 0.42)
  cup.castShadow = true
  standeeGroup.add(cup)
  const espresso = new THREE.Mesh(track(new THREE.CylinderGeometry(0.21, 0.21, 0.02, 24)), coffeeMat)
  espresso.position.set(-1.18, 0.38, 0.42)
  standeeGroup.add(espresso)

  // =========================================================================
  // TAG 02 (x = 0): HANGING SHOWROOM MIRROR HANGTAG (GRAND FILANO)
  // =========================================================================
  const hangStandGroup = new THREE.Group()
  hangStandGroup.position.set(0, 0, 0)
  scene.add(hangStandGroup)

  const chromeMat = track(
    new THREE.MeshStandardMaterial({ color: '#D2DAE6', metalness: 0.94, roughness: 0.16 })
  )
  const baseDisc = new THREE.Mesh(track(new THREE.CylinderGeometry(0.55, 0.6, 0.07, 40)), chromeMat)
  baseDisc.position.set(-0.55, 0.035, -0.35)
  baseDisc.castShadow = true
  hangStandGroup.add(baseDisc)

  const pole = new THREE.Mesh(track(new THREE.CylinderGeometry(0.032, 0.032, 2.55, 20)), chromeMat)
  pole.position.set(-0.55, 1.3, -0.35)
  pole.castShadow = true
  hangStandGroup.add(pole)

  const crossBar = new THREE.Mesh(track(new THREE.CylinderGeometry(0.026, 0.026, 1.15, 20)), chromeMat)
  crossBar.rotation.z = Math.PI / 2
  crossBar.position.set(0, 2.48, -0.35)
  crossBar.castShadow = true
  hangStandGroup.add(crossBar)

  // Swinging Hangtag Pivot
  const tagPivot = new THREE.Group()
  tagPivot.position.set(0.18, 2.48, -0.35)
  hangStandGroup.add(tagPivot)

  const cordMat = track(new THREE.MeshStandardMaterial({ color: '#0044FF', roughness: 0.7 }))
  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0.04),
    new THREE.Vector3(0.02, -0.32, 0.02),
    new THREE.Vector3(0, -0.58, 0),
  ])
  const cord = new THREE.Mesh(track(new THREE.TubeGeometry(cordCurve, 16, 0.016, 8, false)), cordMat)
  tagPivot.add(cord)

  const tagTex = track(
    createQrPrintTexture({
      eyebrow: 'HANGTAG SPION UNIT',
      headline: 'Grand Filano Hybrid',
      subline: 'Cek warna ready & cicilan',
      badge: 'MULAI RP 1,08 JT / BLN',
      isHangtag: true,
    })
  )
  const tagEdgeMat = track(new THREE.MeshStandardMaterial({ color: '#0044FF', roughness: 0.35 }))
  const tagFaceMat = track(
    new THREE.MeshPhysicalMaterial({ map: tagTex, roughness: 0.32, clearcoat: 0.45 })
  )
  const tagBody = new THREE.Mesh(track(new RoundedBoxGeometry(1.12, 1.66, 0.055, 4, 0.05)), tagEdgeMat)
  tagBody.position.set(0, -1.34, 0)
  tagBody.castShadow = true
  tagPivot.add(tagBody)

  const tagFront = new THREE.Mesh(track(new THREE.PlaneGeometry(1.06, 1.6)), tagFaceMat)
  tagFront.position.set(0, -1.34, 0.03)
  tagPivot.add(tagFront)
  const tagBack = new THREE.Mesh(track(new THREE.PlaneGeometry(1.06, 1.6)), tagFaceMat)
  tagBack.rotation.y = Math.PI
  tagBack.position.set(0, -1.34, -0.03)
  tagPivot.add(tagBack)

  // =========================================================================
  // TAG 03 (x = +2.85): SERVICE LOUNGE DOCK + TRADE-IN SMARTPHONE
  // =========================================================================
  const dockGroup = new THREE.Group()
  dockGroup.position.set(2.85, 0, 0.1)
  scene.add(dockGroup)

  const alumMat = track(
    new THREE.MeshStandardMaterial({ color: '#272E3D', metalness: 0.85, roughness: 0.28 })
  )
  const dockBase = new THREE.Mesh(track(new RoundedBoxGeometry(1.15, 0.1, 0.88, 3, 0.03)), alumMat)
  dockBase.position.y = 0.05
  dockBase.castShadow = true
  dockGroup.add(dockBase)

  const dockBack = new THREE.Mesh(track(new RoundedBoxGeometry(0.8, 0.85, 0.08, 3, 0.03)), alumMat)
  dockBack.position.set(0, 0.46, -0.22)
  dockBack.rotation.x = -0.24
  dockGroup.add(dockBack)

  // Live Smartphone UI: Trade-In Mio M3 2021 -> NMAX Turbo
  const nmaxImg = await loadImage(LIGHT_MEDIA.nmaxLight)
  const pCanvas = document.createElement('canvas')
  pCanvas.width = 512
  pCanvas.height = 960
  const pCtx = pCanvas.getContext('2d')

  pCtx.fillStyle = '#0B0F17'
  pCtx.fillRect(0, 0, 512, 960)
  pCtx.fillStyle = '#0044FF'
  pCtx.fillRect(0, 0, 512, 18)

  pCtx.textAlign = 'center'
  pCtx.fillStyle = '#93C5FD'
  pCtx.font = '600 20px "IBM Plex Mono", monospace'
  pCtx.fillText('QR RUANG TUNGGU SERVIS', 256, 78)
  pCtx.fillStyle = '#FFFFFF'
  pCtx.font = '700 34px "Instrument Sans", Inter, sans-serif'
  pCtx.fillText('Estimasi Trade-In', 256, 128)

  // Old bike card
  pCtx.fillStyle = '#1E293B'
  pCtx.beginPath()
  pCtx.roundRect(34, 168, 444, 140, 24)
  pCtx.fill()
  pCtx.textAlign = 'left'
  pCtx.fillStyle = '#94A3B8'
  pCtx.font = '600 18px "IBM Plex Mono", monospace'
  pCtx.fillText('MOTOR LAMA', 64, 212)
  pCtx.fillStyle = '#FFFFFF'
  pCtx.font = '700 30px "Instrument Sans", Inter, sans-serif'
  pCtx.fillText('Yamaha Mio M3 2021', 64, 254)
  pCtx.fillStyle = '#60A5FA'
  pCtx.font = '700 28px "IBM Plex Mono", monospace'
  pCtx.fillText('Est. Rp 11,5 Jt', 64, 290)

  // Target upgrade NMAX Turbo card
  pCtx.fillStyle = '#FFFFFF'
  pCtx.beginPath()
  pCtx.roundRect(34, 340, 444, 430, 28)
  pCtx.fill()
  const ns = Math.min(390 / nmaxImg.width, 250 / nmaxImg.height)
  pCtx.drawImage(
    nmaxImg,
    256 - (nmaxImg.width * ns) / 2,
    370 + (250 - nmaxImg.height * ns) / 2,
    nmaxImg.width * ns,
    nmaxImg.height * ns
  )
  pCtx.textAlign = 'center'
  pCtx.fillStyle = '#0B0F17'
  pCtx.font = '700 34px "Instrument Sans", Inter, sans-serif'
  pCtx.fillText('Yamaha NMAX Turbo', 256, 680)
  pCtx.fillStyle = '#0044FF'
  pCtx.font = '600 22px "IBM Plex Mono", monospace'
  pCtx.fillText('DP Setelah Potong: Rp 2,0 Jt', 256, 724)

  // Action button
  pCtx.fillStyle = '#0044FF'
  pCtx.beginPath()
  pCtx.roundRect(34, 804, 444, 86, 22)
  pCtx.fill()
  pCtx.fillStyle = '#FFFFFF'
  pCtx.font = '700 26px "Instrument Sans", Inter, sans-serif'
  pCtx.fillText('Jadwalkan Test Ride ✓', 256, 856)

  const phoneTex = track(new THREE.CanvasTexture(pCanvas))
  phoneTex.colorSpace = THREE.SRGBColorSpace
  phoneTex.anisotropy = 4

  const dockPhoneGroup = new THREE.Group()
  dockPhoneGroup.position.set(0, 1.04, 0.04)
  dockPhoneGroup.rotation.x = -0.24
  dockGroup.add(dockPhoneGroup)

  const dPhoneBody = new THREE.Mesh(
    track(new RoundedBoxGeometry(1.06, 1.98, 0.11, 5, 0.12)),
    alumMat
  )
  dPhoneBody.castShadow = true
  dockPhoneGroup.add(dPhoneBody)

  const dScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(0.96, 1.84)),
    track(
      new THREE.MeshPhysicalMaterial({
        map: phoneTex,
        emissive: new THREE.Color('#FFFFFF'),
        emissiveMap: phoneTex,
        emissiveIntensity: 0.42,
        clearcoat: 1.0,
        roughness: 0.08,
      })
    )
  )
  dScreen.position.z = 0.058
  dockPhoneGroup.add(dScreen)

  // Smooth Camera Fly-To Presets
  const presets = [
    { pos: new THREE.Vector3(-2.55, 1.72, 4.15), tgt: new THREE.Vector3(-2.85, 0.78, 0.1) },
    { pos: new THREE.Vector3(0.55, 1.7, 3.85), tgt: new THREE.Vector3(0.05, 1.15, -0.3) },
    { pos: new THREE.Vector3(2.55, 1.75, 4.1), tgt: new THREE.Vector3(2.85, 0.92, 0.05) },
  ]
  let activePreset = presets[0]
  let lerping = false

  function onParamChange(tagIdx) {
    if (typeof tagIdx !== 'number' || !presets[tagIdx]) return
    activePreset = presets[tagIdx]
    lerping = true
  }

  function update(elapsed, dt, isDragging) {
    if (isDragging) lerping = false
    if (lerping) {
      camera.position.lerp(activePreset.pos, Math.min(1, dt * 3.8))
      controls.target.lerp(activePreset.tgt, Math.min(1, dt * 3.8))
      if (camera.position.distanceTo(activePreset.pos) < 0.03) {
        lerping = false
      }
    }

    // Gentle laser scan beam sweeping acrylic standee QR
    scanBeam.position.y = 1.0 + Math.sin(elapsed * 2.6) * 0.42

    // Natural pendulum breeze swing on hanging showroom mirror hangtag
    tagPivot.rotation.z = Math.sin(elapsed * 1.15) * 0.045
    tagPivot.rotation.y = Math.sin(elapsed * 0.6) * 0.12
  }

  function dispose() {
    disposables.forEach((d) => d?.dispose?.())
  }

  return { update, onParamChange, dispose }
}
