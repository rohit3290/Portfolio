import React from 'react';

export function ProjectArt({ variant = 'orbital', color = '#00f5d4', title = '' }) {
  const id = `art-${variant}-${title.replace(/[^a-z0-9]/gi, '').slice(0, 8)}`;

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-[#07090e]">
      {/* Radial ambient glow */}
      <div
        className="absolute inset-0 opacity-40 transition-transform duration-700 group-hover:scale-125"
        style={{
          background: `radial-gradient(circle at 30% 25%, ${color}55 0%, transparent 58%), radial-gradient(circle at 80% 85%, ${color}2a 0%, transparent 55%)`
        }}
      />

      <svg
        viewBox="0 0 400 220"
        className="relative z-[1] h-full w-full transition-transform duration-700 group-hover:scale-105"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${id}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {variant === 'orbital' && (
          <g fill="none" stroke={`url(#${id}-grad)`}>
            <circle cx="200" cy="110" r="34" strokeWidth="1.5" />
            <circle cx="200" cy="110" r="14" fill={color} fillOpacity="0.35" stroke="none" />
            <ellipse cx="200" cy="110" rx="110" ry="38" transform="rotate(-18 200 110)" strokeWidth="1.2" opacity="0.85" />
            <ellipse cx="200" cy="110" rx="140" ry="52" transform="rotate(22 200 110)" strokeWidth="1" opacity="0.5" strokeDasharray="6 6" />
            <circle cx="305" cy="84" r="5" fill={color} stroke="none" />
            <circle cx="98" cy="136" r="4" fill="#fff" stroke="none" />
            <circle cx="242" cy="56" r="3.5" fill={color} stroke="none" />
          </g>
        )}

        {variant === 'grid' && (
          <g fill="none">
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={20 + i * 24}
                x2="400"
                y2={20 + i * 24}
                stroke={color}
                strokeOpacity={0.08 + (i % 3) * 0.05}
              />
            ))}
            {Array.from({ length: 14 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={i * 32}
                y1="0"
                x2={i * 32}
                y2="220"
                stroke={color}
                strokeOpacity="0.09"
              />
            ))}
            <polyline
              points="20,165 75,140 120,152 175,88 225,112 280,58 335,74 385,38"
              stroke={color}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon
              points="20,165 75,140 120,152 175,88 225,112 280,58 335,74 385,38 385,220 20,220"
              fill={color}
              fillOpacity="0.12"
            />
            {[[175, 88], [280, 58], [385, 38]].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5" fill="#fff" stroke={color} strokeWidth="2.5" />
            ))}
          </g>
        )}

        {variant === 'waves' && (
          <g fill="none">
            {Array.from({ length: 6 }).map((_, i) => {
              const y = 60 + i * 18;
              return (
                <path
                  key={i}
                  d={`M -10 ${y} C 80 ${y - 45 + i * 8}, 160 ${y + 45 - i * 6}, 240 ${y} S 360 ${y - 40}, 420 ${y}`}
                  stroke={color}
                  strokeWidth={i === 2 ? '2.4' : '1.1'}
                  strokeOpacity={0.22 + i * 0.12}
                />
              );
            })}
          </g>
        )}

        {variant === 'prism' && (
          <g fill="none" stroke={`url(#${id}-grad)`} strokeWidth="1.4">
            <polygon points="200,26 290,174 110,174" fill={color} fillOpacity="0.09" />
            <polygon points="200,52 264,160 136,160" opacity="0.65" />
            <polygon points="200,26 200,174 290,174" fill={color} fillOpacity="0.12" />
            <line x1="60" y1="110" x2="340" y2="110" strokeDasharray="5 5" opacity="0.45" />
            <circle cx="200" cy="110" r="6" fill="#fff" stroke="none" />
          </g>
        )}

        {variant === 'rings' && (
          <g fill="none" stroke={color}>
            {[28, 52, 76, 102, 128].map((r, i) => (
              <circle
                key={r}
                cx="200"
                cy="110"
                r={r}
                strokeWidth={i % 2 === 0 ? '2' : '1'}
                strokeOpacity={0.9 - i * 0.16}
                strokeDasharray={i === 3 ? '12 8' : undefined}
              />
            ))}
            <circle cx="200" cy="110" r="10" fill={color} />
          </g>
        )}

        {variant === 'nodes' && (
          <g>
            {[
              [80, 62, 190, 96],
              [190, 96, 315, 55],
              [190, 96, 145, 168],
              [190, 96, 285, 162],
              [80, 62, 145, 168],
              [315, 55, 285, 162]
            ].map(([x1, y1, x2, y2], i) => (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={color}
                strokeOpacity="0.45"
                strokeWidth="1.4"
              />
            ))}
            {[
              [80, 62, 9],
              [190, 96, 15],
              [315, 55, 10],
              [145, 168, 8],
              [285, 162, 11]
            ].map(([cx, cy, r], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r={r + 5} fill={color} fillOpacity="0.16" />
                <circle cx={cx} cy={cy} r={r} fill={i === 1 ? color : '#0b0d12'} stroke={color} strokeWidth="2" />
              </g>
            ))}
          </g>
        )}
      </svg>

      {/* Subtle scanline sweep */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 opacity-20 animate-scanline"
        style={{
          background: `linear-gradient(180deg, transparent, ${color}, transparent)`
        }}
      />
    </div>
  );
}
