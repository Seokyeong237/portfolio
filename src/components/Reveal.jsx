import { useInView } from '../hooks/useInView'

// Fade + rise + scale + blur-in when scrolled into view. `delay` (ms) staggers.
// The observed outer element stays static; only the inner element animates, so the
// transform can't move the element across the observer's trigger line (no jitter).
export default function Reveal({ children, className = '', delay = 0, y = 48, as: Tag = 'div' }) {
  const [ref, inView] = useInView()
  return (
    <Tag ref={ref} className={className}>
      <div
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : `translateY(${y}px) scale(0.96)`,
          filter: inView ? 'none' : 'blur(6px)',
          transition: `opacity 0.7s ease ${delay}ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms, filter 0.7s ease ${delay}ms`,
          willChange: 'opacity, transform, filter',
        }}
      >
        {children}
      </div>
    </Tag>
  )
}
