export type Point = [x: number, y: number]

const STEPS: Point[] = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]

/** Small seeded generator, so the board looks the same on every visit. */
function randomFrom(seed: number): () => number {
  let state = seed
  return () => (state = (state * 16807) % 2147483647) / 2147483647
}

/** Routes circuit traces over a grid. Traces bend by 45 degrees and never share a grid point. */
export function makeTraces(columns: number, rows: number, count: number, seed: number): Point[][] {
  const random = randomFrom(seed)
  const used = new Set<string>()
  const traces: Point[][] = []

  for (let i = 0; i < count; i++) {
    let x = Math.floor(random() * columns)
    let y = Math.floor(random() * rows)
    let direction = Math.floor(random() * 8)
    const trace: Point[] = []
    const length = 8 + Math.floor(random() * 16)
    while (trace.length < length) {
      if (x < 0 || y < 0 || x >= columns || y >= rows || used.has(`${x},${y}`)) break
      trace.push([x, y])
      used.add(`${x},${y}`)
      if (random() < 0.22) direction = (direction + (random() < 0.5 ? 1 : 7)) % 8
      const [dx, dy] = STEPS[direction]!
      x += dx
      y += dy
    }
    if (trace.length >= 4) traces.push(trace)
  }
  return traces
}
