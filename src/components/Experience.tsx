import { useEffect, useRef } from 'react'
import { entries, type Entry } from '../data/experience'
import { onScrollFrame } from '../lib/browser'
import { Reveal } from './Reveal'

function Column({ title, side, items }: { title: string; side: 'hard' | 'soft'; items: Entry[] }) {
  const rail = useRef<HTMLOListElement>(null)

  // The line grows with the reader.
  useEffect(() => onScrollFrame(() => {
    const box = rail.current?.getBoundingClientRect()
    if (!rail.current || !box?.height) return
    const drawn = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - box.top) / box.height))
    rail.current.style.setProperty('--drawn', String(drawn))
  }), [])

  return (
    <div className={side}>
      <h3 className="column-title">{title}</h3>
      <ol className="rail" ref={rail}>
        {items.map((entry) => (
          <li key={entry.id} id={entry.id} className="entry">
            <Reveal>
              <h4>{entry.org}</h4>
              <p className="role">{entry.role}</p>
              <p className="dates">{entry.dates}</p>
              <ul>{entry.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Experience() {
  return (
    <section className="experience wrap" id="experience">
      <Reveal kind="title"><h2>Experience</h2></Reveal>
      <div className="columns">
        <Column title="Work" side="hard" items={entries.filter((entry) => entry.signal === 'work')} />
        <Column title="Teams and study" side="soft" items={entries.filter((entry) => entry.signal !== 'work')} />
      </div>
    </section>
  )
}
