import ambassadorNfcImg from './ambassador-nfc.jpg?inline'
import arcadeCrowdImg from './arcade-crowd.jpg?inline'
import boothKioskImg from './booth-kiosk.jpg?inline'
import filanoLightImg from './filano-light.jpg?inline'
import nmaxLightImg from './nmax-light.jpg?inline'
import riderPosterImg from './rider-poster.jpg?inline'
import sekarOfficialImg from './sekar-official.jpg?inline'
import storeQrTagImg from './store-qr-tag.jpg?inline'

export const LIGHT_MEDIA = {
  sekar: sekarOfficialImg,
  filanoLight: filanoLightImg,
  nmaxLight: nmaxLightImg,
  boothKiosk: boothKioskImg,
  riderPoster: riderPosterImg,
  ambassadorNfc: ambassadorNfcImg,
  arcadeCrowd: arcadeCrowdImg,
  storeQrTag: storeQrTagImg,
}

export const DEMO_VIDEOS = {
  ambassadorNfc: {
    src: './videos/demo-ambassador-nfc.mp4',
    poster: ambassadorNfcImg,
    downloadName: 'SEKAR-AI-Demo-Mobile-Ambassador-NFC.mp4',
  },
  qrToko: {
    src: './videos/demo-qr-toko.mp4',
    poster: storeQrTagImg,
    downloadName: 'SEKAR-AI-Demo-QR-Tag-Toko-Hangtag.mp4',
  },
  kiosk55: {
    src: './videos/demo-kiosk-55.mp4',
    poster: boothKioskImg,
    downloadName: 'SEKAR-AI-Demo-Touchscreen-Kiosk-55.mp4',
  },
}
