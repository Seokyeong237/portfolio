import { useState, useEffect } from 'react'
import Reveal from './Reveal'
import Section from './Section'
import SectionHeading from './SectionHeading'
import CtaButton from './CtaButton'
import { useParallax } from '../hooks/useParallax'
import { socials, clocks } from '../data/contact'

function Clock({ label, tz }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      setTime(new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date()))
    }
    update()
    const id = setInterval(update, 60 * 1000)
    return () => clearInterval(id)
  }, [tz])

  if (!time) return null
  return (
    <span className="text-fg/30 text-sm whitespace-nowrap">
      {label} {time}
    </span>
  )
}

export default function Contact() {
  const titleRef = useParallax(0.06)
  return (
    <>
      <Section id="contact">
        <Reveal className="max-w-2xl">
          <div ref={titleRef} className="will-change-transform">
            <SectionHeading className="mb-6">What's Next?</SectionHeading>
          </div>
          <p className="text-muted text-lg leading-relaxed mb-10">
            I'm open to new opportunities where I can tackle interesting challenges, work with curious people, and build AI-powered products that genuinely make a difference.
            <br /><br />
            I'd love to hear what you're working on!
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <CtaButton href="mailto:seokyeong71@gmail.com" className="gap-3">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              seokyeong71@gmail.com
            </CtaButton>
            <div className="flex items-center gap-3">
              {socials.map(({ name, href, icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 transition-colors duration-200"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d={icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-fg/70 text-sm">
            © {new Date().getFullYear()} Seokyeong Hwang. Built with React & Tailwind.
          </p>
          <div className="flex items-center gap-x-5 gap-y-1 flex-wrap justify-center">
            {clocks.map((c) => (
              <Clock key={c.label} label={c.label} tz={c.tz} />
            ))}
            <a href="#" className="text-fg/70 text-sm hover:text-accent transition-colors duration-200">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
