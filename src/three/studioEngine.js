import * as THREE from 'three/webgpu'

/**
 * Shared procedural PBR CanvasTexture library & authentic image loaders
 * for Blender-realistic Three.js WebGPU studio dioramas.
 */

export const QR_MATRIX = [
  '1111101011111',
  '1000100110001',
  '1010101010101',
  '1000101110001',
  '1111100111111',
  '0000001000000',
  '1011011011010',
  '0100101100101',
  '1111101010110',
  '1000100101001',
  '1010101110111',
  '1000101001010',
  '1111100110101',
]

export function drawQrCanvas(ctx, x, y, size, color = '#0B0F17') {
  const n = QR_MATRIX.length
  const cell = size / n
  ctx.fillStyle = color
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (QR_MATRIX[r][c] === '1') {
        ctx.beginPath()
        ctx.roundRect(x + c * cell + 0.5, y + r * cell + 0.5, cell - 1, cell - 1, 2)
        ctx.fill()
      }
    }
  }
}

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export function makeImageTexture(img) {
  const tex = new THREE.Texture(img)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  tex.needsUpdate = true
  return tex
}

/**
 * Procedural Warm Brushed Oak Wood PBR Set (Albedo + Roughness)
 */
export function createOakWoodTextures() {
  const size = 512
  const colCanvas = document.createElement('canvas')
  colCanvas.width = size
  colCanvas.height = size
  const cCtx = colCanvas.getContext('2d')

  const rCanvas = document.createElement('canvas')
  rCanvas.width = size
  rCanvas.height = size
  const rCtx = rCanvas.getContext('2d')

  cCtx.fillStyle = '#C9AC8B'
  cCtx.fillRect(0, 0, size, size)
  rCtx.fillStyle = '#9C9C9C'
  rCtx.fillRect(0, 0, size, size)

  // Subtle plank seams
  const plankCount = 4
  const plankH = size / plankCount
  for (let p = 0; p < plankCount; p++) {
    const shade = (p % 2 === 0 ? 1 : -1) * 7
    cCtx.fillStyle = `rgb(${202 + shade}, ${172 + shade}, ${138 + shade})`
    cCtx.fillRect(0, p * plankH, size, plankH)

    // Fine organic grain lines
    for (let i = 0; i < 65; i++) {
      const y = p * plankH + (i / 65) * plankH
      const wave = Math.sin(i * 0.65 + p * 2.3) * 2.5
      const alpha = 0.04 + (i % 5) * 0.015
      cCtx.strokeStyle = i % 3 === 0 ? `rgba(115, 82, 50, ${alpha})` : `rgba(232, 212, 186, ${alpha})`
      cCtx.lineWidth = 1 + (i % 3) * 0.6
      cCtx.beginPath()
      cCtx.moveTo(0, y)
      cCtx.bezierCurveTo(size * 0.3, y + wave, size * 0.7, y - wave, size, y)
      cCtx.stroke()

      rCtx.strokeStyle = i % 2 === 0 ? 'rgba(190,190,190,0.16)' : 'rgba(110,110,110,0.16)'
      rCtx.lineWidth = 1.2
      rCtx.beginPath()
      rCtx.moveTo(0, y)
      rCtx.lineTo(size, y)
      rCtx.stroke()
    }

    // Subtle recessed plank joint
    cCtx.fillStyle = 'rgba(78, 54, 34, 0.22)'
    cCtx.fillRect(0, p * plankH, size, 1.5)
    rCtx.fillStyle = 'rgba(235, 235, 235, 0.6)'
    rCtx.fillRect(0, p * plankH, size, 1.5)
  }

  const map = new THREE.CanvasTexture(colCanvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.repeat.set(2.2, 2.2)

  const roughnessMap = new THREE.CanvasTexture(rCanvas)
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping
  roughnessMap.repeat.set(2.2, 2.2)

  return { map, roughnessMap }
}

/**
 * Subtle Architectural Dark Slate/Micro-Concrete Floor Texture
 */
export function createObsidianFloorTexture() {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#0F1420'
  ctx.fillRect(0, 0, size, size)

  // Very subtle architectural stone grid + fine micro noise
  for (let i = 0; i < 4200; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1
    const y = (Math.sin(i * 78.233) * 43758.5453) % 1
    const px = Math.abs(x) * size
    const py = Math.abs(y) * size
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.018)' : 'rgba(0,0,0,0.08)'
    ctx.fillRect(px, py, 2, 2)
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.045)'
  ctx.lineWidth = 1.5
  ctx.strokeRect(0, 0, size, size)
  ctx.beginPath()
  ctx.moveTo(size / 2, 0)
  ctx.lineTo(size / 2, size)
  ctx.moveTo(0, size / 2)
  ctx.lineTo(size, size / 2)
  ctx.stroke()

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(4, 4)
  return tex
}

/**
 * Create Matte-White & Cobalt Printed NFC Card Texture
 */
export function createNfcCardTexture() {
  const w = 512
  const h = 768
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#FBFBFD'
  ctx.fillRect(0, 0, w, h)

  // Signature cobalt top header band
  ctx.fillStyle = '#0044FF'
  ctx.fillRect(0, 0, w, 34)

  // Subtle metallic hairline frame
  ctx.strokeStyle = '#DCE2EE'
  ctx.lineWidth = 4
  ctx.strokeRect(20, 56, w - 40, h - 76)

  // Lanyard slot visual at top
  ctx.fillStyle = '#E2E8F0'
  ctx.beginPath()
  ctx.roundRect(w / 2 - 48, 66, 96, 22, 11)
  ctx.fill()

  // Crisp NFC wave emblem
  const cx = w / 2
  const cy = 278
  ctx.fillStyle = '#EFF4FF'
  ctx.beginPath()
  ctx.roundRect(cx - 72, cy - 72, 144, 144, 34)
  ctx.fill()

  ctx.strokeStyle = '#0044FF'
  ctx.lineWidth = 9
  ctx.lineCap = 'round'
  for (let i = 0; i < 3; i++) {
    const r = 22 + i * 18
    ctx.beginPath()
    ctx.arc(cx - 18, cy, r, -0.75, 0.75)
    ctx.stroke()
  }

  // Brand typography
  ctx.textAlign = 'center'
  ctx.fillStyle = '#0B0F17'
  ctx.font = '700 68px "Instrument Sans", Inter, sans-serif'
  ctx.fillText('SEKAR AI', cx, 445)

  ctx.fillStyle = '#0044FF'
  ctx.font = '600 21px "IBM Plex Mono", monospace'
  ctx.fillText('MOBILE AMBASSADOR', cx, 492)

  // Divider
  ctx.strokeStyle = '#CBD5E1'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(86, 558)
  ctx.lineTo(w - 86, 558)
  ctx.stroke()

  ctx.fillStyle = '#0B0F17'
  ctx.font = '600 28px "Instrument Sans", Inter, sans-serif'
  ctx.fillText('Tap to Meet Yamaha', cx, 616)

  ctx.fillStyle = '#64748B'
  ctx.font = '500 20px "IBM Plex Mono", monospace'
  ctx.fillText('NFC · iOS & ANDROID', cx, 658)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

/**
 * Create Crisp QR Print Texture (used for Acrylic Standee & Mirror Hangtag)
 */
export function createQrPrintTexture({ eyebrow, headline, subline, badge, isHangtag = false }) {
  const w = 512
  const h = isHangtag ? 768 : 680
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, w, h)

  // Cobalt accent strip
  ctx.fillStyle = '#0044FF'
  ctx.fillRect(0, 0, w, 28)

  if (isHangtag) {
    ctx.fillStyle = '#E2E8F0'
    ctx.beginPath()
    ctx.arc(w / 2, 72, 20, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#94A3B8'
    ctx.lineWidth = 3
    ctx.stroke()
  }

  const topOffset = isHangtag ? 132 : 84
  ctx.textAlign = 'center'
  ctx.fillStyle = '#0044FF'
  ctx.font = '600 20px "IBM Plex Mono", monospace'
  ctx.fillText(eyebrow, w / 2, topOffset)

  // Crisp QR frame
  const qrSize = 276
  const qrX = (w - qrSize) / 2
  const qrY = topOffset + 32
  ctx.fillStyle = '#F8FAFC'
  ctx.strokeStyle = '#DCE2EE'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(qrX - 18, qrY - 18, qrSize + 36, qrSize + 36, 22)
  ctx.fill()
  ctx.stroke()

  drawQrCanvas(ctx, qrX, qrY, qrSize, '#0B0F17')

  // Corner viewfinder accents
  ctx.strokeStyle = '#0044FF'
  ctx.lineWidth = 6
  const bLen = 28
  const bx0 = qrX - 10
  const by0 = qrY - 10
  const bx1 = qrX + qrSize + 10
  const by1 = qrY + qrSize + 10
  ctx.beginPath()
  ctx.moveTo(bx0, by0 + bLen); ctx.lineTo(bx0, by0); ctx.lineTo(bx0 + bLen, by0)
  ctx.moveTo(bx1 - bLen, by0); ctx.lineTo(bx1, by0); ctx.lineTo(bx1, by0 + bLen)
  ctx.moveTo(bx0, by1 - bLen); ctx.lineTo(bx0, by1); ctx.lineTo(bx0 + bLen, by1)
  ctx.moveTo(bx1 - bLen, by1); ctx.lineTo(bx1, by1); ctx.lineTo(bx1, by1 - bLen)
  ctx.stroke()

  ctx.fillStyle = '#0B0F17'
  ctx.font = '700 32px "Instrument Sans", Inter, sans-serif'
  ctx.fillText(headline, w / 2, qrY + qrSize + 72)

  ctx.fillStyle = '#475569'
  ctx.font = '500 21px "Instrument Sans", Inter, sans-serif'
  ctx.fillText(subline, w / 2, qrY + qrSize + 110)

  // Bottom cobalt pill badge
  ctx.fillStyle = '#0B0F17'
  ctx.beginPath()
  ctx.roundRect(w / 2 - 148, h - 86, 296, 48, 24)
  ctx.fill()
  ctx.fillStyle = '#93C5FD'
  ctx.font = '600 18px "IBM Plex Mono", monospace'
  ctx.fillText(badge, w / 2, h - 55)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

/**
 * Create Crisp Backlit Museum Wall Sign Texture ("YAMAHA")
 */
export function createYamahaWallTexture() {
  const w = 1024
  const h = 384
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#F7F9FC'
  ctx.fillRect(0, 0, w, h)

  // Signature cobalt horizontal stripe
  ctx.fillStyle = '#0044FF'
  ctx.fillRect(0, 148, w, 26)

  ctx.textAlign = 'center'
  ctx.fillStyle = '#0B0F17'
  ctx.font = '700 84px "Instrument Sans", Inter, sans-serif'
  ctx.fillText('YAMAHA', w / 2, 114)

  ctx.fillStyle = '#475569'
  ctx.font = '600 24px "IBM Plex Mono", monospace'
  ctx.fillText('SEKAR AI · DIGITAL CUSTOMER EXPERIENCE', w / 2, 248)

  ctx.fillStyle = '#0044FF'
  ctx.font = '500 22px "Instrument Sans", Inter, sans-serif'
  ctx.fillText('Grand Filano Hybrid  ·  NMAX Turbo Tech MAX', w / 2, 300)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

/**
 * Create Uncropped Authentic Motorcycle Display Backdrop Panel Texture
 */
export function createBikePlinthPanelTexture(img, modelName, subLabel) {
  const w = 640
  const h = 520
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, w, h)

  // Subtle top cobalt rule
  ctx.fillStyle = '#0044FF'
  ctx.fillRect(0, 0, w, 12)

  // Fit entire motorcycle cleanly without cropping mirrors or tires
  const padX = 28
  const padTop = 30
  const maxW = w - padX * 2
  const maxH = 365
  const scale = Math.min(maxW / img.width, maxH / img.height)
  const dw = img.width * scale
  const dh = img.height * scale
  ctx.drawImage(img, (w - dw) / 2, padTop + (maxH - dh) / 2, dw, dh)

  ctx.textAlign = 'center'
  ctx.fillStyle = '#0B0F17'
  ctx.font = '700 34px "Instrument Sans", Inter, sans-serif'
  ctx.fillText(modelName, w / 2, 444)

  ctx.fillStyle = '#0044FF'
  ctx.font = '600 18px "IBM Plex Mono", monospace'
  ctx.fillText(subLabel, w / 2, 480)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}
