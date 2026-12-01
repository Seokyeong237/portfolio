// Primary call-to-action: solid accent fill, darker-green hover with glow.
// Pass gap via className (callers use gap-2 or gap-3).
export default function CtaButton({ href, children, className = '' }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center bg-accent text-accent-fg font-semibold px-6 py-3 rounded-lg hover:bg-[rgb(var(--accent-hover))] hover:shadow-[0_6px_28px_rgb(var(--accent)/0.55)] transition-all duration-200 ${className}`.trim()}
    >
      {children}
    </a>
  )
}
