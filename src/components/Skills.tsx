import type { CSSProperties } from 'react'
import { skills, type Skill } from '../data/profile'
import { Reveal } from './Reveal'

function Side({ name, items }: { name: 'hardware' | 'software'; items: Skill[] }) {
  return (
    <div className={`pins ${name} ${name === 'hardware' ? 'hard' : 'soft'}`}>
      <h3>{name === 'hardware' ? 'Hardware' : 'Software'}</h3>
      <dl>
        {items.map((skill, i) => (
          <div className="pin" key={skill.area} style={{ '--i': i } as CSSProperties}>
            <dt>{skill.area}</dt>
            <dd>{skill.items}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function Skills() {
  return (
    <section className="wrap" id="skills">
      <Reveal kind="title"><h2>Skills</h2></Reveal>
      <div className="pinout">
        <Side name="hardware" items={skills.hardware} />
        <div className="chip" aria-hidden="true">
          <div className="die">{Array.from({ length: 48 }, (_, i) => <i key={i} style={{ '--i': (i * 17) % 48 } as CSSProperties} />)}</div>
          <span>Ahmed<br />Fathy</span>
        </div>
        <Side name="software" items={skills.software} />
      </div>
    </section>
  )
}
