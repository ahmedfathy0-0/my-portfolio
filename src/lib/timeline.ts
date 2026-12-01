/** Months are written "YYYY-MM". Spans include their last month. */
export interface Span {
  start: string
  end: string
}

export function monthIndex(month: string): number {
  const [year = 0, monthOfYear = 1] = month.split('-').map(Number)
  return year * 12 + monthOfYear - 1
}

/** Position of a span inside the visible range, in percent. */
export function placeSpan(span: Span, from: string, to: string): { left: number; width: number } {
  const first = monthIndex(from)
  const total = monthIndex(to) + 1 - first
  const start = Math.max(monthIndex(span.start) - first, 0)
  const end = Math.min(monthIndex(span.end) + 1 - first, total)
  return { left: (start / total) * 100, width: (Math.max(end - start, 0) / total) * 100 }
}

/** Puts each span in the first lane where it does not overlap the one before it. */
export function packLanes<T extends Span>(spans: readonly T[]): T[][] {
  const lanes: T[][] = []
  const ordered = [...spans].sort((a, b) => monthIndex(a.start) - monthIndex(b.start))
  for (const span of ordered) {
    const lane = lanes.find((candidate) => {
      const last = candidate.at(-1)
      return !last || monthIndex(last.end) < monthIndex(span.start)
    })
    if (lane) lane.push(span)
    else lanes.push([span])
  }
  return lanes
}

/** The month under a point of the visible range, where 0 is its start and 1 its end. */
export function monthAt(fraction: number, from: string, to: string): string {
  const first = monthIndex(from)
  const last = monthIndex(to)
  const index = Math.min(last, first + Math.floor(fraction * (last + 1 - first)))
  return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}`
}
