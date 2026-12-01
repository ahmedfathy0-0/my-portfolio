import { useEffect, useRef, useState } from 'react'
import { onScrollFrame, withTransition } from '../lib/browser'
import { resolveTheme, type Theme } from '../lib/theme'

const BAR_COLOR: Record<Theme, string> = { dark: '#070c1b', light: '#f2f5fc' }
const LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

function readTheme(): Theme {
  try {
    return resolveTheme(localStorage.getItem('theme'))
  } catch {
    return resolveTheme(null)
  }
}

export function Header() {
  const [theme, setTheme] = useState<Theme>(readTheme)
  const [active, setActive] = useState('')
  const nav = useRef<HTMLElement>(null)
  const marker = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR_COLOR[theme])
  }, [theme])

  useEffect(() => onScrollFrame(() => {
    const line = window.innerHeight * 0.4
    const current = LINKS.findLast(({ id }) => {
      const top = document.getElementById(id)?.getBoundingClientRect().top
      return top !== undefined && top <= line && window.scrollY > 0
    })
    setActive(current?.id ?? '')
  }), [])

  // Slide the marker under the current section's link.
  useEffect(() => onScrollFrame(() => {
    const link = nav.current?.querySelector<HTMLElement>('[aria-current]')
    if (!marker.current) return
    marker.current.style.opacity = link ? '1' : '0'
    if (link) {
      marker.current.style.width = `${link.offsetWidth}px`
      marker.current.style.transform = `translateX(${link.offsetLeft}px)`
    }
  }), [active])

  async function toggle(event: React.MouseEvent) {
    const next = theme === 'dark' ? 'light' : 'dark'
    const { clientX, clientY } = event
    try {
      localStorage.setItem('theme', next)
    } catch {
      // The choice lasts for this visit only.
    }
    document.documentElement.style.setProperty('--wipe-x', `${clientX}px`)
    document.documentElement.style.setProperty('--wipe-y', `${clientY}px`)
    await withTransition('theming', () => {
      setTheme(next)
      document.documentElement.dataset.theme = next
    })
  }

  return (
    <header className="header">
      <a className="brand" href="#top" aria-label="Ahmed Fathy, back to top">
        <svg viewBox="0 0 34 20" aria-hidden="true"><path d="M1 18H9V2H17V18H25V2H33" /></svg>
      </a>
      <nav ref={nav} aria-label="Main">
        <span ref={marker} className="marker" aria-hidden="true" />
        {LINKS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
        ))}
      </nav>
      <button type="button" className="theme" onClick={toggle} aria-label={`Use ${theme === 'dark' ? 'light' : 'dark'} theme`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {theme === 'dark'
            ? <><circle cx="12" cy="12" r="4.5" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></>
            : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />}
        </svg>
      </button>
    </header>
  )
}
