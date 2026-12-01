import { useState } from 'react'
import Reveal from './Reveal'
import Section from './Section'
import SectionHeading from './SectionHeading'
import { useParallax } from '../hooks/useParallax'
import { skills, connections } from '../data/skills'

const relatedMap = {}
Object.entries(connections).forEach(([skill, list]) => {
  relatedMap[skill] = new Set([skill, ...list])
})

function SkillCard({ category, items, active, setActive }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <div
      onMouseMove={onMove}
      className="group relative overflow-hidden rounded-2xl border border-border bg-surface/40 p-6 transition-[transform,border-color] duration-200 hover:border-accent/40 hover:-translate-y-[3px]"
    >
      {/* Mouse-tracking spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--accent) / 0.12), transparent 70%)' }}
      />
      <p className="relative text-xs font-medium text-muted uppercase tracking-widest mb-4">{category}</p>
      <div className="relative flex flex-wrap gap-2">
        {items.map((item) => {
          const isRelated = active && relatedMap[active] && relatedMap[active].has(item)
          const dimmed = active && !isRelated
          return (
            <span
              key={item}
              onMouseEnter={() => setActive(item)}
              onMouseLeave={() => setActive(null)}
              className="text-sm border px-3 py-1.5 rounded-lg transition-all duration-200 cursor-default"
              style={{
                background: 'rgb(var(--surface))',
                borderColor: isRelated ? 'rgb(var(--accent))' : 'rgb(var(--border))',
                color: isRelated ? 'rgb(var(--accent))' : 'rgb(var(--fg))',
                opacity: dimmed ? 0.35 : 1,
                boxShadow: isRelated ? '0 0 14px rgb(var(--accent) / 0.4)' : 'none',
              }}
            >
              {item}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export default function Skills() {
  const blobRef = useParallax(0.22)
  const titleRef = useParallax(0.04)
  const [active, setActive] = useState(null)

  return (
    <Section id="skills" className="relative overflow-hidden" containerClassName="">
      {/* Parallax background drift */}
      <div
        ref={blobRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 w-[560px] h-[560px] -translate-x-1/2 will-change-transform"
        style={{ background: 'radial-gradient(circle, rgb(var(--accent) / 0.1), transparent 70%)', filter: 'blur(30px)' }}
      />
      <div className="relative max-w-6xl mx-auto">
        <Reveal className="mb-14 text-center">
          <SectionHeading ref={titleRef} className="will-change-transform">Skills</SectionHeading>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {skills.map(({ category, items }, i) => (
            <Reveal key={category} delay={i * 120}>
              <SkillCard category={category} items={items} active={active} setActive={setActive} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
