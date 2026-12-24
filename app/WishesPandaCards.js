'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const OUTFIT_CONFIG = {
  '01': {
    creamTint: '#f5effd',
    borderTint: '#c084fc',
    cuffColor: '#a855f7',
    cuffTrim: '#e9d5ff',
    eyeStyle: 'serene',
    stampLabel: 'Sukoon Sealed 🐾',
  },
  '02': {
    creamTint: '#fef9e7',
    borderTint: '#f59e0b',
    cuffColor: '#d97706',
    cuffTrim: '#fde68a',
    eyeStyle: 'sparkle',
    stampLabel: 'Crown Sealed 🐾',
  },
  '03': {
    creamTint: '#fff5ed',
    borderTint: '#fb923c',
    cuffColor: '#f97316',
    cuffTrim: '#fed7aa',
    eyeStyle: 'sparkle',
    stampLabel: 'Cozy Hug 🐾',
  },
  '04': {
    creamTint: '#fdf0f6',
    borderTint: '#ec4899',
    cuffColor: '#ec4899',
    cuffTrim: '#fbcfe8',
    eyeStyle: 'wink',
    stampLabel: 'Sister Bond 🐾',
  },
  '05': {
    creamTint: '#eef8ff',
    borderTint: '#38bdf8',
    cuffColor: '#0284c7',
    cuffTrim: '#bae6fd',
    eyeStyle: 'sparkle',
    stampLabel: 'Dream High 🐾',
  },
  '06': {
    creamTint: '#fff2ef',
    borderTint: '#fb7185',
    cuffColor: '#f43f5e',
    cuffTrim: '#fde047',
    eyeStyle: 'excited',
    stampLabel: 'Birthday Hug 🐾',
  },
}

function FairyGarland() {
  const pennants = [
    { x: 60, y: 18, color: '#f9a8d4', rot: 7 },
    { x: 145, y: 31, color: '#fde68a', rot: 5 },
    { x: 235, y: 41, color: '#c084fc', rot: 3 },
    { x: 325, y: 48, color: '#bae6fd', rot: 2 },
    { x: 415, y: 52, color: '#fed7aa', rot: 1 },
    { x: 500, y: 54, color: '#f472b6', rot: 0 },
    { x: 585, y: 52, color: '#fde047', rot: -1 },
    { x: 675, y: 48, color: '#a7f3d0', rot: -2 },
    { x: 765, y: 41, color: '#e9d5ff', rot: -3 },
    { x: 855, y: 31, color: '#fda4af', rot: -5 },
    { x: 940, y: 18, color: '#fbbf24', rot: -7 },
  ]

  const bulbs = [28, 102, 190, 280, 370, 458, 542, 630, 720, 810, 898, 972]

  return (
    <div className="wishes-garland-wrap" aria-hidden="true">
      <svg viewBox="0 0 1000 84" preserveAspectRatio="none" className="wishes-garland-svg">
        {/* Soft glowing main wire */}
        <path
          d="M 0 8 Q 500 76 1000 8"
          fill="none"
          stroke="rgba(253, 230, 138, 0.55)"
          strokeWidth="2.2"
        />

        {/* Pastel bunting flags */}
        {pennants.map((p, idx) => (
          <polygon
            key={`flag-${idx}`}
            points={`${p.x - 16},${p.y} ${p.x + 16},${p.y} ${p.x},${p.y + 24}`}
            fill={p.color}
            opacity="0.92"
            transform={`rotate(${p.rot} ${p.x} ${p.y})`}
          />
        ))}

        {/* Warm twinkling fairy bulbs */}
        {bulbs.map((bx, idx) => {
          const t = bx / 1000
          const by = 2 * (1 - t) * t * 76 + (1 - t) * (1 - t) * 8 + t * t * 8
          return (
            <g
              key={`bulb-${idx}`}
              className="garland-bulb"
              style={{ animationDelay: `${(idx * 0.25).toFixed(2)}s` }}
            >
              <circle cx={bx} cy={by + 6} r="9" fill="rgba(254, 240, 138, 0.32)" />
              <circle cx={bx} cy={by + 6} r="4.2" fill="#fffbeb" />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

function DressedBabyPandaHead({ num, outfit, hugged }) {
  const uid = `wp-${num}`
  return (
    <svg viewBox="0 0 160 108" className="wish-panda-head-svg" aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-fur`} cx="48%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>
        <radialGradient id={`${uid}-dark`} cx="45%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#3f3f46" />
          <stop offset="65%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#09090b" />
        </radialGradient>
      </defs>

      {/* Outfit Shoulders behind card rim */}
      {num === '01' && (
        /* Lavender Cozy Hoodie Shoulders */
        <g>
          <path d="M 32 108 C 36 80, 124 80, 128 108 Z" fill="#a855f7" />
          <path d="M 48 86 Q 80 100 112 86" fill="none" stroke="#e9d5ff" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="70" y1="93" x2="70" y2="106" stroke="#f3e8ff" strokeWidth="2" strokeLinecap="round" />
          <line x1="90" y1="93" x2="90" y2="106" stroke="#f3e8ff" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {num === '02' && (
        /* Royal Gold & Velvet Cape */
        <g>
          <path d="M 26 108 C 30 78, 130 78, 134 108 Z" fill="#6d28d9" />
          <path d="M 42 84 Q 80 96 118 84 L 114 96 Q 80 105 46 96 Z" fill="#fbbf24" />
          <circle cx="80" cy="94" r="5" fill="#e11d48" stroke="#fef08a" strokeWidth="1.4" />
        </g>
      )}
      {num === '03' && (
        /* Cream Knit Sweater + Peach Fuzzy Scarf */
        <g>
          <path d="M 32 108 C 36 80, 124 80, 128 108 Z" fill="#fde68a" />
          <path d="M 44 82 Q 80 98 116 82 L 118 96 Q 80 108 42 96 Z" fill="#fb923c" />
          <rect x="92" y="88" width="12" height="18" rx="4" fill="#fdba74" />
        </g>
      )}
      {num === '04' && (
        /* Sakura Pink Polka Vest + Satin Bowtie */
        <g>
          <path d="M 32 108 C 36 80, 124 80, 128 108 Z" fill="#f472b6" />
          <circle cx="52" cy="96" r="2.2" fill="#fdf2f8" opacity="0.85" />
          <circle cx="108" cy="96" r="2.2" fill="#fdf2f8" opacity="0.85" />
          <polygon points="80,92 66,84 66,100" fill="#db2777" />
          <polygon points="80,92 94,84 94,100" fill="#db2777" />
          <circle cx="80" cy="92" r="4" fill="#fbcfe8" />
        </g>
      )}
      {num === '05' && (
        /* Sky-Blue Pilot Jacket */
        <g>
          <path d="M 32 108 C 36 80, 124 80, 128 108 Z" fill="#0284c7" />
          <path d="M 52 84 L 74 96 L 74 108 L 44 108 Z" fill="#38bdf8" />
          <path d="M 108 84 L 86 96 L 86 108 L 116 108 Z" fill="#38bdf8" />
          <polygon points="56,94 58,99 63,99 59,102 60,106 56,103 52,106 53,102 49,99 54,99" fill="#fde047" />
        </g>
      )}
      {num === '06' && (
        /* Coral Birthday Ribbon Collar */
        <g>
          <path d="M 32 108 C 36 80, 124 80, 128 108 Z" fill="#fb7185" />
          <path d="M 46 86 Q 58 96 68 86 Q 80 96 92 86 Q 102 96 114 86" fill="none" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {/* Fluffy Ears */}
      <g className="wish-panda-ears">
        <circle cx="43" cy="36" r="15" fill={`url(#${uid}-dark)`} />
        <circle cx="44" cy="38" r="7" fill="#52525b" opacity="0.6" />
        <circle cx="117" cy="36" r="15" fill={`url(#${uid}-dark)`} />
        <circle cx="116" cy="38" r="7" fill="#52525b" opacity="0.6" />
      </g>

      {/* Cute Chubby Panda Head */}
      <path
        d="M 80 22 C 102 22, 124 32, 126 56 C 128 76, 110 88, 80 88 C 50 88, 32 76, 34 56 C 36 32, 58 22, 80 22 Z"
        fill={`url(#${uid}-fur)`}
      />

      {/* Eye Patches */}
      <ellipse cx="60" cy="54" rx="12" ry="14" transform="rotate(-14 60 54)" fill={`url(#${uid}-dark)`} />
      <ellipse cx="100" cy="54" rx="12" ry="14" transform="rotate(14 100 54)" fill={`url(#${uid}-dark)`} />

      {/* Expressive Eyes per Outfit */}
      {outfit.eyeStyle === 'serene' || hugged ? (
        <g stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M 54 55 Q 60 47 66 55" />
          <path d="M 94 55 Q 100 47 106 55" />
        </g>
      ) : outfit.eyeStyle === 'wink' ? (
        <g>
          <circle cx="60" cy="54" r="5" fill="#ffffff" />
          <circle cx="60" cy="54" r="2.8" fill="#09090b" />
          <circle cx="58.6" cy="52.4" r="1.4" fill="#ffffff" />
          <path d="M 94 53 Q 100 47 106 54" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </g>
      ) : (
        <g>
          <circle cx="60" cy="54" r="5" fill="#09090b" />
          <circle cx="58" cy="51.5" r="2.1" fill="#ffffff" />
          <circle cx="62" cy="56" r="1.1" fill="#ffffff" />
          <circle cx="100" cy="54" r="5" fill="#09090b" />
          <circle cx="98" cy="51.5" r="2.1" fill="#ffffff" />
          <circle cx="102" cy="56" r="1.1" fill="#ffffff" />
        </g>
      )}

      {/* Rosy Cheeks */}
      <ellipse cx="45" cy="67" rx="8.5" ry="5" fill="#fb7185" opacity={hugged ? 0.78 : 0.45} />
      <ellipse cx="115" cy="67" rx="8.5" ry="5" fill="#fb7185" opacity={hugged ? 0.78 : 0.45} />

      {/* Muzzle, Shiny Nose & Smile */}
      <ellipse cx="80" cy="68" rx="15" ry="10" fill="#ffffff" opacity="0.92" />
      <ellipse cx="80" cy="64" rx="5.5" ry="3.5" fill="#18181b" />
      {outfit.eyeStyle === 'excited' || hugged ? (
        <path d="M 73 70 Q 80 80 87 70 Z" fill="#fb7185" stroke="#18181b" strokeWidth="1.5" />
      ) : (
        <path d="M 74 71 Q 80 76 86 71" fill="none" stroke="#18181b" strokeWidth="1.9" strokeLinecap="round" />
      )}

      {/* ── Outfit Headwear ── */}
      {num === '01' && (
        /* Cute 5-petal Sakura Flower Hairpin */
        <g transform="translate(108, 30)">
          <circle cx="0" cy="-5" r="4" fill="#f9a8d4" />
          <circle cx="5" cy="-1" r="4" fill="#f472b6" />
          <circle cx="3" cy="5" r="4" fill="#f9a8d4" />
          <circle cx="-3" cy="5" r="4" fill="#f472b6" />
          <circle cx="-5" cy="-1" r="4" fill="#f9a8d4" />
          <circle cx="0" cy="0" r="2.8" fill="#fde047" />
        </g>
      )}
      {num === '02' && (
        /* Tiny Sparkling Royal Gold Crown */
        <g transform="translate(62, 5)">
          <polygon points="2,18 6,4 14,12 18,0 22,12 30,4 34,18" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
          <circle cx="18" cy="13" r="2.2" fill="#e11d48" />
        </g>
      )}
      {num === '05' && (
        /* Cool Sky-Blue Aviator Goggles on Forehead */
        <g transform="translate(46, 20)">
          <line x1="-2" y1="9" x2="70" y2="9" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="4" y="2" width="24" height="14" rx="6" fill="#bae6fd" stroke="#475569" strokeWidth="2.4" />
          <rect x="40" y="2" width="24" height="14" rx="6" fill="#bae6fd" stroke="#475569" strokeWidth="2.4" />
          <line x1="9" y1="6" x2="15" y2="11" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <line x1="45" y1="6" x2="51" y2="11" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {num === '06' && (
        /* Polka-Dot Birthday Cone Party Hat + Pom-Pom */
        <g transform="translate(61, 1)">
          <polygon points="19,2 34,26 4,26" fill="#fb7185" stroke="#be123c" strokeWidth="1.2" />
          <line x1="10" y1="16" x2="28" y2="16" stroke="#fde047" strokeWidth="2.5" />
          <circle cx="19" cy="2" r="4.5" fill="#fef08a" />
        </g>
      )}
    </svg>
  )
}

function BabyPandaFrontPaws({ outfit }) {
  return (
    <svg viewBox="0 0 180 42" className="wish-panda-paws-svg" aria-hidden="true">
      {/* Outfit Sleeve Cuffs hugging the placard */}
      <ellipse cx="32" cy="18" rx="19" ry="11" fill={outfit.cuffColor} stroke={outfit.cuffTrim} strokeWidth="2" />
      <ellipse cx="148" cy="18" rx="19" ry="11" fill={outfit.cuffColor} stroke={outfit.cuffTrim} strokeWidth="2" />

      {/* Left Front Paw resting over top rim */}
      <ellipse cx="34" cy="24" rx="18" ry="13" fill="#18181b" />
      <ellipse cx="34" cy="26" rx="7" ry="5" fill="#f5b7c2" opacity="0.88" />
      <circle cx="25" cy="19" r="2.2" fill="#f5b7c2" opacity="0.85" />
      <circle cx="34" cy="17" r="2.4" fill="#f5b7c2" opacity="0.85" />
      <circle cx="43" cy="19" r="2.2" fill="#f5b7c2" opacity="0.85" />

      {/* Right Front Paw resting over top rim */}
      <ellipse cx="146" cy="24" rx="18" ry="13" fill="#18181b" />
      <ellipse cx="146" cy="26" rx="7" ry="5" fill="#f5b7c2" opacity="0.88" />
      <circle cx="137" cy="19" r="2.2" fill="#f5b7c2" opacity="0.85" />
      <circle cx="146" cy="17" r="2.4" fill="#f5b7c2" opacity="0.85" />
      <circle cx="155" cy="19" r="2.2" fill="#f5b7c2" opacity="0.85" />
    </svg>
  )
}

export default function WishesPandaCards({ wishes }) {
  const [huggedNums, setHuggedNums] = useState([])
  const [celebrationBursts, setCelebrationBursts] = useState([])
  const [cardHeartBursts, setCardHeartBursts] = useState([])
  const burstTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current)
    }
  }, [])

  const triggerPartyShower = useCallback(() => {
    const icons = ['🎉', '🐾', '💖', '✨', '🌸', '🎂']
    const items = Array.from({ length: 28 }, (_, idx) => ({
      id: `${Date.now()}-${idx}`,
      left: 6 + ((idx * 13) % 88),
      delay: `${(idx % 6) * 0.08}s`,
      icon: icons[idx % icons.length],
    }))
    setCelebrationBursts(items)
    if (burstTimerRef.current) clearTimeout(burstTimerRef.current)
    burstTimerRef.current = setTimeout(() => setCelebrationBursts([]), 2600)
  }, [])

  const spawnCardHearts = useCallback((num) => {
    const icons = ['💕', '🐾', '🌸', '✨', '💖']
    const batch = Array.from({ length: 6 }, (_, idx) => ({
      id: `${Date.now()}-${num}-${idx}`,
      num,
      icon: icons[idx % icons.length],
      left: 18 + idx * 12,
      dx: `${Math.round((idx - 2.5) * 18)}px`,
      dy: `${-42 - (idx % 3) * 16}px`,
    }))
    setCardHeartBursts((prev) => [...prev.slice(-18), ...batch])
    setTimeout(() => {
      const ids = new Set(batch.map((b) => b.id))
      setCardHeartBursts((prev) => prev.filter((item) => !ids.has(item.id)))
    }, 1150)
  }, [])

  const toggleHug = (num) => {
    const exists = huggedNums.includes(num)
    const next = exists ? huggedNums.filter((item) => item !== num) : [...huggedNums, num]
    setHuggedNums(next)
    if (!exists) {
      spawnCardHearts(num)
      if (next.length === wishes.length) {
        triggerPartyShower()
      }
    }
  }

  const allCollected = huggedNums.length === wishes.length

  return (
    <section className="wishes-section" id="wishes">
      <FairyGarland />

      {/* Celebratory shower when all 6 Pandas are hugged */}
      {celebrationBursts.length > 0 && (
        <div className="wishes-confetti-rain" aria-hidden="true">
          {celebrationBursts.map((item) => (
            <span
              key={item.id}
              className="wishes-confetti-drop"
              style={{ left: `${item.left}%`, animationDelay: item.delay }}
            >
              {item.icon}
            </span>
          ))}
        </div>
      )}

      <div className="wishes-header">
        <p className="section-tag">💝 Dil Se Nikli Duaayein Badi Sis Ke Liye</p>
        <h2 className="section-heading wishes-heading">
          Jo dil ne maanga, woh sab aapke liye ✨
        </h2>
        <p className="section-sub">
          Har card ek cute Baby Panda ne aapke liye pakda hai — tap any card to claim a birthday paw hug!
        </p>

        {/* Birthday Hugs Collected Counter */}
        <div
          className={`wishes-hugs-tracker ${allCollected ? 'is-complete' : ''}`}
          role="status"
          aria-live="polite"
        >
          {allCollected ? (
            <span>🎉 All 6 Birthday Panda Hugs Collected! Love you Big Sis 💖</span>
          ) : (
            <span>🐾 Birthday Hugs Collected: <strong>{huggedNums.length} / {wishes.length}</strong> ✨</span>
          )}
        </div>
      </div>

      <div className="wishes-grid">
        {wishes.map((w, i) => {
          const outfit = OUTFIT_CONFIG[w.num] || OUTFIT_CONFIG['01']
          const isHugged = huggedNums.includes(w.num)
          const tiltDeg = i % 2 === 0 ? '-1.1deg' : '1.1deg'

          return (
            <div
              key={w.num}
              className={`wish-placard-slot ${isHugged ? 'is-hugged' : ''}`}
              style={{
                '--wish-accent': w.accent,
                '--wish-glow': w.glow,
                '--wish-cream-tint': outfit.creamTint,
                '--wish-border': outfit.borderTint,
                '--wish-tilt': tiltDeg,
              }}
            >
              {/* Per-card floating hug heart bursts */}
              <div className="wish-card-bursts" aria-hidden="true">
                {cardHeartBursts
                  .filter((h) => h.num === w.num)
                  .map((h) => (
                    <span
                      key={h.id}
                      className="wish-card-heart"
                      style={{
                        left: `${h.left}%`,
                        '--hx': h.dx,
                        '--hy': h.dy,
                      }}
                    >
                      {h.icon}
                    </span>
                  ))}
              </div>
              {/* 1. Baby Panda peeking from behind top rim */}
              <div className="wish-panda-head">
                <DressedBabyPandaHead num={w.num} outfit={outfit} hugged={isHugged} />
              </div>

              {/* 2. Soft Cream / Pastel Placard */}
              <article className="wish-card">
                <div className="wish-card-inner-stitch">
                  <div className="wish-card-top">
                    <span className="wish-badge-pill">
                      {w.icon} {w.badge}
                    </span>
                    <span className="wish-num">{w.num}</span>
                  </div>

                  <h3 className="wish-title">{w.title}</h3>
                  <p className="wish-text">{w.text}</p>

                  <div className="wish-card-footer">
                    <button
                      type="button"
                      className={`wish-hug-btn ${isHugged ? 'is-claimed' : ''}`}
                      onClick={() => toggleHug(w.num)}
                      aria-pressed={isHugged}
                    >
                      {isHugged ? '💖 Hug Received!' : '🐾 Tap for Panda Hug'}
                    </button>

                    {isHugged && (
                      <span className="wish-paw-stamp" aria-hidden="true">
                        {outfit.stampLabel}
                      </span>
                    )}
                  </div>
                </div>
              </article>

              {/* 3. Fuzzy Front Paws + Outfit Cuffs resting over card top edge */}
              <div className="wish-panda-paws">
                <BabyPandaFrontPaws outfit={outfit} />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
