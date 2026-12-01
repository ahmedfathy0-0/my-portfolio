const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

/** How far a tall section has scrolled past, from 0 (top reached) to 1 (bottom reached). */
export function sectionProgress(top: number, height: number, viewport: number): number {
  const distance = height - viewport
  if (distance <= 0) return 0
  return clamp01(-top / distance)
}

export function layerAt(progress: number, count: number): number {
  return Math.min(count - 1, Math.floor(clamp01(progress) * count))
}
