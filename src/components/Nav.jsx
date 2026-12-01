import { useState, useEffect } from 'react'
import { useTheme } from '../ThemeContext'

const links = ['Projects', 'Resume', 'About', 'Skills', 'Contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: highlight the nav link for the section currently in view
  useEffect(() => {
    const onScroll = () => {
      const secs = links
        .map((l) => document.getElementById(l.toLowerCase()))
        .filter(Boolean)
        .map((el) => ({ id: el.id, top: el.getBoundingClientRect().top + window.scrollY }))
        .sort((a, b) => a.top - b.top)
      if (!secs.length) return
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80
      let current = ''
      if (atBottom) {
        current = secs[secs.length - 1].id
      } else {
        const line = window.scrollY + window.innerHeight * 0.35
        for (const s of secs) if (s.top <= line) current = s.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="relative max-w-6xl mx-auto px-6 h-24 flex items-center justify-center">

        {/* Logo — circular, pinned left */}
        <a
          href="#"
          className="absolute left-6 w-16 h-16 rounded-full border-2 border-border bg-bg flex items-center justify-center text-fg font-semibold text-sm flex-shrink-0 hover:border-accent/40 transition-colors duration-200"
        >
          SH
        </a>

        {/* Desktop nav — expanding pill */}
        <div
          className="hidden md:flex items-center gap-1 px-2 py-2 rounded-lg"
          style={{
            background: 'rgb(var(--surface) / 0.6)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            border: '2px solid rgb(var(--border) / 0.5)',
            overflow: 'hidden',
            transition: 'max-width 0.4s ease',
            maxWidth: scrolled ? '54rem' : '46rem',
          }}
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`text-base font-medium px-5 py-2 rounded-md transition-all duration-200 whitespace-nowrap ${
                active === link.toLowerCase()
                  ? 'text-accent bg-fg/5'
                  : 'text-fg/70 hover:bg-fg/5 hover:text-fg'
              }`}
            >
              {link}
            </a>
          ))}

          {/* Hire me — slides in from inside the pill on scroll */}
          <div
            style={{
              maxWidth: scrolled ? '9rem' : '0',
              opacity: scrolled ? 1 : 0,
              overflow: 'hidden',
              flexShrink: 0,
              transition: 'max-width 0.4s ease, opacity 0.3s ease 0.1s',
            }}
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-base font-medium rounded-lg whitespace-nowrap px-6 py-2 ml-1 transition-shadow duration-200 hover:shadow-[0_4px_22px_rgb(var(--accent)/0.35)]"
              style={{ background: '#1d1d1d', color: '#fff' }}
            >
              <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
              Hire me
            </a>
          </div>
        </div>

        {/* Right side — theme toggle + mobile menu */}
        <div className="absolute right-6 flex items-center gap-1">
          <button
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="text-fg/70 hover:text-fg p-2 rounded-md hover:bg-fg/5 transition-colors"
          >
            {theme === 'dark' ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-fg/70 hover:text-fg p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden mx-4 mb-2 rounded-lg overflow-hidden"
          style={{ background: 'rgb(var(--surface) / 0.95)', backdropFilter: 'blur(10px)', border: '1px solid rgb(var(--surface) / 0.6)' }}
        >
          <ul className="flex flex-col p-3">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className={`block text-sm font-medium px-4 py-3 rounded-md transition-all ${
                    active === link.toLowerCase()
                      ? 'text-accent bg-fg/5'
                      : 'text-fg/70 hover:bg-fg/5 hover:text-fg'
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link}
                </a>
              </li>
            ))}
            <li className="pt-2 px-1">
              <a
                href="#contact"
                className="block text-center text-sm font-medium bg-accent text-accent-fg px-4 py-2.5 rounded-lg"
                onClick={() => setMenuOpen(false)}
              >
                Hire me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
