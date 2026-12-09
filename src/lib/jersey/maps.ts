import backMap from '../../assets/images/camisa-costas-mapa.webp'
import frontMap from '../../assets/images/camisa-frente-mapa.webp'
import type { Side } from './paint'

const cache = new Map<Side, Promise<ImageData>>()

/** Pixels do mapa de cada lado (baixados e lidos uma vez só, compartilhados por todas as camisas da página). */
export function loadMap(side: Side) {
  let map = cache.get(side)
  if (!map) {
    map = new Promise<ImageData>((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
        const ctx = canvas.getContext('2d', { willReadFrequently: true })!
        ctx.drawImage(img, 0, 0)
        resolve(ctx.getImageData(0, 0, canvas.width, canvas.height))
      }
      img.onerror = reject
      img.src = side === 'front' ? frontMap : backMap
    })
    cache.set(side, map)
  }
  return map
}
