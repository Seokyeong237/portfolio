// Small static tag/pill — surface background, subtle border.
export default function Chip({ children, className = '' }) {
  return (
    <span className={`text-xs font-medium text-fg/70 bg-surface border border-border px-2.5 py-1 rounded-md ${className}`.trim()}>
      {children}
    </span>
  )
}
