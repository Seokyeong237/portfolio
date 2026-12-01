import { useEffect, useRef } from 'react'

export default function Cursor() {
  const ref = useRef(null)
  const mouse = useRef({ x: -100, y: -100 })
  const cur = useRef({ x: -100, y: -100 })
  const raf = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lerp = (a, b, t) => a + (b - a) * t

    const tick = () => {
      cur.current.x = lerp(cur.current.x, mouse.current.x, 0.3)
      cur.current.y = lerp(cur.current.y, mouse.current.y, 0.3)
      if (ref.current) {
        ref.current.style.transform = `translate(${cur.current.x}px, ${cur.current.y}px) translate(-50%, -50%)`
      }
      raf.current = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
      if (ref.current) ref.current.style.opacity = '1'
    }

    window.addEventListener('mousemove', onMove)
    raf.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <div
      ref={ref}
      style={{ opacity: 0 }}
      className="fixed top-0 left-0 w-4 h-4 rounded-full bg-fg/40 pointer-events-none z-[9998] will-change-transform"
      aria-hidden="true"
    />
  )
}
