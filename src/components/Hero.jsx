import Reveal from './Reveal'
import CountUp from './CountUp'
import Typewriter from './Typewriter'
import CtaButton from './CtaButton'
import { stats, roles } from '../data/hero'

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-24 px-6">
      <div className="max-w-6xl mx-auto w-full py-20">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          {/* Status badge */}
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 rounded-lg px-4 py-1.5 mb-10 text-sm text-fg/70"
              style={{ background: 'rgb(var(--surface) / 0.6)', border: '1px solid rgb(var(--surface) / 0.6)' }}>
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Open to new roles
            </div>
          </Reveal>

          {/* Headline — name */}
          <Reveal delay={80}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.1] mb-5">
              Seokyeong Hwang
            </h1>
          </Reveal>

          {/* Role — typewriter */}
          <Reveal delay={160}>
            <p className="text-accent text-2xl sm:text-3xl font-medium mb-6 min-h-[1.4em]">
              <Typewriter words={roles} />
            </p>
          </Reveal>

          {/* Subtext */}
          <Reveal delay={240}>
            <p className="text-fg/70 text-lg leading-relaxed max-w-xl mx-auto mb-10">
              I like figuring out how things work, exploring what's possible with AI, and turning ideas into something people can actually use.
            </p>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={320}>
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              <CtaButton href="#projects" className="gap-2">
                View my projects
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </CtaButton>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-medium px-6 py-3 rounded-lg bg-surface/90 border border-border text-fg hover:border-accent hover:text-accent transition-colors duration-200"
              >
                Let's talk
              </a>
            </div>
          </Reveal>

          {/* Stats */}
          <Reveal delay={400}>
            <div className="flex flex-wrap justify-center gap-10">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <p className="text-3xl font-semibold text-fg">
                    <CountUp value={value} />
                  </p>
                  <p className="text-sm text-fg/70 mt-1">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
