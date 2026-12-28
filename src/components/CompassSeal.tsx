const RING_LABEL = 'LXY  •  PLAN  •  DESIGN  •  BUILD  •  TRANSFORM  •  '

export default function CompassSeal({ fading = false }: { fading?: boolean }) {
  const chars = RING_LABEL.split('')
  const step = 360 / chars.length

  return (
    <div className={`grimoire-boot-compass ${fading ? 'is-fading' : ''}`} aria-hidden="true">
      <svg className="grimoire-boot-compass-svg" viewBox="0 0 400 400">
        <g className="grimoire-boot-compass-outer">
          <circle cx="200" cy="200" r="178" fill="none" stroke="#D4AF78" strokeWidth="1.6" opacity="0.82" />
          <circle
            cx="200"
            cy="200"
            r="164"
            fill="none"
            stroke="#D4AF78"
            strokeWidth="1.1"
            strokeDasharray="3.2 6.4"
            opacity="0.7"
          />
          {chars.map((ch, i) => (
            <text
              key={`${ch}-${i}`}
              x="200"
              y="28"
              fill="#E6C589"
              fontSize="11"
              fontFamily='"JetBrains Mono", monospace'
              fontWeight="600"
              textAnchor="middle"
              dominantBaseline="middle"
              transform={`rotate(${i * step} 200 200)`}
            >
              {ch}
            </text>
          ))}
        </g>
        <g className="grimoire-boot-compass-inner">
          <circle cx="200" cy="200" r="142" fill="none" stroke="#D4AF78" strokeWidth="1.5" opacity="0.85" />
          <circle cx="200" cy="200" r="128" fill="none" stroke="#E6C589" strokeWidth="0.8" opacity="0.55" />
          {Array.from({ length: 72 }, (_, i) => {
            const major = i % 6 === 0
            const inner = major ? 128 : 134
            return (
              <line
                key={i}
                x1="200"
                y1={200 - inner}
                x2="200"
                y2="58"
                stroke="#D4AF78"
                strokeWidth={major ? 1.4 : 0.7}
                opacity={major ? 0.9 : 0.4}
                transform={`rotate(${i * 5} 200 200)`}
              />
            )
          })}
          <circle cx="200" cy="200" r="42" fill="none" stroke="#E6C589" strokeWidth="1.1" opacity="0.6" />
          {Array.from({ length: 8 }, (_, i) => (
            <line
              key={i}
              x1="200"
              y1="158"
              x2="200"
              y2="72"
              stroke="#D4AF78"
              strokeWidth="0.8"
              opacity="0.35"
              transform={`rotate(${i * 45} 200 200)`}
            />
          ))}
        </g>
        <circle cx="200" cy="200" r="7" fill="#E6C589" opacity="0.9" />
      </svg>
    </div>
  )
}
