const C = 200
const R = 140
const nodes = [
  { label: 'LLMs', a: -90 },
  { label: 'Agents', a: -30 },
  { label: 'RAG', a: 30 },
  { label: 'Cloud', a: 90 },
  { label: 'ML', a: 150 },
  { label: 'Systems', a: 210 },
].map((n) => {
  const r = (n.a * Math.PI) / 180
  return { ...n, x: C + R * Math.cos(r), y: C + R * Math.sin(r) }
})

export default function AboutNetwork() {
  return (
    <svg viewBox="0 0 400 400" className="w-full max-w-md mx-auto" fill="none" role="img" aria-label="AI systems network">
      {/* outer ring */}
      <circle cx={C} cy={C} r="186" stroke="rgb(var(--border))" strokeWidth="1" />
      {/* inner rotating dashed ring */}
      <circle
        cx={C} cy={C} r="92"
        stroke="rgb(var(--accent) / 0.4)" strokeWidth="1" strokeDasharray="3 7"
        className="net-spin" style={{ transformBox: 'view-box', transformOrigin: '200px 200px' }}
      />
      {/* connection lines with flowing dashes */}
      {nodes.map((n) => (
        <line
          key={n.label}
          x1={C} y1={C} x2={n.x} y2={n.y}
          stroke="rgb(var(--accent) / 0.5)" strokeWidth="1" strokeDasharray="4 6"
          className="net-flow"
        />
      ))}
      {/* outer nodes */}
      {nodes.map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="31" fill="rgb(var(--surface))" stroke="rgb(var(--accent) / 0.6)" strokeWidth="1" />
          <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize="13" fontWeight="500" fill="rgb(var(--fg))">
            {n.label}
          </text>
        </g>
      ))}
      {/* center pulse halo */}
      <circle cx={C} cy={C} r="34" fill="rgb(var(--accent) / 0.3)" className="net-pulse" style={{ transformBox: 'view-box', transformOrigin: '200px 200px' }} />
      {/* center AI node — transparent with accent ring */}
      <circle cx={C} cy={C} r="34" fill="none" stroke="rgb(var(--accent))" strokeWidth="2" />
      <text x={C} y={C} textAnchor="middle" dominantBaseline="central" fontSize="20" fontWeight="700" fill="rgb(var(--accent))">
        AI
      </text>
    </svg>
  )
}
