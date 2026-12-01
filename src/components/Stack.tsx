import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { projects, type Project } from '../data/projects'
import { layers } from '../data/stack'
import { onScrollFrame } from '../lib/browser'
import { layerAt, sectionProgress } from '../lib/scroll'
import { LAYER_ART } from './layerArt'

/** The four layers of work, pulled apart by scrolling. */
export function Stack({ onOpen }: { onOpen: (project: Project) => void }) {
  const section = useRef<HTMLElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => onScrollFrame(() => {
    if (!section.current || !scene.current) return
    const box = section.current.getBoundingClientRect()
    const progress = sectionProgress(box.top, box.height, window.innerHeight)
    // Open fully during the first part of the scroll.
    const entering = Math.min(1, Math.max(0, 1 - box.top / window.innerHeight))
    scene.current.style.setProperty('--open', String(Math.min(1, entering * 0.5 + progress * 4)))
    scene.current.style.setProperty('--turn', String(progress))
    setActive(layerAt(progress, layers.length))
  }), [])

  function goTo(index: number) {
    const element = section.current
    if (!element) return
    const distance = element.offsetHeight - window.innerHeight
    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY + (distance * (index + 0.5)) / layers.length, behavior: 'smooth' })
  }

  return (
    <section className="stack-section" id="stack" ref={section} aria-label="What I work on">
      <div className="stack-pin">
        <div className="wrap stack-grid">
          <div className="scene" ref={scene} aria-hidden="true">
            <div className="tower">
              {layers.map((layer, i) => (
                <div
                  key={layer.id}
                  className={`plane ${layer.side} ${i === active ? 'on' : ''}`}
                  style={{ '--level': i } as CSSProperties}
                >
                  <svg viewBox="0 0 400 400">{LAYER_ART[layer.id]}</svg>
                </div>
              ))}
            </div>
          </div>
          <div className="stack-text">
            <h2>From silicon to screen</h2>
            <ol className="layer-list">
              {layers.map((layer, i) => (
                <li key={layer.id} className={`layer ${layer.side} ${i === active ? 'on' : ''}`}>
                  <button type="button" className="layer-title" aria-expanded={i === active} onClick={() => goTo(i)}>{layer.title}</button>
                  <div className="layer-body">
                    <div>
                      <p>{layer.text}</p>
                      <div className="chips">
                        {layer.projects.map((id) => {
                          const project = projects.find((item) => item.id === id)
                          return project && (
                            <button key={id} type="button" aria-label={`Open ${project.title}`} tabIndex={i === active ? 0 : -1} onClick={() => onOpen(project)}>
                              {project.title}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
