import { useState, type CSSProperties, type PointerEvent } from 'react'
import { CURRENT_MONTH, entries, TIMELINE, type Signal } from '../data/experience'
import { monthAt, packLanes, placeSpan } from '../lib/timeline'
import { Reveal } from './Reveal'

const SIGNALS: { id: Signal; label: string }[] = [
  { id: 'edu', label: 'study' },
  { id: 'work', label: 'work' },
  { id: 'lead', label: 'teams' },
]
const YEARS = [2022, 2023, 2024, 2025, 2026, 2027]
const MONTH = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

/** Two clock cycles per year, drawn as one square wave. */
const CLOCK = `M0 18${Array.from({ length: YEARS.length * 2 }, (_, i) => `L${i * 10} 2H${i * 10 + 5}V18H${i * 10 + 10}V2`).join('')}`

export function Timeline() {
  const [cursor, setCursor] = useState<number | null>(null)
  const now = placeSpan({ start: CURRENT_MONTH, end: CURRENT_MONTH }, TIMELINE.from, TIMELINE.to)

  function track(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return
    const box = event.currentTarget.querySelector('.now')!.getBoundingClientRect()
    const fraction = (event.clientX - box.left) / box.width
    setCursor(fraction >= 0 && fraction <= 1 ? fraction : null)
  }

  return (
    <section className="wrap" aria-label="Career timeline">
      <Reveal kind="draw">
        <div className="timeline" role="region" aria-label="Career timeline, scrollable" tabIndex={0}>
          <div className="timeline-inner" onPointerMove={track} onPointerLeave={() => setCursor(null)}>
            <div className="row" aria-hidden="true">
              <span className="signal">clk</span>
              <svg className="clock" viewBox="0 0 120 20" preserveAspectRatio="none">
                <path d={CLOCK} />
                <path className="tick" d={CLOCK} pathLength={100} />
              </svg>
            </div>
            {SIGNALS.map((signal) => (
              <div className={`row sig-${signal.id}`} key={signal.id}>
                <span className="signal">{signal.label}</span>
                <div className="lanes">
                  {packLanes(entries.filter((entry) => entry.signal === signal.id)).map((lane, i) => (
                    <div className="lane" key={i}>
                      {lane.map((entry) => {
                        const { left, width } = placeSpan(entry, TIMELINE.from, TIMELINE.to)
                        return (
                          <a
                            key={entry.id}
                            className={width < 8 ? 'cell tight' : 'cell'}
                            href={`#${entry.id}`}
                            style={{ left: `${left}%`, width: `${width}%`, '--start': left } as CSSProperties}
                            title={`${entry.org}, ${entry.dates}`}
                          >
                            <span>{entry.short}</span>
                          </a>
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="row years" aria-hidden="true">
              <span className="signal" />
              <div className="year-marks">{YEARS.map((year) => <span key={year}>{year}</span>)}</div>
            </div>
            <div className="now" aria-hidden="true">
              <i style={{ left: `${now.left}%` }} />
              {cursor !== null && (
                <em style={{ left: `${cursor * 100}%` }}>
                  <span className={cursor > 0.85 ? 'flip' : ''}>{MONTH.format(new Date(`${monthAt(cursor, TIMELINE.from, TIMELINE.to)}-01`))}</span>
                </em>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
