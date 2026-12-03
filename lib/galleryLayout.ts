// Find balanced, edge-to-edge rows while preserving photo order and proportions.
export function galleryRows(ratios: number[], width: number): number[][] {
  if (!ratios.length) return []
  const targetHeight = width < 640 ? 180 : 300
  const maxPerRow = width < 640 ? 2 : 4
  const costs = new Array(ratios.length + 1).fill(Infinity)
  const ends = new Array(ratios.length).fill(0)
  costs[ratios.length] = 0

  for (let start = ratios.length - 1; start >= 0; start--) {
    let sum = 0
    for (let end = start; end < Math.min(start + maxPerRow, ratios.length); end++) {
      sum += ratios[end]
      const height = (width - (end - start) * 4) / sum
      const singlePenalty = start === end && ratios.length > 1 ? 1 : 0
      const cost = Math.log(height / targetHeight) ** 2 + singlePenalty + costs[end + 1]
      if (cost < costs[start]) {
        costs[start] = cost
        ends[start] = end + 1
      }
    }
  }

  const rows: number[][] = []
  for (let start = 0; start < ratios.length; start = ends[start]) {
    rows.push(Array.from({ length: ends[start] - start }, (_, i) => start + i))
  }
  return rows
}
