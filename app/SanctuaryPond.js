'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const POND_LOTUSES = [
  {
    id: 'sakura',
    slot: 'slot-1',
    name: 'Sakura Grace',
    petalOuter: '#ec4899',
    petalMid: '#f472b6',
    petalInner: '#fbcfe8',
    core: '#fde047',
    pad: '#115e59',
    glow: 'rgba(244, 114, 182, 0.65)',
    blessing: 'Ghar ki sabse strong & loving pillar — aapke bina sab adhoora hai.',
  },
  {
    id: 'pearl',
    slot: 'slot-2',
    name: 'Pearl Sukoon',
    petalOuter: '#d6b482',
    petalMid: '#fef3c7',
    petalInner: '#fffbeb',
    core: '#fbbf24',
    pad: '#0f766e',
    glow: 'rgba(254, 243, 199, 0.6)',
    blessing: 'Aapki ek muskaan se ghar ka poora mahaul sukoon se bhar jaata hai.',
  },
  {
    id: 'champagne',
    slot: 'slot-3',
    name: 'Golden Guiding Light',
    petalOuter: '#d97706',
    petalMid: '#fbbf24',
    petalInner: '#fef08a',
    core: '#fffbeb',
    pad: '#134e4a',
    glow: 'rgba(251, 191, 36, 0.72)',
    blessing: 'Har mushkil mod par aapne hamesha sahi raasta aur himmat dikhayi hai.',
  },
  {
    id: 'sky',
    slot: 'slot-4',
    name: 'Gentle Wisdom',
    petalOuter: '#0284c7',
    petalMid: '#38bdf8',
    petalInner: '#e0f2fe',
    core: '#fde047',
    pad: '#155e75',
    glow: 'rgba(56, 189, 248, 0.62)',
    blessing: 'Bina kahe har zaroorat aur dil ki baat samajh lena — sirf aap kar sakti ho.',
  },
  {
    id: 'lavender',
    slot: 'slot-5',
    name: 'Panda Warmth',
    petalOuter: '#9333ea',
    petalMid: '#c084fc',
    petalInner: '#f3e8ff',
    core: '#fbbf24',
    pad: '#1e3a5f',
    glow: 'rgba(192, 132, 252, 0.64)',
    blessing: 'Chahe duniya kitni bhi busy ho, aapke paas hamesha ek safe comfort zone hai.',
  },
]

const LANTERN_SLOTS = [
  { left: 23, top: 47 },
  { left: 77, top: 46 },
  { left: 40, top: 41 },
  { left: 60, top: 41 },
  { left: 32, top: 61 },
  { left: 67, top: 60 },
  { left: 50, top: 38 },
  { left: 84, top: 64 },
  { left: 24, top: 68 },
  { left: 56, top: 72 },
]

function SacredPondLotus({ lotus, active, uid }) {
  const gradOuter = `pond-outer-${uid}`
  const gradInner = `pond-inner-${uid}`
  return (
    <svg
      viewBox="0 0 220 190"
      className="pond-lotus-svg"
      aria-hidden="true"
      style={{
        filter: active
          ? `drop-shadow(0 0 20px ${lotus.glow}) drop-shadow(0 8px 14px rgba(0,0,0,0.45))`
          : `drop-shadow(0 0 9px ${lotus.glow}) drop-shadow(0 4px 10px rgba(0,0,0,0.35))`,
      }}
    >
      <defs>
        <linearGradient id={gradOuter} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={lotus.petalInner} />
          <stop offset="55%" stopColor={lotus.petalMid} />
          <stop offset="100%" stopColor={lotus.petalOuter} />
        </linearGradient>
        <linearGradient id={gradInner} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="55%" stopColor={lotus.petalInner} />
          <stop offset="100%" stopColor={lotus.petalMid} />
        </linearGradient>
      </defs>

      {/* Subtle inverted water reflection beneath the lily pad */}
      <g transform="translate(0, 276) scale(1, -0.36)" opacity={active ? 0.34 : 0.2}>
        <ellipse cx="110" cy="100" rx="52" ry="30" fill={lotus.petalMid} />
        <ellipse cx="110" cy="102" rx="22" ry="12" fill={lotus.core} />
      </g>

      {/* Concentric water ripple rings around pad */}
      <ellipse
        cx="110"
        cy="138"
        rx={active ? 94 : 76}
        ry={active ? 22 : 16}
        fill="none"
        stroke={active ? lotus.petalInner : 'rgba(186, 230, 253, 0.34)'}
        strokeWidth={active ? '1.6' : '1.1'}
        opacity={active ? 0.72 : 0.45}
        className="pond-ripple-outer"
      />
      {active && (
        <ellipse
          cx="110"
          cy="138"
          rx="106"
          ry="26"
          fill="none"
          stroke={lotus.core}
          strokeWidth="1"
          opacity="0.45"
          className="pond-active-ring-pulse"
        />
      )}

      {/* Botanical Lily Pad */}
      <path
        d="M 38 136 C 36 116, 176 114, 182 135 C 185 150, 145 158, 108 156 C 72 155, 40 148, 38 136 Z"
        fill={lotus.pad}
        opacity="0.92"
      />
      <path d="M 110 135 L 176 128 L 172 138 Z" fill="#091526" opacity="0.72" />

      {/* Outer lotus petals */}
      <path d="M 110 128 C 72 124, 38 96, 36 74 C 66 76, 94 96, 110 128 Z" fill={`url(#${gradOuter})`} opacity="0.9" />
      <path d="M 110 128 C 148 124, 182 96, 184 74 C 154 76, 126 96, 110 128 Z" fill={`url(#${gradOuter})`} opacity="0.9" />
      <path d="M 110 128 C 68 110, 58 64, 70 38 C 92 58, 106 90, 110 128 Z" fill={`url(#${gradOuter})`} />
      <path d="M 110 128 C 152 110, 162 64, 150 38 C 128 58, 114 90, 110 128 Z" fill={`url(#${gradOuter})`} />

      {/* Inner lotus crown */}
      <path d="M 110 128 C 80 100, 82 50, 110 20 C 138 50, 140 100, 110 128 Z" fill={`url(#${gradInner})`} />
      <path d="M 110 130 C 86 112, 76 80, 84 56 C 98 76, 106 102, 110 130 Z" fill={`url(#${gradInner})`} opacity="0.92" />
      <path d="M 110 130 C 134 112, 144 80, 136 56 C 122 76, 114 102, 110 130 Z" fill={`url(#${gradInner})`} opacity="0.92" />

      {/* Glowing golden stamen crown */}
      <ellipse cx="110" cy="112" rx="16" ry="7" fill={lotus.core} opacity="0.95" />
      <circle cx="110" cy="108" r="5" fill="#fffbeb" opacity="0.98" />
    </svg>
  )
}

function SwimmingKoiFish({ colorMain, colorBelly, className }) {
  return (
    <div className={`pond-koi-wrap ${className}`} aria-hidden="true">
      <svg viewBox="0 0 110 48" className="pond-koi-svg">
        {/* Tail fin */}
        <path
          d="M 18 24 C 6 14, 2 10, 4 24 C 2 38, 6 34, 18 24 Z"
          fill={colorBelly}
          opacity="0.72"
          className="koi-tail"
        />
        {/* Side pectoral fins */}
        <path d="M 60 15 Q 52 3 44 14 Z" fill={colorBelly} opacity="0.65" />
        <path d="M 60 33 Q 52 45 44 34 Z" fill={colorBelly} opacity="0.65" />
        {/* Koi body */}
        <path
          d="M 16 24 C 34 12, 78 10, 96 24 C 78 38, 34 36, 16 24 Z"
          fill={colorMain}
          opacity="0.82"
        />
        {/* Soft Koi markings */}
        <ellipse cx="64" cy="22" rx="10" ry="6" fill={colorBelly} opacity="0.65" />
        <ellipse cx="42" cy="25" rx="7" ry="4" fill="#fffbeb" opacity="0.5" />
      </svg>
    </div>
  )
}

function PierPanda({ cheering }) {
  return (
    <div className={`pond-pier-wrap ${cheering ? 'is-cheering' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 180 155" className="pond-pier-svg">
        <defs>
          <linearGradient id="pierWood" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3f2718" />
            <stop offset="65%" stopColor="#5c3a24" />
            <stop offset="100%" stopColor="#784b2e" />
          </linearGradient>
          <radialGradient id="pierLanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#fbbf24" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Wooden pier posts into water */}
        <rect x="26" y="108" width="9" height="44" rx="3" fill="#2d1b10" />
        <rect x="116" y="108" width="9" height="44" rx="3" fill="#2d1b10" />
        {/* Pier planks */}
        <path d="M 0 100 L 138 102 L 154 120 L 0 120 Z" fill="url(#pierWood)" />
        <line x1="12" y1="108" x2="142" y2="109" stroke="#2d1b10" strokeWidth="1.5" opacity="0.55" />
        <line x1="0" y1="114" x2="148" y2="115" stroke="#2d1b10" strokeWidth="1.5" opacity="0.45" />

        {/* Water ripple under pier edge */}
        <ellipse cx="120" cy="144" rx="28" ry="5" fill="none" stroke="rgba(186, 230, 253, 0.35)" strokeWidth="1" />

        {/* Cute Mini Sitting Panda on pier */}
        <g className="pier-panda-body">
          {/* Hind paws dangling gently */}
          <ellipse cx="52" cy="106" rx="11" ry="8" fill="#18181b" />
          <ellipse cx="86" cy="106" rx="11" ry="8" fill="#18181b" />
          {/* Chubby torso */}
          <ellipse cx="69" cy="84" rx="24" ry="22" fill="#f8fafc" />
          <path d="M 47 78 C 52 64, 86 64, 91 78 C 80 84, 58 84, 47 78 Z" fill="#18181b" />
          {/* Left arm resting */}
          <ellipse cx="48" cy="85" rx="7" ry="12" transform="rotate(14 48 85)" fill="#18181b" />
          {/* Right arm holding lantern stick */}
          <g className="pier-panda-arm">
            <ellipse cx="90" cy="82" rx="7" ry="12" transform="rotate(-38 90 82)" fill="#18181b" />
            <line x1="94" y1="78" x2="132" y2="62" stroke="#92400e" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="132" y1="62" x2="132" y2="78" stroke="#fde68a" strokeWidth="1" />
            {/* Swaying Paper Wish Lantern */}
            <circle cx="132" cy="88" r="24" fill="url(#pierLanternGlow)" />
            <rect x="124" y="78" width="16" height="19" rx="7" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1" />
            <circle cx="132" cy="87" r="4.5" fill="#fffbeb" />
          </g>

          {/* Ears & Cute Head */}
          <circle cx="48" cy="36" r="10.5" fill="#18181b" />
          <circle cx="90" cy="36" r="10.5" fill="#18181b" />
          <ellipse cx="69" cy="51" rx="26" ry="23" fill="#ffffff" />
          {/* Eye patches & happy eyes */}
          <ellipse cx="58" cy="50" rx="7" ry="8.5" transform="rotate(-12 58 50)" fill="#18181b" />
          <ellipse cx="80" cy="50" rx="7" ry="8.5" transform="rotate(12 80 50)" fill="#18181b" />
          <circle cx="59" cy="49" r="2.6" fill="#ffffff" />
          <circle cx="81" cy="49" r="2.6" fill="#ffffff" />
          {/* Rosy cheeks */}
          <ellipse cx="50" cy="60" rx="5.5" ry="3.2" fill="#f472b6" opacity={cheering ? 0.88 : 0.48} />
          <ellipse cx="88" cy="60" rx="5.5" ry="3.2" fill="#f472b6" opacity={cheering ? 0.88 : 0.48} />
          {/* Nose & happy smile */}
          <ellipse cx="69" cy="58" rx="4" ry="2.6" fill="#18181b" />
          <path d="M 65 62 Q 69 66 73 62" fill="none" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />

          {cheering && (
            <text x="69" y="20" textAnchor="middle" fontSize="14" className="pier-heart-pop">💛</text>
          )}
        </g>
      </svg>
    </div>
  )
}

export default function SanctuaryPond() {
  const [activeIdx, setActiveIdx] = useState(2)
  const [waterRipples, setWaterRipples] = useState([])
  const [lanterns, setLanterns] = useState([])
  const [wishesLit, setWishesLit] = useState(0)
  const [pandaCheering, setPandaCheering] = useState(false)

  const pondRef = useRef(null)
  const cheerTimerRef = useRef(null)

  const fireflies = useMemo(
    () =>
      Array.from({ length: 14 }, (_, idx) => ({
        id: idx,
        left: 8 + ((idx * 17) % 84),
        top: 10 + ((idx * 23) % 72),
        size: 3 + (idx % 3) * 1.4,
        delay: `${(idx * 0.45).toFixed(2)}s`,
        duration: `${4.5 + (idx % 4) * 1.2}s`,
      })),
    []
  )

  useEffect(() => {
    return () => {
      if (cheerTimerRef.current) clearTimeout(cheerTimerRef.current)
    }
  }, [])

  const triggerPandaCheer = useCallback(() => {
    setPandaCheering(true)
    if (cheerTimerRef.current) clearTimeout(cheerTimerRef.current)
    cheerTimerRef.current = setTimeout(() => setPandaCheering(false), 1600)
  }, [])

  const spawnWaterRipple = useCallback((xPct, yPct, tint = 'rgba(186, 230, 253, 0.7)') => {
    const id = `${Date.now()}-${Math.random()}`
    setWaterRipples((prev) => [...prev.slice(-7), { id, x: xPct, y: yPct, tint }])
    setTimeout(() => {
      setWaterRipples((prev) => prev.filter((item) => item.id !== id))
    }, 1350)
  }, [])

  const handleWaterTap = (e) => {
    const box = pondRef.current?.getBoundingClientRect()
    if (!box || !box.width || !box.height) return
    const xPct = Math.max(5, Math.min(95, ((e.clientX - box.left) / box.width) * 100))
    const yPct = Math.max(32, Math.min(94, ((e.clientY - box.top) / box.height) * 100))
    spawnWaterRipple(xPct, yPct)
  }

  const handleSelectLotus = (idx, e) => {
    e.stopPropagation()
    setActiveIdx(idx)
    triggerPandaCheer()
    const box = pondRef.current?.getBoundingClientRect()
    const btnBox = e.currentTarget.getBoundingClientRect()
    if (box && box.width && box.height) {
      const xPct = ((btnBox.left + btnBox.width / 2 - box.left) / box.width) * 100
      const yPct = ((btnBox.top + btnBox.height * 0.56 - box.top) / box.height) * 100
      spawnWaterRipple(xPct, yPct, POND_LOTUSES[idx].glow)
    }
  }

  const handleReleaseLantern = () => {
    triggerPandaCheer()
    setWishesLit((c) => c + 1)
    setLanterns((prev) => {
      const slot = LANTERN_SLOTS[prev.length % LANTERN_SLOTS.length]
      const jitterX = (Math.random() - 0.5) * 6
      const jitterY = (Math.random() - 0.5) * 4
      const nextItem = {
        id: `${Date.now()}-${prev.length}`,
        left: Math.max(16, Math.min(88, slot.left + jitterX)),
        top: Math.max(35, Math.min(76, slot.top + jitterY)),
      }
      spawnWaterRipple(nextItem.left, nextItem.top + 3, 'rgba(251, 191, 36, 0.85)')
      return [...prev.slice(-11), nextItem]
    })
  }

  const stepLotus = (delta) => {
    const nextIdx = (activeIdx + delta + POND_LOTUSES.length) % POND_LOTUSES.length
    setActiveIdx(nextIdx)
    triggerPandaCheer()
  }

  const activeLotus = POND_LOTUSES[activeIdx]

  return (
    <section
      className="garden-section"
      id="garden"
      style={{ '--active-lotus-glow': activeLotus.glow }}
    >
      <div className="garden-header reveal">
        <p className="section-tag">🌸 A Tranquil Twilight Sanctuary 🌸</p>
        <h2 className="section-heading">Your Peaceful Wishing Pond</h2>
        <p className="section-sub">
          &ldquo;Phoolon ki tarah khilti aur chandni ki tarah sukoon deti rahein aap — tap the water, lotuses, or release a lantern.&rdquo;
        </p>
      </div>

      {/* ── Panoramic Living Moonlit Pond Stage ── */}
      <div
        ref={pondRef}
        className="pond-world reveal"
        onClick={handleWaterTap}
      >
        {/* Night Sky Horizon & Full Moon */}
        <div className="pond-sky-horizon" aria-hidden="true">
          <div className="pond-moon">
            <span className="pond-moon-core" />
          </div>
          <svg
            viewBox="0 0 1200 130"
            preserveAspectRatio="none"
            className="pond-distant-hills"
          >
            <path
              d="M 0 130 L 0 82 Q 160 40 320 74 T 650 62 T 960 72 T 1200 58 L 1200 130 Z"
              fill="#0c192c"
              opacity="0.72"
            />
            <path
              d="M 0 130 L 0 96 Q 210 68 420 92 T 860 88 T 1200 94 L 1200 130 Z"
              fill="#091322"
              opacity="0.92"
            />
          </svg>
        </div>

        {/* Moonbeam reflection path on water */}
        <div className="pond-water-surface" aria-hidden="true">
          <div className="pond-moonbeam-path" />
          <div className="pond-water-shimmer-lines" />
        </div>

        {/* Swimming Koi Fish beneath surface */}
        <SwimmingKoiFish colorMain="#fbbf24" colorBelly="#fef08a" className="pond-koi-gold" />
        <SwimmingKoiFish colorMain="#f472b6" colorBelly="#fbcfe8" className="pond-koi-rose" />

        {/* Tap-Anywhere Concentric Water Ripples */}
        <div className="pond-tap-ripples" aria-hidden="true">
          {waterRipples.map((r) => (
            <span
              key={r.id}
              className="pond-tap-ripple"
              style={{
                left: `${r.x}%`,
                top: `${r.y}%`,
                borderColor: r.tint,
              }}
            />
          ))}
        </div>

        {/* Launched Golden Lotus Wish Lanterns */}
        <div className="pond-lanterns-layer" aria-hidden="true">
          {lanterns.map((lantern) => (
            <div
              key={lantern.id}
              className="pond-wish-lantern"
              style={{ left: `${lantern.left}%`, top: `${lantern.top}%` }}
            >
              {/* Warm rising ember sparks */}
              <span className="wish-ember wish-ember-1" />
              <span className="wish-ember wish-ember-2" />
              <span className="wish-ember wish-ember-3" />

              {/* Golden Lotus Diya & Paper Lantern SVG */}
              <svg viewBox="0 0 64 68" className="wish-lantern-svg">
                <defs>
                  <radialGradient id={`lanternGlow-${lantern.id}`} cx="50%" cy="45%" r="52%">
                    <stop offset="0%" stopColor="#fffef2" />
                    <stop offset="48%" stopColor="#fde047" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {/* Warm water reflection */}
                <ellipse cx="32" cy="59" rx="18" ry="5" fill="rgba(251, 191, 36, 0.36)" />
                {/* Candlelight radial halo */}
                <circle cx="32" cy="30" r="24" fill={`url(#lanternGlow-${lantern.id})`} opacity="0.72" />
                {/* Golden lotus diya petals */}
                <path d="M 10 44 C 12 34, 24 32, 32 45 C 40 32, 52 34, 54 44 C 46 54, 18 54, 10 44 Z" fill="#f59e0b" />
                <path d="M 16 44 C 20 34, 28 34, 32 45 C 36 34, 44 34, 48 44 C 40 50, 24 50, 16 44 Z" fill="#fde68a" />
                {/* Glowing paper lantern dome */}
                <rect x="21" y="18" width="22" height="22" rx="9" fill="#fbbf24" stroke="#fef3c7" strokeWidth="1" opacity="0.92" />
                {/* Bright inner flame */}
                <path d="M 32 22 C 35 27, 36 32, 32 35 C 28 32, 29 27, 32 22 Z" fill="#fffbeb" />
              </svg>
            </div>
          ))}
        </div>

        {/* Tiny persistent Wishes Lit counter badge in upper right sky */}
        <div
          key={`lit-${wishesLit}`}
          className={`pond-wishes-counter ${wishesLit > 0 ? 'is-lit' : ''}`}
          aria-live="polite"
        >
          <span>Wishes Lit</span>
          <strong className="pond-wishes-num">{wishesLit} ✨</strong>
        </div>

        {/* Drifting Golden Fireflies */}
        <div className="pond-fireflies-layer" aria-hidden="true">
          {fireflies.map((f) => (
            <span
              key={f.id}
              className="pond-firefly"
              style={{
                left: `${f.left}%`,
                top: `${f.top}%`,
                width: `${f.size}px`,
                height: `${f.size}px`,
                animationDelay: f.delay,
                animationDuration: f.duration,
              }}
            />
          ))}
        </div>

        {/* 5 Staggered Floating Pastel Sacred Lotuses */}
        <div className="pond-lotuses-layer">
          {POND_LOTUSES.map((lotus, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={lotus.id}
                type="button"
                className={`garden-flower-wrap ${lotus.slot} ${isActive ? 'is-active' : ''}`}
                onClick={(e) => handleSelectLotus(idx, e)}
                aria-pressed={isActive}
                aria-label={`${lotus.name}: ${lotus.blessing}`}
              >
                <SacredPondLotus lotus={lotus} active={isActive} uid={lotus.id} />
                <span className="pond-lotus-label">{lotus.name}</span>
              </button>
            )
          })}
        </div>

        {/* Cute Mini Panda sitting at bottom-left wooden pier */}
        <PierPanda cheering={pandaCheering} />
      </div>

      {/* ── Open Floating Moonlit Calligraphy & Aligned Controls ── */}
      <div className="pond-blessing-stage reveal" role="status" aria-live="polite">
        <div className="pond-filigree-row">
          <span className="pond-filigree-line" aria-hidden="true" />
          <span className="pond-blessing-pill">{activeLotus.name}</span>
          <span className="pond-filigree-line" aria-hidden="true" />
        </div>

        <p className="pond-blessing-text">&ldquo;{activeLotus.blessing}&rdquo;</p>

        <div className="pond-controls-bar">
          <button
            type="button"
            className="pond-ctrl-btn"
            onClick={() => stepLotus(-1)}
            aria-label="Previous lotus blessing"
          >
            ← Prev
          </button>

          <button
            type="button"
            className="pond-ctrl-btn pond-lantern-cta"
            onClick={handleReleaseLantern}
          >
            <span>🪷 Release a Wish Lantern</span>
            {wishesLit > 0 && (
              <span className="pond-lantern-badge">{wishesLit} Wishes Lit ✨</span>
            )}
          </button>

          <button
            type="button"
            className="pond-ctrl-btn"
            onClick={() => stepLotus(1)}
            aria-label="Next lotus blessing"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  )
}
