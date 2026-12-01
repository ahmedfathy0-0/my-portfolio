import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { prefersReducedMotion } from '../lib/browser'

/** Animates its content in once, when it first scrolls into view. Content stays visible without support. */
export function Reveal({ children, className = '', delay = 0, kind = 'rise' }: {
  children: ReactNode
  className?: string
  delay?: number
  kind?: 'rise' | 'title' | 'draw'
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window) || prefersReducedMotion()) return
    element.classList.add('waiting')
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      element.classList.replace('waiting', 'shown')
      observer.disconnect()
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref} className={`reveal ${kind} ${className}`} style={{ '--delay': `${delay}ms` } as CSSProperties}>{children}</div>
}
