import Reveal from './Reveal'
import Section from './Section'
import AboutNetwork from './AboutNetwork'

export default function About() {
  return (
    <Section id="about" containerClassName="max-w-7xl mx-auto">
      <Reveal className="rounded-2xl border border-border bg-surface/40 p-8 sm:p-12 lg:p-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — typography */}
          <div>
            <p className="text-xs font-medium text-muted uppercase tracking-[0.3em] mb-8">
              About me
            </p>
            <h2 className="text-5xl sm:text-6xl font-bold tracking-tight text-accent mb-6">
              What Makes Me, Me
            </h2>
            <div className="space-y-4 text-lg leading-relaxed text-fg/80 max-w-xl">
              <p>
                I joined SAP as a six-month intern and was offered a <span className="text-fg font-semibold">full-time Platform Engineer</span> position <span className="text-fg font-semibold">after just two months</span>. Since then, I've been building AI-powered tools and automating workflows to help developers work more efficiently.
              </p>
              <p>
                In one of my projects, I built a <span className="text-fg font-semibold">human-in-the-loop knowledge feedback system</span> using SAP HANA vector search to help AI agents become more self-sufficient over time — leading to a <span className="text-fg font-semibold">40% improvement</span> in task success rates.
              </p>
              <p>
                Beyond engineering, I enjoy giving presentations, sharing knowledge, and exchanging ideas with others. I love hearing different perspectives and discovering new ways of thinking.
              </p>
              <p>
                Outside of work, I'm really into yoga — especially headstands. I guess I really do enjoy seeing the world from a different perspective!
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-8 text-accent font-medium hover:gap-3 transition-all duration-200"
            >
              Get in touch
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Right — animated AI network */}
          <div className="relative">
            <AboutNetwork />
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
