import type { ReactNode } from 'react'
import type { Layer } from '../data/stack'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/** Die floorplan: a compute array, memory banks and a pad ring. */
const silicon = (
  <>
    {range(13).flatMap((i) => [[24 + i * 28, 10], [24 + i * 28, 378], [10, 24 + i * 28], [378, 24 + i * 28]].map(([x, y]) => (
      <rect key={`${x}-${y}`} className="fill" x={x} y={y} width="12" height="12" />
    )))}
    {range(36).map((i) => <rect key={i} className={i % 7 === 3 ? 'fill glow' : 'soft-fill'} x={44 + (i % 6) * 32} y={44 + Math.floor(i / 6) * 32} width="26" height="26" />)}
    {range(4).map((i) => <rect key={i} className="soft-fill" x="252" y={44 + i * 48} width="104" height="38" />)}
    <path className="line" d="M44 250H356M44 250V356H180V250M198 268H356V356H198ZM198 298H356M198 327H356" />
  </>
)

/** Board with a microcontroller in the middle and traces to its headers. */
const firmware = (
  <>
    <rect className="soft-fill" x="138" y="138" width="124" height="124" rx="6" />
    <circle className="fill" cx="156" cy="156" r="6" />
    {range(6).flatMap((i) => {
      const p = 152 + i * 19
      const q = 60 + i * 56
      return [
        <path key={`t${i}`} className="line" d={`M${p} 138V${110 - Math.abs(i - 2.5) * 10}L${q} 70V40`} />,
        <path key={`b${i}`} className="line" d={`M${p} 262V${290 + Math.abs(i - 2.5) * 10}L${q} 330V360`} />,
        <circle key={`tc${i}`} className={i === 2 ? 'fill glow' : 'fill'} cx={q} cy="34" r="9" />,
        <circle key={`bc${i}`} className={i === 4 ? 'fill glow' : 'fill'} cx={q} cy="366" r="9" />,
      ]
    })}
    {range(4).flatMap((i) => [
      <path key={`l${i}`} className="line" d={`M138 ${168 + i * 22}H96L60 ${150 + i * 34}H36`} />,
      <path key={`r${i}`} className="line" d={`M262 ${168 + i * 22}H304L340 ${150 + i * 34}H364`} />,
    ])}
  </>
)

/** A triangulated surface, as a renderer sees it. */
const height = (x: number, y: number) => Math.sin(x * 1.1) * 14 + Math.cos(y * 1.3) * 14
const vertex = (x: number, y: number) => `${30 + x * 56 + height(y, x)} ${30 + y * 56 + height(x, y)}`
const systems = (
  <>
    {range(6).flatMap((y) => range(6).map((x) => (
      <g key={`${x}-${y}`}>
        <path className={(x * 3 + y * 5) % 11 === 0 ? 'fill glow' : 'soft-fill'} d={`M${vertex(x, y)}L${vertex(x + 1, y)}L${vertex(x, y + 1)}Z`} />
        <path className="line" d={`M${vertex(x, y)}L${vertex(x + 1, y)}L${vertex(x, y + 1)}ZM${vertex(x + 1, y)}L${vertex(x + 1, y + 1)}L${vertex(x, y + 1)}`} />
      </g>
    )))}
  </>
)

/** A web app: navigation, a chart and a list. */
const web = (
  <>
    <path className="line" d="M20 64H380M110 64V380" />
    {range(3).map((i) => <circle key={i} className="fill" cx={42 + i * 22} cy="42" r="7" />)}
    <rect className="soft-fill" x="140" y="32" width="200" height="20" rx="10" />
    {range(5).map((i) => <rect key={i} className={i === 1 ? 'fill glow' : 'soft-fill'} x="36" y={92 + i * 34} width="58" height="16" rx="8" />)}
    <rect className="soft-fill" x="134" y="88" width="222" height="136" rx="10" />
    {range(8).map((i) => <rect key={i} className={i === 5 ? 'fill glow' : 'fill'} x={152 + i * 25} y={196 - [40, 62, 34, 76, 58, 90, 70, 50][i]!} width="15" height={[40, 62, 34, 76, 58, 90, 70, 50][i]! + 14} rx="3" />)}
    {range(3).map((i) => <rect key={i} className="soft-fill" x={134 + i * 78} y="246" width="66" height="52" rx="8" />)}
    {range(2).map((i) => <rect key={i} className="soft-fill" x="134" y={318 + i * 30} width={222 - i * 60} height="16" rx="8" />)}
  </>
)

export const LAYER_ART: Record<Layer['id'], ReactNode> = { silicon, firmware, systems, web }
