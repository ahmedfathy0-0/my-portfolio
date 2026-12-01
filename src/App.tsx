import { useState } from 'react'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectDialog, Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Stack } from './components/Stack'
import { Timeline } from './components/Timeline'
import type { Project } from './data/projects'

export function App() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Timeline />
        <Stack onOpen={setSelected} />
        <Projects onOpen={setSelected} />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer><div className="wrap">© {new Date().getFullYear()} Ahmed Fathy</div></footer>
      {selected && <ProjectDialog key={selected.id} project={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
