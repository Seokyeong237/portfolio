import { forwardRef } from 'react'

// Standard section heading. forwardRef so sections can attach a parallax ref.
const SectionHeading = forwardRef(function SectionHeading({ children, className = '' }, ref) {
  return (
    <h2 ref={ref} className={`text-4xl sm:text-5xl font-bold tracking-tight ${className}`.trim()}>
      {children}
    </h2>
  )
})

export default SectionHeading
