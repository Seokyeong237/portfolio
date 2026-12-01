// Standard page section: vertical padding, horizontal gutter, optional top border,
// and a centered max-width container. Pass containerClassName="" to render children
// directly (for sections that manage their own inner layout, e.g. full-width/overflow).
export default function Section({ id, border = true, className = '', containerClassName = 'max-w-6xl mx-auto', children }) {
  const classes = ['py-24 px-6', border ? 'border-t border-border' : '', className].filter(Boolean).join(' ')
  return (
    <section id={id} className={classes}>
      {containerClassName ? <div className={containerClassName}>{children}</div> : children}
    </section>
  )
}
