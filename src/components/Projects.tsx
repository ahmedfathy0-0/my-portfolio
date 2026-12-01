import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { FIELDS, projects, type Project } from '../data/projects'
import { onScrollFrame, withTransition } from '../lib/browser'
import { FIELD_IDS, filterProjects, parseField, type Field } from '../lib/projects'
import { ARTWORK } from './artwork'
import { Reveal } from './Reveal'

const FILTERS: { id: Field | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  ...FIELD_IDS.map((id) => ({ id, label: FIELDS[id] })),
]
/** How many projects get a large card in the deck. */
const DECK = 4

const sideOf = (project: Project) => (project.fields.includes('hardware') ? 'hard' : 'soft')

function Links({ project }: { project: Project }) {
  return (
    <>
      {project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.title}: ${project.liveLabel ?? 'Live site'}`}>{project.liveLabel ?? 'Live site'}</a>}
      {project.source && <a href={project.source} target="_blank" rel="noreferrer" aria-label={`${project.title}: Source`}>Source</a>}
    </>
  )
}

function Cover({ project }: { project: Project }) {
  return (
    <div className="cover" aria-hidden="true">
      {project.image
        ? <img src={project.image} alt="" loading="lazy" width="1280" height="800" />
        : <svg className="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">{ARTWORK[project.id]}</svg>}
    </div>
  )
}

export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
    >
      <Cover project={project} />
      <div className="dialog-body">
        <div className="dialog-head">
          <h3 id="project-title">{project.title}</h3>
          <button type="button" className="small" onClick={() => ref.current?.close()}>Close</button>
        </div>
        <p>{project.summary}</p>
        <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
        <p className="stack">{[project.year, ...project.stack].filter(Boolean).join(', ')}</p>
        <div className="links"><Links project={project} /></div>
      </div>
    </dialog>
  )
}

function Card({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <>
      <Cover project={project} />
      <div className="project-text">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <p className="stack">{project.stack.join(', ')}</p>
        <div className="links">
          <button type="button" aria-label={`Details about ${project.title}`} onClick={() => onOpen(project)}>Details</button>
          <Links project={project} />
        </div>
      </div>
    </>
  )
}

const nameFor = (project: Project) => ({ '--vt': `project-${project.id}` }) as CSSProperties

export function Projects({ onOpen }: { onOpen: (project: Project) => void }) {
  const [field, setField] = useState<Field | 'all'>(() => parseField(window.location.search))
  const deck = useRef<HTMLUListElement>(null)
  const shown = filterProjects(projects, field)

  function choose(next: Field | 'all') {
    void withTransition('filtering', () => setField(next))
    const query = next === 'all' ? '' : `?field=${next}`
    window.history.replaceState(null, '', `${window.location.pathname}${query}${window.location.hash}`)
  }

  // Each pinned card shrinks back as the next one slides over it.
  useEffect(() => onScrollFrame(() => {
    const cards = [...(deck.current?.children ?? [])] as HTMLElement[]
    const boxes = cards.map((card) => card.getBoundingClientRect())
    cards.forEach((card, i) => {
      const box = boxes[i]!
      const next = boxes[i + 1]
      const covered = next && box.height ? Math.min(1, Math.max(0, (box.bottom - next.top) / box.height)) : 0
      card.style.setProperty('--covered', String(covered))
    })
  }), [field])

  function spotlight(event: PointerEvent<HTMLUListElement>) {
    const card = (event.target as Element).closest<HTMLElement>('.project')
    if (!card) return
    const box = card.getBoundingClientRect()
    card.style.setProperty('--x', `${event.clientX - box.left}px`)
    card.style.setProperty('--y', `${event.clientY - box.top}px`)
  }

  return (
    <section className="wrap" id="projects">
      <div className="section-head">
        <Reveal kind="title"><h2>Projects</h2></Reveal>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((filter) => (
            <button key={filter.id} type="button" aria-pressed={field === filter.id} onClick={() => choose(filter.id)}>
              {filter.label} <span className="count">{filterProjects(projects, filter.id).length}</span>
            </button>
          ))}
        </div>
      </div>
      <div role="region" aria-label="Project list">
        <ul className="deck" ref={deck}>
          {shown.slice(0, DECK).map((project, i) => (
            <li key={project.id} className={`project big ${sideOf(project)}`} style={{ ...nameFor(project), '--i': i } as CSSProperties}>
              <div className="big-inner"><Card project={project} onOpen={onOpen} /></div>
            </li>
          ))}
        </ul>
        <ul className="grid" onPointerMove={spotlight}>
          {shown.slice(DECK).map((project) => (
            <li key={project.id} className={`project small-card ${sideOf(project)}`} style={nameFor(project)}>
              <Card project={project} onOpen={onOpen} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
