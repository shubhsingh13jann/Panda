'use client'

import { motion } from 'framer-motion'

const DISTANT_BALLOONS = [
  { id: 'db1', left: '6%', top: '26%', size: 40, color: '#fb7185', stripe: '#fff1f2', dur: 11, dx: 18, dy: -12, delay: 0 },
  { id: 'db2', left: '16%', top: '42%', size: 28, color: '#fbbf24', stripe: '#fef9c3', dur: 13, dx: -14, dy: -10, delay: 1.1 },
  { id: 'db3', left: '24%', top: '29%', size: 32, color: '#c084fc', stripe: '#f3e8ff', dur: 12, dx: 15, dy: -14, delay: 0.5 },
  { id: 'db4', left: '38%', top: '36%', size: 24, color: '#34d399', stripe: '#ecfdf5', dur: 14, dx: -12, dy: -9, delay: 1.8 },
  { id: 'db5', left: '62%', top: '34%', size: 26, color: '#f472b6', stripe: '#fdf2f8', dur: 12.5, dx: 14, dy: -11, delay: 0.9 },
  { id: 'db6', left: '75%', top: '27%', size: 36, color: '#38bdf8', stripe: '#f0f9ff', dur: 11.5, dx: -16, dy: -13, delay: 0.3 },
  { id: 'db7', left: '88%', top: '40%', size: 30, color: '#fb923c', stripe: '#fff7ed', dur: 13.5, dx: -18, dy: -10, delay: 1.4 },
  { id: 'db8', left: '92%', top: '20%', size: 22, color: '#facc15', stripe: '#fefce8', dur: 15, dx: 10, dy: -8, delay: 2.2 },
]

const SKY_CLOUDS = [
  { id: 'c1', top: '9%', startX: '-12%', endX: '108%', width: 190, dur: 48, delay: -8, tint: '#fff5f7' },
  { id: 'c2', top: '21%', startX: '106%', endX: '-16%', width: 220, dur: 56, delay: -22, tint: '#fffbeb' },
  { id: 'c3', top: '36%', startX: '-15%', endX: '110%', width: 165, dur: 44, delay: -30, tint: '#ffe4e6' },
  { id: 'c4', top: '49%', startX: '108%', endX: '-18%', width: 245, dur: 62, delay: -14, tint: '#fed7aa' },
  { id: 'c5', top: '14%', startX: '48%', endX: '112%', width: 150, dur: 40, delay: -5, tint: '#ffffff' },
]

function DistantHotAirBalloonSVG({ size, color, stripe }) {
  const h = Math.round(size * 1.48)
  return (
    <svg width={size} height={h} viewBox="0 0 60 88" aria-hidden="true">
      <defs>
        <radialGradient id={`dbg-${color.replace('#', '')}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor={stripe} />
          <stop offset="55%" stopColor={color} />
          <stop offset="100%" stopColor="#1e293b" stopOpacity="0.35" />
        </radialGradient>
      </defs>
      {/* Envelope */}
      <path
        d="M 22 52 C 8 38, 6 16, 18 7 C 25 2, 35 2, 42 7 C 54 16, 52 38, 38 52 Z"
        fill={`url(#dbg-${color.replace('#', '')})`}
      />
      {/* Vertical pastel ribbon stripe */}
      <path
        d="M 26 52 C 21 36, 21 14, 30 3 C 39 14, 39 36, 34 52 Z"
        fill={stripe}
        opacity="0.72"
      />
      {/* Ropes */}
      <line x1="23" y1="52" x2="25" y2="66" stroke="rgba(120, 53, 15, 0.55)" strokeWidth="1" />
      <line x1="37" y1="52" x2="35" y2="66" stroke="rgba(120, 53, 15, 0.55)" strokeWidth="1" />
      {/* Tiny burner glow */}
      <circle cx="30" cy="56" r="2.2" fill="#fde047" opacity="0.9" />
      {/* Miniature wicker basket */}
      <rect x="24" y="66" width="12" height="10" rx="2.5" fill="#92400e" stroke="#fbbf24" strokeWidth="0.9" />
    </svg>
  )
}

function FluffySunsetCloudSVG({ width, tint }) {
  return (
    <svg width={width} height={Math.round(width * 0.44)} viewBox="0 0 220 96" aria-hidden="true">
      <defs>
        <linearGradient id={`cld-${tint.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="65%" stopColor={tint} stopOpacity="0.82" />
          <stop offset="100%" stopColor="#fda4af" stopOpacity="0.58" />
        </linearGradient>
      </defs>
      <path
        d="M 32 76 C 14 76, 8 60, 20 49 C 18 33, 35 22, 52 28 C 62 12, 88 9, 104 22 C 122 10, 152 16, 158 36 C 176 32, 198 44, 194 61 C 206 66, 200 78, 182 78 Z"
        fill={`url(#cld-${tint.replace('#', '')})`}
      />
    </svg>
  )
}

/**
 * Layered daytime-to-sunset sky backdrop combining an aqua sky, sun aura,
 * translucent pastel rainbow, drifting clouds, valley hills, and distant balloons.
 */
export default function BalloonSkyBackdrop() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Warm Sun Aura in Upper Right Sky */}
      <div
        style={{
          position: 'absolute',
          top: '-12%',
          right: '-6%',
          width: 'clamp(220px, 34vw, 440px)',
          height: 'clamp(220px, 34vw, 440px)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(254, 249, 195, 0.78) 0%, rgba(253, 186, 116, 0.34) 42%, transparent 72%)',
          filter: 'blur(8px)',
        }}
      />

      {/* Soft Translucent Pastel Rainbow Arch across Aqua Sky */}
      <svg
        viewBox="0 0 1200 540"
        preserveAspectRatio="xMidYMax slice"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '86%',
          opacity: 0.56,
        }}
      >
        <defs>
          <linearGradient id="rainbow-fade" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopOpacity="0.05" />
            <stop offset="35%" stopOpacity="0.65" />
            <stop offset="100%" stopOpacity="0.95" />
          </linearGradient>
          <mask id="rainbow-arch-mask">
            <rect x="0" y="0" width="1200" height="540" fill="url(#rainbow-fade)" />
          </mask>
        </defs>
        <g mask="url(#rainbow-arch-mask)" fill="none" strokeLinecap="round">
          <path d="M 80 540 A 520 420 0 0 1 1120 540" stroke="#fda4af" strokeWidth="18" />
          <path d="M 98 540 A 502 402 0 0 1 1102 540" stroke="#fdba74" strokeWidth="18" />
          <path d="M 116 540 A 484 384 0 0 1 1084 540" stroke="#fde047" strokeWidth="18" />
          <path d="M 134 540 A 466 366 0 0 1 1066 540" stroke="#86efac" strokeWidth="18" />
          <path d="M 152 540 A 448 348 0 0 1 1048 540" stroke="#93c5fd" strokeWidth="18" />
        </g>
      </svg>

      {/* Drifting White & Sunset Cumulus Clouds */}
      {SKY_CLOUDS.map((cloud) => (
        <motion.div
          key={cloud.id}
          initial={{ left: cloud.startX }}
          animate={{ left: cloud.endX }}
          transition={{
            duration: cloud.dur,
            repeat: Infinity,
            ease: 'linear',
            delay: cloud.delay,
          }}
          style={{
            position: 'absolute',
            top: cloud.top,
            filter: 'drop-shadow(0 8px 18px rgba(15, 23, 42, 0.08))',
            opacity: 0.88,
          }}
        >
          <FluffySunsetCloudSVG width={cloud.width} tint={cloud.tint} />
        </motion.div>
      ))}

      {/* Distant Hot-Air Balloons Floating Across Multiple Altitudes */}
      {DISTANT_BALLOONS.map((db) => (
        <motion.div
          key={db.id}
          animate={{
            x: [0, db.dx, -db.dx * 0.6, 0],
            y: [0, db.dy, db.dy * 0.35, 0],
          }}
          transition={{
            duration: db.dur,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: db.delay,
          }}
          style={{
            position: 'absolute',
            left: db.left,
            top: db.top,
            opacity: 0.82,
            filter: 'drop-shadow(0 6px 12px rgba(14, 116, 144, 0.22))',
          }}
        >
          <DistantHotAirBalloonSVG size={db.size} color={db.color} stripe={db.stripe} />
        </motion.div>
      ))}

      {/* Misty Layered Valley Hills along Bottom Horizon */}
      <svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: 'clamp(90px, 19vh, 185px)',
          display: 'block',
        }}
      >
        <defs>
          <linearGradient id="hill-far" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="hill-mid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="hill-near" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#065f46" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {/* Distant Misty Peaks */}
        <path
          d="M 0 145 Q 210 55 440 120 T 920 96 T 1440 130 L 1440 260 L 0 260 Z"
          fill="url(#hill-far)"
        />
        {/* Mid-Valley Rolling Slopes */}
        <path
          d="M 0 175 Q 320 105 640 165 T 1220 132 T 1440 168 L 1440 260 L 0 260 Z"
          fill="url(#hill-mid)"
        />
        {/* Foreground Cozy Emerald-Teal Valley Floor */}
        <path
          d="M 0 205 Q 380 158 760 200 T 1440 185 L 1440 260 L 0 260 Z"
          fill="url(#hill-near)"
        />
      </svg>
    </div>
  )
}
