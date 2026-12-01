import { useEffect, useState } from 'react'
import { useInView } from '../hooks/useInView'

// Counts up to a numeric value (parsed from e.g. "10+") when scrolled into view.
export default function CountUp({ value, duration = 1100, className }) {
  const match = String(value).match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : 0
  const suffix = match ? match[2] : String(value)
  const [ref, inView] = useInView()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(target)
      return
    }
    let raf
    let start
    const tick = (t) => {
      if (!start) start = t
      const p = Math.min((t - start) / duration, 1)
      // Linear ramp so even small targets (e.g. 2) step up visibly instead of snapping.
      setN(Math.round(p * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration])

  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  )
}
