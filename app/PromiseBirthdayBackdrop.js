'use client'

const CORNER_BOKEH = [
  { id: 'bk1', top: '6%', left: '5%', size: 110, color: 'rgba(251, 191, 36, 0.24)', delay: '0s', dur: '7.5s' },
  { id: 'bk2', top: '14%', left: '16%', size: 64, color: 'rgba(249, 168, 212, 0.24)', delay: '1.2s', dur: '6.2s' },
  { id: 'bk3', top: '8%', right: '6%', size: 120, color: 'rgba(244, 114, 182, 0.22)', delay: '0.6s', dur: '8s' },
  { id: 'bk4', top: '19%', right: '17%', size: 58, color: 'rgba(253, 230, 138, 0.24)', delay: '2.1s', dur: '6.8s' },
  { id: 'bk5', bottom: '8%', left: '7%', size: 105, color: 'rgba(216, 180, 254, 0.2)', delay: '1.5s', dur: '7.8s' },
  { id: 'bk6', bottom: '18%', left: '15%', size: 52, color: 'rgba(251, 191, 36, 0.22)', delay: '0.4s', dur: '5.8s' },
  { id: 'bk7', bottom: '7%', right: '8%', size: 116, color: 'rgba(253, 186, 116, 0.2)', delay: '0.9s', dur: '7.2s' },
  { id: 'bk8', bottom: '20%', right: '16%', size: 56, color: 'rgba(249, 168, 212, 0.22)', delay: '1.9s', dur: '6.4s' },
]

const CONFETTI_SPECKS = [
  { id: 'c1', top: '11%', left: '11%', shape: 'star', color: '#fde68a', size: 16, rot: '12deg', delay: '0s' },
  { id: 'c2', top: '24%', left: '6%', shape: 'dot', color: '#f9a8d4', size: 9, rot: '0deg', delay: '0.8s' },
  { id: 'c3', top: '72%', left: '10%', shape: 'star', color: '#fbcfe8', size: 14, rot: '-18deg', delay: '1.4s' },
  { id: 'c4', top: '84%', left: '19%', shape: 'pill', color: '#fbbf24', size: 13, rot: '34deg', delay: '0.5s' },
  { id: 'c5', top: '13%', right: '12%', shape: 'star', color: '#fbcfe8', size: 15, rot: '-15deg', delay: '1.1s' },
  { id: 'c6', top: '28%', right: '7%', shape: 'pill', color: '#fde68a', size: 13, rot: '-28deg', delay: '0.3s' },
  { id: 'c7', top: '69%', right: '9%', shape: 'star', color: '#fbbf24', size: 16, rot: '22deg', delay: '1.7s' },
  { id: 'c8', top: '82%', right: '18%', shape: 'dot', color: '#e9d5ff', size: 10, rot: '0deg', delay: '0.9s' },
  { id: 'c9', top: '48%', left: '4%', shape: 'dot', color: '#fde68a', size: 8, rot: '0deg', delay: '1.3s' },
  { id: 'c10', top: '44%', right: '4%', shape: 'dot', color: '#f9a8d4', size: 8, rot: '0deg', delay: '2s' },
]

const CORNER_BALLOONS = [
  { id: 'b1', side: 'left', top: '16%', xOffset: '4.5%', width: 58, body: '#f472b6', highlight: '#fbcfe8', delay: '0s', dur: '6.2s', tilt: '-7deg' },
  { id: 'b2', side: 'left', bottom: '12%', xOffset: '7%', width: 48, body: '#fbbf24', highlight: '#fef3c7', delay: '1.6s', dur: '7.1s', tilt: '6deg' },
  { id: 'b3', side: 'right', top: '14%', xOffset: '5%', width: 56, body: '#c084fc', highlight: '#f3e8ff', delay: '0.9s', dur: '6.6s', tilt: '7deg' },
  { id: 'b4', side: 'right', bottom: '13%', xOffset: '6.5%', width: 50, body: '#fb923c', highlight: '#ffedd5', delay: '2.1s', dur: '7.4s', tilt: '-6deg' },
]

const CORNER_PETALS = [
  { id: 'p1', top: '20%', left: '14%', color: '#f9a8d4', size: 16, rot: '25deg', delay: '0.3s' },
  { id: 'p2', top: '64%', left: '5%', color: '#fbcfe8', size: 14, rot: '-35deg', delay: '1.5s' },
  { id: 'p3', top: '34%', right: '13%', color: '#fde68a', size: 15, rot: '42deg', delay: '0.7s' },
  { id: 'p4', top: '76%', right: '6%', color: '#f9a8d4', size: 17, rot: '-22deg', delay: '1.9s' },
  { id: 'p5', top: '8%', left: '24%', color: '#e9d5ff', size: 13, rot: '18deg', delay: '2.4s' },
  { id: 'p6', bottom: '9%', right: '25%', color: '#fbcfe8', size: 14, rot: '-40deg', delay: '1.1s' },
]

function CornerBalloonSVG({ body, highlight, width }) {
  return (
    <svg width={width} height={Math.round(width * 1.65)} viewBox="0 0 60 100" aria-hidden="true">
      <defs>
        <radialGradient id={`bal-${body.replace('#', '')}`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor={highlight} stopOpacity="0.95" />
          <stop offset="55%" stopColor={body} stopOpacity="0.72" />
          <stop offset="100%" stopColor={body} stopOpacity="0.48" />
        </radialGradient>
      </defs>
      {/* Delicate curly ribbon string */}
      <path
        d="M 30 62 Q 24 73 31 82 Q 37 90 29 98"
        fill="none"
        stroke="rgba(253, 230, 138, 0.45)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Translucent pastel balloon body */}
      <ellipse cx="30" cy="31" rx="22" ry="26" fill={`url(#bal-${body.replace('#', '')})`} />
      {/* Glossy highlight */}
      <ellipse
        cx="21"
        cy="21"
        rx="5.5"
        ry="10"
        transform="rotate(-24 21 21)"
        fill="rgba(255, 255, 255, 0.48)"
      />
      {/* Balloon knot */}
      <polygon points="27,57 33,57 30,62" fill={body} opacity="0.78" />
    </svg>
  )
}

export default function PromiseBirthdayBackdrop() {
  return (
    <div className="promise-birthday-backdrop" aria-hidden="true">
      {/* Extra C: Soft Corner Bokeh Orbs */}
      {CORNER_BOKEH.map((orb) => (
        <span
          key={orb.id}
          className="promise-bokeh-orb"
          style={{
            top: orb.top,
            bottom: orb.bottom,
            left: orb.left,
            right: orb.right,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            '--b-delay': orb.delay,
            '--b-dur': orb.dur,
          }}
        />
      ))}

      {/* Extra C: Gentle Curling Pastel Ribbons in Corners */}
      <svg className="promise-corner-ribbon ribbon-tl" viewBox="0 0 120 90">
        <path
          d="M 8 18 Q 36 42 52 20 Q 68 -2 88 26 Q 102 44 114 34"
          fill="none"
          stroke="rgba(251, 191, 36, 0.34)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 14 50 Q 34 68 54 52 Q 72 38 92 60"
          fill="none"
          stroke="rgba(249, 168, 212, 0.32)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <svg className="promise-corner-ribbon ribbon-br" viewBox="0 0 120 90">
        <path
          d="M 112 72 Q 84 48 68 70 Q 52 90 32 64 Q 18 46 6 56"
          fill="none"
          stroke="rgba(251, 191, 36, 0.34)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 104 38 Q 84 20 64 36 Q 46 50 26 28"
          fill="none"
          stroke="rgba(216, 180, 254, 0.3)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Extra C: Twinkling Confetti Dust & 4-point Sparkles */}
      {CONFETTI_SPECKS.map((sp) => (
        <span
          key={sp.id}
          className={`promise-confetti-speck is-${sp.shape}`}
          style={{
            top: sp.top,
            left: sp.left,
            right: sp.right,
            color: sp.color,
            fontSize: `${sp.size}px`,
            width: sp.shape === 'dot' ? `${sp.size}px` : sp.shape === 'pill' ? `${sp.size}px` : undefined,
            height: sp.shape === 'dot' ? `${sp.size}px` : sp.shape === 'pill' ? '5px' : undefined,
            backgroundColor: sp.shape !== 'star' ? sp.color : undefined,
            '--c-rot': sp.rot,
            '--c-delay': sp.delay,
          }}
        >
          {sp.shape === 'star' ? '✦' : null}
        </span>
      ))}

      {/* Extra D: Translucent Floating Corner Balloons */}
      {CORNER_BALLOONS.map((balloon) => (
        <div
          key={balloon.id}
          className="promise-corner-balloon"
          style={{
            top: balloon.top,
            bottom: balloon.bottom,
            left: balloon.side === 'left' ? balloon.xOffset : undefined,
            right: balloon.side === 'right' ? balloon.xOffset : undefined,
            '--bal-delay': balloon.delay,
            '--bal-dur': balloon.dur,
            '--bal-tilt': balloon.tilt,
          }}
        >
          <CornerBalloonSVG body={balloon.body} highlight={balloon.highlight} width={balloon.width} />
        </div>
      ))}

      {/* Extra D: Delicate Sakura Petals */}
      {CORNER_PETALS.map((petal) => (
        <span
          key={petal.id}
          className="promise-corner-petal"
          style={{
            top: petal.top,
            bottom: petal.bottom,
            left: petal.left,
            right: petal.right,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 0.72)}px`,
            background: `radial-gradient(ellipse at 35% 35%, #fff1f2 0%, ${petal.color} 72%)`,
            '--p-rot': petal.rot,
            '--p-delay': petal.delay,
          }}
        />
      ))}
    </div>
  )
}
