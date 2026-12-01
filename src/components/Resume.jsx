import { useState, useEffect } from 'react'
import Reveal from './Reveal'
import Section from './Section'
import SectionHeading from './SectionHeading'
import Chip from './Chip'
import { useInView } from '../hooks/useInView'
import { useParallax } from '../hooks/useParallax'
import { experience, education } from '../data/resume'

// Bolds numeric tokens (e.g. 76+, 650K+, 97%, 48K, 12×) within a string,
// pulling in a trailing unit phrase ("agents", "production tasks") when it
// directly follows the number.
function boldNumbers(text) {
  return text.split(/(\d[\d,.\/–-]*[%×+KMBx]*(?:\s+(?:production tasks|agents))?)/g).map((part, i) =>
    /\d/.test(part)
      ? <strong key={i} className="text-fg font-semibold">{part}</strong>
      : part
  )
}

// Timeline vertical line that "draws" down with a glowing accent fill + leading dot
function TimelineLine() {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className="absolute left-0 top-3 bottom-3 hidden sm:block" style={{ width: 2 }}>
      <div className="absolute inset-0 bg-border" />
      <div
        className="absolute inset-x-0 top-0 bg-accent"
        style={{
          height: inView ? '100%' : '0%',
          boxShadow: '0 0 10px rgb(var(--accent) / 0.6)',
          transition: 'height 1.3s cubic-bezier(0.16,1,0.3,1) 0.15s',
        }}
      />
      <div
        className="absolute rounded-full bg-accent"
        style={{
          width: 10,
          height: 10,
          left: -4,
          top: inView ? 'calc(100% - 5px)' : '-5px',
          opacity: inView ? 1 : 0,
          boxShadow: '0 0 14px 3px rgb(var(--accent) / 0.8)',
          transition: 'top 1.3s cubic-bezier(0.16,1,0.3,1) 0.15s, opacity 0.4s ease',
        }}
      />
    </div>
  )
}

export default function Resume() {
  const [open, setOpen] = useState(false)
  const titleRef = useParallax(0.06)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  return (
    <Section id="resume">
      {/* Header row */}
      <Reveal className="mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionHeading ref={titleRef} className="will-change-transform">Resume</SectionHeading>
          <div className="flex flex-wrap gap-3 self-start sm:self-auto">
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-3 rounded-lg bg-surface border border-border text-fg hover:border-accent hover:text-accent transition-colors duration-200 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View Résumé
            </button>
            <a
              href="/resume.pdf"
              download="Seokyeong_Hwang_Resume.pdf"
              className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-3 rounded-lg bg-surface border border-border text-fg hover:border-accent hover:text-accent transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Résumé
            </a>
          </div>
        </div>
      </Reveal>

      {/* Experience */}
      <div className="mb-16">
        <p className="text-xs font-medium text-fg/70 uppercase tracking-widest mb-8">Work Experience</p>
        <div className="relative">
          <TimelineLine />
          <div className="space-y-0">
            {experience.map((job, i) => (
              <Reveal
                as="div"
                key={i}
                delay={i * 120}
                className="group relative sm:pl-10 py-8 border-b border-border last:border-b-0"
              >
                <div
                  className="hidden sm:block absolute left-0 top-9 w-2 h-2 rounded-full border-2 border-border bg-bg group-hover:border-accent transition-colors duration-300"
                  style={{ transform: 'translateX(-50%)' }}
                />
                <div className="grid sm:grid-cols-[180px_1fr] gap-4 sm:gap-10">
                  <div>
                    <p className="text-sm text-fg/70 font-medium tabular-nums">{job.period}</p>
                    <span
                      className="inline-block mt-2 text-xs font-medium px-2 py-0.5 rounded"
                      style={{ background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))', color: 'rgb(var(--fg) / 0.6)' }}
                    >
                      {job.type}
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
                      <h3 className="text-fg font-semibold">{job.role}</h3>
                      <span className="text-accent font-medium text-sm">@ {job.company}</span>
                    </div>
                    <p className="text-fg/70 text-xs mb-4">{job.location}</p>
                    <ul className="space-y-2 mb-4">
                      {job.points.map((point, j) => (
                        <li key={j} className="text-fg/70 text-sm leading-relaxed flex gap-2.5">
                          <span className="text-accent mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-accent" />
                          <span>{boldNumbers(point)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <Chip key={tag}>{tag}</Chip>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Education */}
      <div className="mb-16">
        <p className="text-xs font-medium text-fg/70 uppercase tracking-widest mb-8">Education</p>
        <div className="relative">
          <TimelineLine />
          {education.map((edu, i) => (
            <Reveal as="div" key={i} delay={i * 120} className="group relative sm:pl-10 py-8 border-b border-border last:border-b-0">
              <div
                className="hidden sm:block absolute left-0 top-9 w-2 h-2 rounded-full border-2 border-border bg-bg group-hover:border-accent transition-colors duration-300"
                style={{ transform: 'translateX(-50%)' }}
              />
              <div className="grid sm:grid-cols-[180px_1fr] gap-4 sm:gap-10">
                <p className="text-sm text-fg/70 font-medium tabular-nums">{edu.period}</p>
                <div>
                  <h3 className="text-fg font-semibold mb-1">{edu.degree}</h3>
                  <p className="text-accent text-sm mb-2">{edu.school}</p>
                  <p className="text-fg/70 text-sm leading-relaxed">{edu.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Résumé modal — shows the résumé image itself, no PDF viewer chrome */}
      {open && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(4px)' }}
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Résumé"
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="fixed top-4 right-4 z-10 p-2 rounded-full transition-colors"
            style={{ color: '#fff', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)' }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="min-h-full flex items-start justify-center p-4 sm:py-10">
            <img
              src="/resume.png"
              alt="Seokyeong Hwang résumé"
              className="w-full max-w-3xl rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </Section>
  )
}
