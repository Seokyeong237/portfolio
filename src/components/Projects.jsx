import { useRef, useState, useEffect } from 'react'
import Reveal from './Reveal'
import Section from './Section'
import SectionHeading from './SectionHeading'
import { useInView } from '../hooks/useInView'
import { useParallax } from '../hooks/useParallax'
import { projects } from '../data/projects'

function ProjectCard({ project, index, onOpen, className = '' }) {
  const [ref, inView] = useInView()
  const tiltRef = useRef(null)

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    const t = tiltRef.current
    if (!t) return
    t.style.setProperty('--rx', `${((0.5 - py) * 14).toFixed(2)}deg`)
    t.style.setProperty('--ry', `${((px - 0.5) * 14).toFixed(2)}deg`)
    t.style.setProperty('--mx', `${e.clientX - r.left}px`)
    t.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  const onLeave = () => {
    const t = tiltRef.current
    if (!t) return
    t.style.setProperty('--rx', '0deg')
    t.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(project) } }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-label={`View details for ${project.title}`}
      className={`group block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl ${className}`.trim()}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(44px) scale(0.96)',
        filter: inView ? 'none' : 'blur(6px)',
        transition: `opacity 0.7s ease ${(index % 3) * 120}ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${(index % 3) * 120}ms, filter 0.7s ease ${(index % 3) * 120}ms`,
        perspective: '900px',
      }}
    >
      <div
        ref={tiltRef}
        className="relative"
        style={{
          transform: 'rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.25s ease',
        }}
      >
        {/* Animated gradient border (revealed on hover) */}
        <div aria-hidden="true" className="pointer-events-none absolute -inset-[1.5px] rounded-xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div
            className="absolute left-1/2 top-1/2 h-[180%] w-[180%] -translate-x-1/2 -translate-y-1/2"
            style={{ background: 'conic-gradient(from 0deg, transparent 0deg 55deg, rgb(var(--accent)) 150deg, transparent 245deg 360deg)', animation: 'borderspin 3s linear infinite' }}
          />
        </div>

        {/* Card */}
        <div className="relative rounded-xl overflow-hidden border border-border aspect-video bg-bg">
          <div className="absolute inset-0">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div
                className="w-full h-full transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                style={{ background: project.gradient }}
              />
            )}
          </div>

          {/* Cursor spotlight glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--accent) / 0.22), transparent 65%)' }}
          />

          {/* Title + tags scrim — only for gradient cards (image covers already show their title) */}
          {!project.image && (
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
              <h3 className="text-white font-semibold text-lg">{project.title}</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-white/80 bg-white/10 backdrop-blur-sm px-2.5 py-1 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="bg-black/60 backdrop-blur-sm border border-white/20 text-white text-sm font-medium px-5 py-2.5 rounded-lg">
              View Details
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const titleRef = useParallax(0.04)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null) }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [selected])

  return (
    <Section id="projects" border={false} className="lg:px-10" containerClassName="w-full">
      <Reveal className="mb-14 text-center">
        <SectionHeading ref={titleRef} className="will-change-transform">Projects</SectionHeading>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={i}
            onOpen={setSelected}
            className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
          />
        ))}
      </div>

      {/* Project detail modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto"
          style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)' }}
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div className="min-h-full flex items-center justify-center p-4 sm:p-8">
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl border border-border bg-surface overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 p-2 rounded-full transition-colors"
                style={{ color: '#fff', background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.25)' }}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Cover */}
              <div className="aspect-video w-full overflow-hidden bg-bg">
                {selected.image ? (
                  <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full" style={{ background: selected.gradient }} />
                )}
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-bold tracking-tight text-fg mb-4">{selected.title}</h3>
                <div className="flex flex-wrap gap-2 mb-5">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1.5 rounded-lg border border-accent/30 bg-accent/10 text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-fg/70 leading-relaxed">{selected.description}</p>
                {selected.link && selected.link !== '#' && (
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 text-accent font-medium hover:gap-3 transition-all duration-200"
                  >
                    Visit project
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  )
}
