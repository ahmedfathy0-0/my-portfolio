import { describe, expect, it } from 'vitest'
import { layerAt, sectionProgress } from './scroll'
import { monthAt } from './timeline'
import { makeTraces } from './traces'

describe('sectionProgress', () => {
  it('runs from 0 to 1 while a tall section scrolls past', () => {
    expect(sectionProgress(0, 3000, 1000)).toBe(0)
    expect(sectionProgress(-1000, 3000, 1000)).toBe(0.5)
    expect(sectionProgress(-2000, 3000, 1000)).toBe(1)
  })
  it('stays inside the range and survives short sections', () => {
    expect(sectionProgress(500, 3000, 1000)).toBe(0)
    expect(sectionProgress(-9000, 3000, 1000)).toBe(1)
    expect(sectionProgress(-10, 800, 1000)).toBe(0)
  })
})

describe('layerAt', () => {
  it('splits progress evenly and never passes the last layer', () => {
    expect([0, 0.3, 0.6, 0.9, 1].map((p) => layerAt(p, 4))).toEqual([0, 1, 2, 3, 3])
  })
})

describe('monthAt', () => {
  it('reads the month under a point of the timeline', () => {
    expect(monthAt(0, '2022-01', '2023-12')).toBe('2022-01')
    expect(monthAt(0.5, '2022-01', '2023-12')).toBe('2023-01')
    expect(monthAt(1, '2022-01', '2023-12')).toBe('2023-12')
  })
})

describe('makeTraces', () => {
  const traces = makeTraces(40, 20, 12, 7)
  it('is the same for the same seed', () => {
    expect(makeTraces(40, 20, 12, 7)).toEqual(traces)
  })
  it('keeps every point on the board', () => {
    expect(traces.length).toBeGreaterThan(5)
    expect(traces.flat().every(([x, y]) => x >= 0 && x < 40 && y >= 0 && y < 20)).toBe(true)
  })
  it('never shares a point between traces', () => {
    const points = traces.flat().map(String)
    expect(new Set(points).size).toBe(points.length)
  })
  it('moves one grid step at a time', () => {
    for (const trace of traces) trace.slice(1).forEach(([x, y], i) => {
      const [px, py] = trace[i]!
      expect(Math.max(Math.abs(x - px), Math.abs(y - py))).toBe(1)
    })
  })
})
