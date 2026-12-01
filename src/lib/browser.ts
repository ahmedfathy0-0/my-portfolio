import { flushSync } from 'react-dom'

export function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

/**
 * Runs a state change inside a view transition where the browser supports it.
 * `name` becomes a class on the root element so each transition can be styled on its own.
 */
export function withTransition(name: string, update: () => void): Promise<void> {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update()
    return Promise.resolve()
  }
  const root = document.documentElement
  root.classList.add(name)
  const transition = document.startViewTransition(() => flushSync(update))
  transition.finished.finally(() => root.classList.remove(name)).catch(() => {})
  return transition.ready.catch(() => {})
}

/** Calls back once per frame while the page scrolls or resizes. Returns a cleanup function. */
export function onScrollFrame(callback: () => void): () => void {
  let frame = 0
  const request = () => {
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; callback() })
  }
  callback()
  window.addEventListener('scroll', request, { passive: true })
  window.addEventListener('resize', request)
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', request)
    window.removeEventListener('resize', request)
  }
}
