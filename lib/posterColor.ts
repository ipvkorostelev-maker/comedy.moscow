/** Dominant hue from the visible lower part of a photo, capped for white text. */
export function posterColorFromPixels(pixels: Uint8ClampedArray): string {
  const buckets = new Map<number, { count: number; r: number; g: number; b: number }>()
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 128) continue
    const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2]
    const key = (r >> 5) * 64 + (g >> 5) * 8 + (b >> 5)
    const bucket = buckets.get(key) ?? { count: 0, r: 0, g: 0, b: 0 }
    bucket.count++; bucket.r += r; bucket.g += g; bucket.b += b
    buckets.set(key, bucket)
  }
  const dominant = [...buckets.values()].sort((a, b) => b.count - a.count)[0]
  if (!dominant) return '36 39 38'
  const rgb = [dominant.r, dominant.g, dominant.b].map(c => c / dominant.count)
  // Limit every channel to 82: even the lightest result has >7:1 contrast with white.
  const scale = Math.min(1, 82 / Math.max(...rgb, 1))
  return rgb.map(c => Math.round(c * scale)).join(' ')
}

export function samplePosterColor(image: HTMLImageElement): string {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 32
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context || !image.naturalWidth) return '36 39 38'
  // Match the object-cover crop, then inspect its lower third, not the full image.
  const bounds = image.getBoundingClientRect()
  const scale = Math.max(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight)
  const width = bounds.width / scale
  const height = bounds.height / scale
  const x = (image.naturalWidth - width) / 2
  const y = (image.naturalHeight - height) / 2 + height * 0.65
  context.drawImage(image, x, y, width, height * 0.35, 0, 0, 32, 32)
  return posterColorFromPixels(context.getImageData(0, 0, 32, 32).data)
}
