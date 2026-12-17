'use client'

import { useState } from 'react'

const POND_LOTUSES = [
  {
    id: 'sakura',
    name: 'Sakura Grace',
    petalOuter: '#ec4899',
    petalMid: '#f472b6',
    petalInner: '#fbcfe8',
    core: '#fde047',
    pad: '#115e59',
    glow: 'rgba(244, 114, 182, 0.55)',
    blessing: 'Ghar ki sabse strong & loving pillar — aapke bina sab adhoora hai.',
    width: 126,
  },
  {
    id: 'pearl',
    name: 'Pearl Sukoon',
    petalOuter: '#e2c290',
    petalMid: '#fef3c7',
    petalInner: '#fffbeb',
    core: '#fbbf24',
    pad: '#0f766e',
    glow: 'rgba(254, 243, 199, 0.5)',
    blessing: 'Aapki ek muskaan se ghar ka poora mahaul sukoon se bhar jaata hai.',
    width: 118,
  },
  {
    id: 'champagne',
    name: 'Golden Guiding Light',
    petalOuter: '#d97706',
    petalMid: '#fbbf24',
    petalInner: '#fef08a',
    core: '#fffbeb',
    pad: '#134e4a',
    glow: 'rgba(251, 191, 36, 0.62)',
    blessing: 'Har mushkil mod par aapne hamesha sahi raasta aur himmat dikhayi hai.',
    width: 142,
  },
  {
    id: 'sky',
    name: 'Gentle Wisdom',
    petalOuter: '#0284c7',
    petalMid: '#38bdf8',
    petalInner: '#e0f2fe',
    core: '#fde047',
    pad: '#155e75',
    glow: 'rgba(56, 189, 248, 0.5)',
    blessing: 'Bina kahe har zaroorat aur dil ki baat samajh lena — sirf aap kar sakti ho.',
    width: 120,
  },
  {
    id: 'lavender',
    name: 'Panda Warmth',
    petalOuter: '#9333ea',
    petalMid: '#c084fc',
    petalInner: '#f3e8ff',
    core: '#fbbf24',
    pad: '#1e3a5f',
    glow: 'rgba(192, 132, 252, 0.55)',
    blessing: 'Chahe duniya kitni bhi busy ho, aapke paas hamesha ek safe comfort zone hai.',
    width: 124,
  },
]

function SacredPondLotus({ lotus, active, uid }) {
  const gradOuter = `pond-outer-${uid}`
  const gradInner = `pond-inner-${uid}`
  return (
    <svg
      viewBox="0 0 220 175"
      width={lotus.width}
      height={Math.round(lotus.width * 0.8)}
      className="pond-lotus-svg"
      aria-hidden="true"
      style={{
        filter: active
          ? `drop-shadow(0 0 22px ${lotus.glow}) drop-shadow(0 6px 14px rgba(0,0,0,0.45))`
          : `drop-shadow(0 0 10px ${lotus.glow}) drop-shadow(0 4px 10px rgba(0,0,0,0.35))`,
      }}
    >
      <defs>
        <linearGradient id={gradOuter} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={lotus.petalInner} />
          <stop offset="55%" stopColor={lotus.petalMid} />
          <stop offset="100%" stopColor={lotus.petalOuter} />
        </linearGradient>
        <linearGradient id={gradInner} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="55%" stopColor={lotus.petalInner} />
          <stop offset="100%" stopColor={lotus.petalMid} />
        </linearGradient>
      </defs>

      {/* Water ripple rings */}
      <ellipse
        cx="110"
        cy="138"
        rx={active ? 92 : 80}
        ry={active ? 22 : 18}
        fill="none"
        stroke="rgba(186, 230, 253, 0.35)"
        strokeWidth="1.2"
        className="pond-ripple-outer"
      />
      <ellipse
        cx="110"
        cy="138"
        rx="64"
        ry="14"
        fill="none"
        stroke="rgba(251, 191, 36, 0.25)"
        strokeWidth="1"
      />

      {/* Floating botanical lily pad */}
      <path
        d="M 38 136 C 36 116, 176 114, 182 135 C 185 150, 145 158, 108 156 C 72 155, 40 148, 38 136 Z"
        fill={lotus.pad}
        opacity="0.9"
      />
      <path
        d="M 110 135 L 176 128 L 172 138 Z"
        fill="#0b1524"
        opacity="0.7"
      />

      {/* Back / outer lotus petals */}
      <path
        d="M 110 128 C 72 124, 38 96, 36 74 C 66 76, 94 96, 110 128 Z"
        fill={`url(#${gradOuter})`}
        opacity="0.9"
      />
      <path
        d="M 110 128 C 148 124, 182 96, 184 74 C 154 76, 126 96, 110 128 Z"
        fill={`url(#${gradOuter})`}
        opacity="0.9"
      />
      <path
        d="M 110 128 C 68 110, 58 64, 70 38 C 92 58, 106 90, 110 128 Z"
        fill={`url(#${gradOuter})`}
      />
      <path
        d="M 110 128 C 152 110, 162 64, 150 38 C 128 58, 114 90, 110 128 Z"
        fill={`url(#${gradOuter})`}
      />

      {/* Mid-crown lotus petals */}
      <path
        d="M 110 128 C 80 100, 82 50, 110 20 C 138 50, 140 100, 110 128 Z"
        fill={`url(#${gradInner})`}
      />
      <path
        d="M 110 130 C 86 112, 76 80, 84 56 C 98 76, 106 102, 110 130 Z"
        fill={`url(#${gradInner})`}
        opacity="0.92"
      />
      <path
        d="M 110 130 C 134 112, 144 80, 136 56 C 122 76, 114 102, 110 130 Z"
        fill={`url(#${gradInner})`}
        opacity="0.92"
      />

      {/* Glowing golden stamen crown */}
      <ellipse cx="110" cy="112" rx="16" ry="7" fill={lotus.core} opacity="0.92" />
      <circle cx="110" cy="108" r="5" fill="#fffbeb" opacity="0.95" />
    </svg>
  )
}

export default function SanctuaryPond() {
  const [activeIdx, setActiveIdx] = useState(2)
  const activeLotus = POND_LOTUSES[activeIdx]

  return (
    <section className="garden-section" id="garden">
      <div className="pond-ambient-glow" aria-hidden="true" />

      <div className="garden-header reveal">
        <p className="section-tag">🌸 A Tranquil Twilight Sanctuary 🌸</p>
        <h2 className="section-heading">Your Peaceful Wishing Pond</h2>
        <p className="section-sub">
          &ldquo;Phoolon ki tarah khilti aur chandni ki tarah sukoon deti rahein aap — tap any lotus to reveal a note.&rdquo;
        </p>
      </div>

      <div className="flower-garden reveal">
        {POND_LOTUSES.map((lotus, idx) => {
          const isActive = idx === activeIdx
          return (
            <button
              key={lotus.id}
              type="button"
              className={`garden-flower-wrap ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
              aria-pressed={isActive}
              aria-label={`${lotus.name}: ${lotus.blessing}`}
              style={{ animationDelay: `${idx * 0.35}s` }}
            >
              <SacredPondLotus lotus={lotus} active={isActive} uid={lotus.id} />
              <span className="pond-lotus-label">{lotus.name}</span>
            </button>
          )
        })}
      </div>

      <div className="pond-blessing-card reveal" role="status" aria-live="polite">
        <span className="pond-blessing-pill">{activeLotus.name}</span>
        <p className="pond-blessing-text">&ldquo;{activeLotus.blessing}&rdquo;</p>
      </div>
    </section>
  )
}
