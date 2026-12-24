import Lenis from 'lenis'

let lenis: Lenis | null = null

export const HEADER_OFFSET = 72

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Starts smooth scrolling (skipped for reduced motion). Returns a cleanup function. */
export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {}
  lenis = new Lenis({ autoRaf: true, lerp: 0.09, wheelMultiplier: 0.95 })
  return () => {
    lenis?.destroy()
    lenis = null
  }
}

/** Scrolls to a section id or an absolute page offset. */
export function scrollToTarget(target: string | number, offset = 0) {
  if (typeof target === 'string') {
    const el = document.getElementById(target)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY + offset
    scrollToTarget(top)
    return
  }
  const top = Math.max(0, target)
  if (lenis) lenis.scrollTo(top, { duration: 1.4 })
  else window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}
