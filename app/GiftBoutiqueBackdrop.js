'use client'

const MINI_PRESENTS = [
  { id: 'gp1', side: 'left', top: '20%', x: '5%', size: 46, box: '#f59e0b', dark: '#92400e', ribbon: '#fffbeb', dur: '6.2s', delay: '0s', tilt: '-8deg' },
  { id: 'gp2', side: 'left', bottom: '18%', x: '6.5%', size: 40, box: '#be123c', dark: '#881337', ribbon: '#fde047', dur: '7.1s', delay: '1.2s', tilt: '7deg' },
  { id: 'gp3', side: 'right', top: '22%', x: '5.5%', size: 44, box: '#059669', dark: '#064e3b', ribbon: '#fbbf24', dur: '6.6s', delay: '0.6s', tilt: '8deg' },
  { id: 'gp4', side: 'right', bottom: '19%', x: '6%', size: 42, box: '#d97706', dark: '#78350f', ribbon: '#fbcfe8', dur: '7.4s', delay: '1.7s', tilt: '-7deg' },
]

const GOLD_BOKEH = [
  { id: 'gb1', top: '10%', left: '9%', size: 96, color: 'rgba(251, 191, 36, 0.22)', delay: '0s' },
  { id: 'gb2', top: '14%', right: '11%', size: 112, color: 'rgba(245, 158, 11, 0.18)', delay: '1.1s' },
  { id: 'gb3', bottom: '12%', left: '12%', size: 104, color: 'rgba(244, 114, 182, 0.14)', delay: '0.7s' },
  { id: 'gb4', bottom: '14%', right: '10%', size: 98, color: 'rgba(253, 230, 138, 0.2)', delay: '1.5s' },
]

function MiniWrappedPresentSVG({ size, box, dark, ribbon }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`mp-${box.replace('#', '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={box} stopOpacity="0.95" />
          <stop offset="100%" stopColor={dark} stopOpacity="0.92" />
        </linearGradient>
      </defs>
      {/* Bow loops */}
      <ellipse cx="24" cy="14" rx="8" ry="5" transform="rotate(-22 24 14)" fill="none" stroke={ribbon} strokeWidth="3.2" />
      <ellipse cx="40" cy="14" rx="8" ry="5" transform="rotate(22 40 14)" fill="none" stroke={ribbon} strokeWidth="3.2" />
      <circle cx="32" cy="16" r="3.8" fill={ribbon} />
      {/* Box Lid */}
      <rect x="10" y="18" width="44" height="10" rx="3" fill={`url(#mp-${box.replace('#', '')})`} stroke="rgba(255,251,235,0.28)" strokeWidth="1" />
      {/* Box Body */}
      <rect x="13" y="28" width="38" height="28" rx="4" fill={`url(#mp-${box.replace('#', '')})`} stroke="rgba(255,251,235,0.2)" strokeWidth="1" />
      {/* Vertical & Horizontal Satin Ribbons */}
      <rect x="29" y="18" width="6" height="38" fill={ribbon} opacity="0.92" />
      <rect x="13" y="38" width="38" height="5" fill={ribbon} opacity="0.86" />
    </svg>
  )
}

/**
 * Luxury Velvet Cocoa-Espresso & Obsidian Onyx Gift Boutique backdrop
 * with diagonal liquid-gold spotlight beams, curling corner ribbons, and mini presents.
 */
export default function GiftBoutiqueBackdrop() {
  return (
    <div className="gift-boutique-backdrop" aria-hidden="true">
      {/* Dramatic Liquid-Gold Showroom Spotlight Beams */}
      <div className="gift-spotlight-beam beam-main" />
      <div className="gift-spotlight-beam beam-warm" />

      {/* Subtle Quilted Luxury Boutique Gold Dust Shimmer */}
      <div className="gift-vault-sheen" />

      {/* Warm Champagne Bokeh Orbs */}
      {GOLD_BOKEH.map((orb) => (
        <span
          key={orb.id}
          className="gift-gold-bokeh"
          style={{
            top: orb.top,
            bottom: orb.bottom,
            left: orb.left,
            right: orb.right,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            '--gb-delay': orb.delay,
          }}
        />
      ))}

      {/* Extra B: Curling Satin Wrapping Ribbons in All 4 Corners */}
      <svg className="gift-corner-ribbon corner-tl" viewBox="0 0 180 130">
        <path
          d="M -6 24 C 34 62, 62 10, 96 42 C 122 66, 146 32, 172 48"
          fill="none"
          stroke="url(#gift-rib-gold-tl)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M 10 74 C 46 98, 72 56, 108 80 C 130 95, 148 74, 166 86"
          fill="none"
          stroke="rgba(244, 114, 182, 0.42)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="gift-rib-gold-tl" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <svg className="gift-corner-ribbon corner-tr" viewBox="0 0 180 130">
        <path
          d="M 186 24 C 146 62, 118 10, 84 42 C 58 66, 34 32, 8 48"
          fill="none"
          stroke="url(#gift-rib-gold-tr)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M 170 74 C 134 98, 108 56, 72 80 C 50 95, 32 74, 14 86"
          fill="none"
          stroke="rgba(253, 230, 138, 0.42)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="gift-rib-gold-tr" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <svg className="gift-corner-ribbon corner-bl" viewBox="0 0 180 130">
        <path
          d="M -6 106 C 36 68, 66 116, 104 82 C 132 58, 152 92, 174 76"
          fill="none"
          stroke="rgba(251, 191, 36, 0.52)"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </svg>

      <svg className="gift-corner-ribbon corner-br" viewBox="0 0 180 130">
        <path
          d="M 186 106 C 144 68, 114 116, 76 82 C 48 58, 28 92, 6 76"
          fill="none"
          stroke="rgba(251, 191, 36, 0.52)"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Extra B: Floating Translucent Mini Wrapped Presents Along Outer Edges */}
      {MINI_PRESENTS.map((mp) => (
        <div
          key={mp.id}
          className="gift-mini-present"
          style={{
            top: mp.top,
            bottom: mp.bottom,
            left: mp.side === 'left' ? mp.x : undefined,
            right: mp.side === 'right' ? mp.x : undefined,
            '--mp-dur': mp.dur,
            '--mp-delay': mp.delay,
            '--mp-tilt': mp.tilt,
          }}
        >
          <MiniWrappedPresentSVG size={mp.size} box={mp.box} dark={mp.dark} ribbon={mp.ribbon} />
        </div>
      ))}
    </div>
  )
}
