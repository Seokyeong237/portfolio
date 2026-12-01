import { useEffect, useRef } from 'react'

// Scroll-linked parallax. Returns a ref; the element translates vertically
// based on its distance from viewport center. Positive factor = slower drift.
// Respects prefers-reduced-motion (no transform applied).
export function useParallax(factor = 0.08) {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    let raf = 0
    let naturalCenter = 0

    // Measure the element's document-absolute center WITHOUT its transform,
    // so the applied translate can't feed back into the next read (which caused jitter).
    const measure = () => {
      const prev = el.style.transform
      el.style.transform = 'none'
      const rect = el.getBoundingClientRect()
      naturalCenter = rect.top + window.scrollY + rect.height / 2
      el.style.transform = prev
    }

    const update = () => {
      const viewportCenter = window.scrollY + window.innerHeight / 2
      const offset = naturalCenter - viewportCenter
      el.style.transform = `translate3d(0, ${(offset * -factor).toFixed(2)}px, 0)`
      raf = 0
    }

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    const onResize = () => { measure(); update() }

    measure()
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [factor])
  return ref
}
