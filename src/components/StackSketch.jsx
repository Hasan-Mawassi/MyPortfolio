// Small animated drawings, one per technology layer. They all share one 220×70 canvas, so every card is the same size.

const d = (s) => ({ animationDelay: `${s}s` })

function AiSketch() {
  const c1 = [18, 35, 52]
  const c2 = [12, 35, 58]
  const edges =
    c1.flatMap((a) => c2.map((b) => `M58 ${a}L98 ${b}`)).join('') + c2.map((b) => `M98 ${b}L138 35`).join('')
  return (
    <>
      <rect className="sk-box" x="2" y="10" width="34" height="50" rx="4" />
      <path className="sk-soft" d="M9 22h20M9 30h20M9 38h14M9 46h18" />
      <path className="sk-link" d="M37 35h13" />
      <path className="sk-soft" d={edges} />
      {c1.map((y) => (
        <circle key={`a${y}`} className="sk-node" cx="58" cy={y} r="4" style={d(0)} />
      ))}
      {c2.map((y) => (
        <circle key={`b${y}`} className="sk-node" cx="98" cy={y} r="4" style={d(0.45)} />
      ))}
      <circle className="sk-node" cx="138" cy="35" r="5" style={d(0.9)} />
      <path className="sk-link" d="M144 35h10" />
      <rect className="sk-box" x="156" y="16" width="60" height="38" rx="9" />
      <path className="sk-soft" d="M168 54l-5 8 12-8" />
      {[172, 186, 200].map((x, i) => (
        <circle key={x} className="sk-dot" cx={x} cy="35" r="3" style={d(i * 0.15)} />
      ))}
    </>
  )
}

function FrontendSketch() {
  const bars = [10, 16, 12, 19, 14]
  return (
    <>
      <rect className="sk-box" x="2" y="4" width="150" height="62" rx="5" />
      <path className="sk-soft" d="M2 14h150" />
      {[9, 15, 21].map((x) => (
        <circle key={x} className="sk-fill" cx={x} cy="9" r="1.6" />
      ))}
      <rect className="sk-soft" x="8" y="20" width="26" height="40" rx="3" />
      {[25, 32, 39].map((y, i) => (
        <rect key={y} className="sk-row" x="12" y={y} width="18" height="3" rx="1.5" style={d(i * 0.3)} />
      ))}
      <rect className="sk-row" x="40" y="20" width="106" height="7" rx="2" style={d(0.2)} />
      <rect className="sk-soft" x="40" y="32" width="50" height="28" rx="3" />
      {bars.map((h, i) => (
        <rect key={i} className="sk-bar" x={46 + i * 8} y={56 - h} width="5" height={h} rx="1" style={d(i * 0.2)} />
      ))}
      <rect className="sk-soft" x="96" y="32" width="50" height="28" rx="3" />
      {[39, 46, 53].map((y, i) => (
        <rect key={y} className="sk-row" x="102" y={y} width={i === 1 ? 30 : 38} height="3" rx="1.5" style={d(0.4 + i * 0.3)} />
      ))}
      <rect className="sk-box" x="168" y="2" width="40" height="66" rx="7" />
      <path className="sk-soft" d="M182 7h12" />
      <rect className="sk-row" x="174" y="13" width="28" height="9" rx="2" style={d(0.1)} />
      {[27, 34, 41].map((y, i) => (
        <rect key={y} className="sk-row" x="174" y={y} width={[28, 20, 25][i]} height="3" rx="1.5" style={d(0.5 + i * 0.25)} />
      ))}
      <rect className="sk-node" x="174" y="53" width="28" height="8" rx="4" style={d(1.2)} />
    </>
  )
}

function BackendSketch() {
  return (
    <>
      <rect className="sk-box" x="2" y="18" width="38" height="28" rx="3" />
      <path className="sk-soft" d="M0 50h42" />
      <path d="M15 27l-4 5 4 5M27 27l4 5-4 5M23 25l-4 14" />
      <path className="sk-soft" d="M42 32h20" />
      <circle className="sk-packet" cx="44" cy="32" r="2.2" style={{ '--d': '16px', ...d(0) }} />
      <path className="sk-box" d="M78 14l14 5v11c0 9-6 15-14 19-8-4-14-10-14-19V19z" />
      <path d="M72 31l4 4 8-9" />
      <path className="sk-soft" d="M93 32h19" />
      <circle className="sk-packet" cx="95" cy="32" r="2.2" style={{ '--d': '15px', ...d(0.6) }} />
      {[9, 26, 43].map((y, i) => (
        <g key={y}>
          <rect className="sk-box" x="114" y={y} width="46" height="14" rx="3" />
          <circle className="sk-led" cx="121" cy={y + 7} r="2" style={d(i * 0.45)} />
          <path className="sk-soft" d={`M128 ${y + 7}h24`} />
        </g>
      ))}
      <path className="sk-soft" d="M160 33h12M172 33L188 14M172 33h16M172 33L188 52" />
      <circle className="sk-packet" cx="162" cy="33" r="2.2" style={{ '--d': '24px', ...d(1.2) }} />
      {[9, 28, 47].map((y) => (
        <rect key={y} className="sk-box" x="190" y={y} width="26" height="10" rx="5" />
      ))}
    </>
  )
}

function DataSketch() {
  return (
    <>
      <rect className="sk-box" x="2" y="6" width="58" height="46" rx="5" />
      <rect className="sk-scan" x="3" y="19" width="56" height="10" style={d(0)} />
      <rect className="sk-scan" x="3" y="31" width="56" height="9" style={d(0.3)} />
      <rect className="sk-scan" x="3" y="42" width="56" height="9" style={d(0.6)} />
      <path className="sk-soft" d="M2 18h58M2 30h58M2 41h58M24 18v34" />
      <rect className="sk-box" x="74" y="18" width="50" height="40" rx="5" />
      <rect className="sk-scan" x="75" y="31" width="48" height="9" style={d(0.9)} />
      <rect className="sk-scan" x="75" y="42" width="48" height="15" style={d(1.2)} />
      <path className="sk-soft" d="M74 30h50M74 41h50M94 30v28" />
      <path className="sk-link" d="M60 24h14" />
      <path className="sk-link" d="M124 38h20" />
      <ellipse className="sk-node" cx="166" cy="16" rx="20" ry="6" style={d(1.5)} />
      <path d="M146 16v34c0 3.3 9 6 20 6s20-2.7 20-6V16M146 33c0 3.3 9 6 20 6s20-2.7 20-6" />
      <path className="sk-soft" d="M206 14l8 18-10 18M186 24l20-10M186 42l18 8" />
      <circle className="sk-node" cx="206" cy="14" r="3" style={d(1.8)} />
      <circle className="sk-node" cx="214" cy="32" r="3" style={d(2)} />
      <circle className="sk-node" cx="204" cy="50" r="3" style={d(2.2)} />
    </>
  )
}

function DevopsSketch() {
  const stages = [14, 58, 102, 146]
  return (
    <>
      <path className="sk-link" d="M25 35h22M69 35h22M113 35h22M157 35h11" />
      {stages.map((x, i) => (
        <circle key={x} className="sk-stage" cx={x} cy="35" r="11" style={d(i * 0.8)} />
      ))}
      <g className="sk-glyph">
        <circle cx="14" cy="35" r="3.5" />
        <path d="M5 35h5.5M17.5 35h5.5" />
        <path d="M54 30l-4 5 4 5M62 30l4 5-4 5" />
        <path d="M97 35l4 4 7-8" />
        <path d="M140 34h4v4h-4zM145 34h4v4h-4zM150 34h4v4h-4zM145 29h4v4h-4z" />
      </g>
      <g transform="translate(166 4) scale(2.1)">
        <path className="sk-box" d="M7 18a4.5 4.5 0 0 1-.7-8.94A6 6 0 0 1 17.9 8.5 4.75 4.75 0 0 1 17.5 18H7Z" />
      </g>
      <path className="sk-up" d="M192 36V24M187 29l5-5 5 5" />
    </>
  )
}

const SKETCH = { ai: AiSketch, frontend: FrontendSketch, backend: BackendSketch, data: DataSketch, devops: DevopsSketch }

export function StackSketch({ id }) {
  const S = SKETCH[id]
  return (
    <div className="module__sketch" aria-hidden="true">
      <svg className="sketch" viewBox="0 0 220 70">
        <S />
      </svg>
    </div>
  )
}
