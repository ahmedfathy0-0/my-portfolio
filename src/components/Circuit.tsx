import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/browser'
import { makeTraces, type Point } from '../lib/traces'

const CELL = 34
const TAIL = 3.2

interface Pulse {
  trace: number
  at: number
  speed: number
}

/** Circuit board behind the hero. Signals run along the traces, and the pointer lights up what is near it. */
export function Circuit() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas && 'ResizeObserver' in window ? canvas.getContext('2d') : null
    if (!canvas || !context) return

    const still = prefersReducedMotion()
    const pointer = { x: -999, y: -999 }
    let width = 0
    let height = 0
    let traces: Point[][] = []
    let pulses: Pulse[] = []
    let dim = document.createElement('canvas')
    let bright = document.createElement('canvas')
    let frame = 0
    let visible = true
    let colors = { hard: '', soft: '', trace: '' }

    const place = ([x, y]: Point): Point => [x * CELL + CELL / 2, y * CELL + CELL / 2]
    /** Hardware color on the left half, software color on the right half. */
    const colorAt = (x: number) => (x < width / 2 ? colors.hard : colors.soft)

    function board(stroke: (x: number) => string, alpha: number): HTMLCanvasElement {
      const layer = document.createElement('canvas')
      layer.width = canvas!.width
      layer.height = canvas!.height
      const c = layer.getContext('2d')!
      c.scale(canvas!.width / width, canvas!.height / height)
      c.globalAlpha = alpha
      c.lineWidth = 1.5
      c.lineJoin = 'round'
      for (const trace of traces) {
        const points = trace.map(place)
        const [first, last] = [points[0]!, points.at(-1)!]
        c.strokeStyle = stroke(first[0])
        c.beginPath()
        points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
        c.stroke()
        for (const [x, y] of [first, last]) {
          c.beginPath()
          c.arc(x, y, 4, 0, Math.PI * 2)
          c.stroke()
        }
      }
      return layer
    }

    function setup() {
      const box = canvas!.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = box.width
      height = box.height
      if (!width || !height) return
      canvas!.width = width * ratio
      canvas!.height = height * ratio
      const style = getComputedStyle(canvas!)
      colors = { hard: style.getPropertyValue('--hard'), soft: style.getPropertyValue('--soft'), trace: style.getPropertyValue('--trace') }
      const columns = Math.ceil(width / CELL)
      const rows = Math.ceil(height / CELL)
      traces = makeTraces(columns, rows, Math.round((columns * rows) / 12), 41)
      pulses = traces.length
        ? Array.from({ length: Math.min(26, traces.length) }, (_, i) => ({ trace: (i * 7) % traces.length, at: -i * 0.9, speed: 4 + (i % 5) }))
        : []
      dim = board(() => colors.trace, 1)
      bright = board(colorAt, 1)
      paint(0)
    }

    function pointOn(points: Point[], at: number): Point {
      const index = Math.min(points.length - 2, Math.max(0, Math.floor(at)))
      const [a, b] = [points[index]!, points[index + 1]!]
      const t = Math.min(1, Math.max(0, at - index))
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    }

    function paint(seconds: number) {
      const c = context!
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.clearRect(0, 0, canvas!.width, canvas!.height)
      if (pointer.x > -900) {
        // Keep only the bright board near the pointer, then put the dim board behind it.
        const ratio = canvas!.width / width
        c.drawImage(bright, 0, 0)
        c.globalCompositeOperation = 'destination-in'
        const glow = c.createRadialGradient(pointer.x * ratio, pointer.y * ratio, 0, pointer.x * ratio, pointer.y * ratio, 230 * ratio)
        glow.addColorStop(0, 'rgb(0 0 0 / 1)')
        glow.addColorStop(1, 'rgb(0 0 0 / 0)')
        c.fillStyle = glow
        c.fillRect(0, 0, canvas!.width, canvas!.height)
        c.globalCompositeOperation = 'destination-over'
      }
      c.drawImage(dim, 0, 0)
      c.globalCompositeOperation = 'source-over'
      if (still) return

      c.setTransform(canvas!.width / width, 0, 0, canvas!.height / height, 0, 0)
      c.lineCap = 'round'
      for (const pulse of pulses) {
        const points = traces[pulse.trace]!.map(place)
        pulse.at += pulse.speed * seconds
        if (pulse.at > points.length - 1 + TAIL) {
          pulse.trace = (pulse.trace + 11) % traces.length
          pulse.at = -1
        }
        const head = Math.min(pulse.at, points.length - 1)
        const tail = Math.max(0, pulse.at - TAIL)
        if (head <= 0 || tail >= points.length - 1) continue
        const [hx] = pointOn(points, head)
        c.strokeStyle = colorAt(hx)
        for (let step = 0; step < 8; step++) {
          const from = tail + ((head - tail) * step) / 8
          const to = tail + ((head - tail) * (step + 1)) / 8
          c.globalAlpha = (step + 1) / 8
          c.lineWidth = 1 + step * 0.22
          c.beginPath()
          c.moveTo(...pointOn(points, from))
          c.lineTo(...pointOn(points, to))
          c.stroke()
        }
        c.globalAlpha = 1
      }
    }

    let last = performance.now()
    function loop(now: number) {
      paint(Math.min(0.05, (now - last) / 1000))
      last = now
      frame = requestAnimationFrame(loop)
    }
    function run() {
      cancelAnimationFrame(frame)
      last = performance.now()
      if (visible && !still && !document.hidden) frame = requestAnimationFrame(loop)
    }
    function move(event: PointerEvent) {
      if (event.pointerType === 'touch') return
      const box = canvas!.getBoundingClientRect()
      pointer.x = event.clientX - box.left
      pointer.y = event.clientY - box.top
      if (still) paint(0)
    }

    const size = new ResizeObserver(setup)
    const view = new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? true; run() })
    const theme = new MutationObserver(setup)
    size.observe(canvas)
    view.observe(canvas)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('visibilitychange', run)
    return () => {
      cancelAnimationFrame(frame)
      size.disconnect()
      view.disconnect()
      theme.disconnect()
      window.removeEventListener('pointermove', move)
      document.removeEventListener('visibilitychange', run)
    }
  }, [])

  return <canvas ref={ref} className="circuit" aria-hidden="true" />
}
