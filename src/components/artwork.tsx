import type { ReactNode } from 'react'

/**
 * Drawings for projects without a screenshot. Each one shows how the project works.
 * All use a 320 by 200 canvas and the three colors set on `.art` in the stylesheet.
 */
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/** Systolic array: data enters in a skewed wavefront, so cells on one diagonal fire together. */
const systolic = (
  <>
    {range(5).map((r) => <path key={r} className="trace" d={`M20 ${32 + r * 34}H300`} />)}
    {range(7).map((c) => <path key={c} className="trace" d={`M${58 + c * 34} 8V192`} />)}
    {range(5).flatMap((r) => range(7).map((c) => (
      <rect key={`${r}-${c}`} className={(r + c) % 4 === 2 ? 'hot' : 'part'} x={46 + c * 34} y={20 + r * 34} width="24" height="24" rx="3" />
    )))}
  </>
)

/** Pipeline chart: each instruction starts one cycle after the one above it. */
const STAGES = ['IF', 'ID', 'EX', 'ME', 'WB']
const pipeline = (
  <>
    {range(9).map((c) => <path key={c} className="trace" d={`M${16 + c * 32} 12V188`} />)}
    {range(5).flatMap((r) => STAGES.map((stage, c) => (
      <g key={`${r}-${c}`}>
        <rect className={c === 2 ? 'hot' : 'part'} x={18 + (r + c) * 32} y={18 + r * 34} width="28" height="26" rx="3" />
        <text className={c === 2 ? 'on-hot' : 'label'} x={32 + (r + c) * 32} y={36 + r * 34}>{stage}</text>
      </g>
    )))}
  </>
)

/** The robot keeps its distance from a wall and rounds the corner. */
const wallFollower = (
  <>
    <path className="wall" d="M0 46H214V200" />
    <path className="path" d="M10 92H132Q168 92 168 128V196" />
    <path className="sense" d="M96 92V46M132 92L178 46M132 104L214 104" />
    <rect className="hot" x="78" y="72" width="54" height="40" rx="8" />
    <rect className="part" x="84" y="62" width="16" height="9" rx="2" />
    <rect className="part" x="84" y="113" width="16" height="9" rx="2" />
    <circle className="part" cx="122" cy="92" r="6" />
    {range(6).map((i) => <path key={i} className="trace" d={`M${224 + i * 18} 46V200`} />)}
  </>
)

/** Spectrogram of a machine: steady harmonics, then a fault that spreads across bands. */
const spectrogram = range(26).flatMap((c) => range(13).map((r) => {
  const harmonic = r % 4 === 1
  const fault = c > 15 && c < 21 && (r * 3 + c) % 5 !== 0
  return <rect key={`${c}-${r}`} className={fault ? 'hot' : harmonic ? 'part' : 'faint'} x={17 + c * 11} y={16 + r * 13} width="9" height="11" />
}))

/** A detection box locked on a target, seen from the robot's camera. */
const detection = (
  <>
    {range(5).map((i) => <path key={i} className="trace" d={`M160 92L${-40 + i * 100} 220`} />)}
    {[112, 136, 170].map((y) => <path key={y} className="trace" d={`M0 ${y}H320`} />)}
    <circle className="part" cx="186" cy="94" r="30" />
    <path className="part" d="M78 150h48v-26H92z" />
    <path className="path" d="M144 72V50H168M204 50H228V72M228 116V138H204M168 138H144V116" />
    <path className="sense" d="M186 82V106M174 94H198" />
    <rect className="hot" x="144" y="28" width="52" height="16" rx="3" />
  </>
)

/** Grid search: explored cells, obstacles and the route found. */
const BLOCKED = new Set(['3-1', '3-2', '3-3', '3-4', '7-3', '7-4', '7-5', '7-6', '10-1', '10-2'])
const pathfinding = (
  <>
    {range(13).flatMap((c) => range(8).map((r) => (
      <rect
        key={`${c}-${r}`}
        className={BLOCKED.has(`${c}-${r}`) ? 'line-fill' : c < 9 && (c + r) % 3 ? 'part' : 'faint'}
        x={20 + c * 22} y={14 + r * 22} width="19" height="19" rx="2"
      />
    )))}
    <path className="path" d="M30 68H52V134H118V46H206V68H228V90H272V46H294" />
    <circle className="hot" cx="30" cy="68" r="8" />
    <circle className="hot" cx="294" cy="46" r="8" />
  </>
)

export const ARTWORK: Record<string, ReactNode> = {
  cnn: systolic,
  processor: pipeline,
  'wall-follower': wallFollower,
  'fault-listener': spectrogram,
  tactic: detection,
  'path-planning': pathfinding,
}
