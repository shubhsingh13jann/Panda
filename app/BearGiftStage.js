'use client'

import { useEffect, useMemo } from 'react'
import GiftBoxParticles from './GiftBoxParticles'
import GiftBoutiqueBackdrop from './GiftBoutiqueBackdrop'

function PandaArt() {
  return (
    <svg viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg" aria-label="Cute Realistic Panda Mascot">
      <defs>
        {/* Warm plush ivory-cream fur with soft ambient depth */}
        <radialGradient id="pandaFurWhite" cx="48%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#fdfbf7" />
          <stop offset="84%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>

        {/* Soft lower body fur shadow */}
        <radialGradient id="pandaBodyWhite" cx="50%" cy="35%" r="68%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="62%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>

        {/* Rich velvety charcoal-black fur with warm sheen */}
        <radialGradient id="pandaFurBlack" cx="42%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#3f3f46" />
          <stop offset="45%" stopColor="#27272a" />
          <stop offset="82%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#09090b" />
        </radialGradient>

        {/* Natural dark plush inner ear hollow */}
        <radialGradient id="pandaEarInner" cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#52525b" />
          <stop offset="55%" stopColor="#27272a" />
          <stop offset="100%" stopColor="#09090b" />
        </radialGradient>

        {/* Diffused airbrushed rosy cheek blush */}
        <radialGradient id="pandaBlush" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fb7185" stopOpacity="0.52" />
          <stop offset="52%" stopColor="#f472b6" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#f472b6" stopOpacity="0" />
        </radialGradient>

        {/* Soulful liquid-dark glossy panda eyes */}
        <radialGradient id="pandaEyeIris" cx="45%" cy="40%" r="58%">
          <stop offset="0%" stopColor="#292524" />
          <stop offset="55%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#050507" />
        </radialGradient>

        {/* Raised cream muzzle pad */}
        <radialGradient id="pandaMuzzleGrad" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#fefcf8" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </radialGradient>

        {/* Realistic dusty rose-taupe paw pads */}
        <radialGradient id="pandaPawPadGrad" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f5b7c2" />
          <stop offset="55%" stopColor="#a17982" />
          <stop offset="100%" stopColor="#52464d" />
        </radialGradient>

        {/* 3D Cylindrical Bamboo Shoot Gradient */}
        <linearGradient id="pandaBambooGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#047857" />
          <stop offset="35%" stopColor="#34d399" />
          <stop offset="70%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
      </defs>

      <g className="bear-gift-breathe">
        {/* ── 1. CHUBBY SITTING HIND FEET & TOE BEANS ── */}
        <g id="panda-hind-paws">
          {/* Left Hind Paw */}
          <ellipse cx="110" cy="364" rx="54" ry="36" transform="rotate(-14 110 364)" fill="url(#pandaFurBlack)" />
          <ellipse cx="109" cy="368" rx="16" ry="12.5" transform="rotate(-14 109 368)" fill="url(#pandaPawPadGrad)" opacity="0.9" />
          <circle cx="92" cy="352" r="5.4" fill="url(#pandaPawPadGrad)" opacity="0.9" />
          <circle cx="105" cy="345" r="5.7" fill="url(#pandaPawPadGrad)" opacity="0.9" />
          <circle cx="119" cy="346" r="5.5" fill="url(#pandaPawPadGrad)" opacity="0.9" />
          <circle cx="131" cy="354" r="5.0" fill="url(#pandaPawPadGrad)" opacity="0.9" />

          {/* Right Hind Paw */}
          <ellipse cx="290" cy="364" rx="54" ry="36" transform="rotate(14 290 364)" fill="url(#pandaFurBlack)" />
          <ellipse cx="291" cy="368" rx="16" ry="12.5" transform="rotate(14 291 368)" fill="url(#pandaPawPadGrad)" opacity="0.9" />
          <circle cx="308" cy="352" r="5.4" fill="url(#pandaPawPadGrad)" opacity="0.9" />
          <circle cx="295" cy="345" r="5.7" fill="url(#pandaPawPadGrad)" opacity="0.9" />
          <circle cx="281" cy="346" r="5.5" fill="url(#pandaPawPadGrad)" opacity="0.9" />
          <circle cx="269" cy="354" r="5.0" fill="url(#pandaPawPadGrad)" opacity="0.9" />
        </g>

        {/* ── 2. PLUMP CHUBBY TORSO & GIANT PANDA SHOULDER VEST ── */}
        <path
          d="M 80 292 C 76 238, 126 208, 200 208 C 274 208, 324 238, 320 292 C 316 356, 270 386, 200 386 C 130 386, 84 356, 80 292 Z"
          fill="url(#pandaBodyWhite)"
        />
        {/* Natural Panda Black Shoulder Collar Band */}
        <path
          d="M 86 266 C 95 218, 138 202, 200 202 C 262 202, 305 218, 314 266 C 280 285, 240 281, 200 279 C 160 281, 120 285, 86 266 Z"
          fill="url(#pandaFurBlack)"
        />
        {/* Soft belly fluff highlight */}
        <ellipse cx="200" cy="318" rx="72" ry="46" fill="#ffffff" opacity="0.58" />

        {/* ── 3. NATURAL BAMBOO SHOOT WITH NODES & LEAVES ── */}
        <g transform="translate(76, 200) rotate(-20)">
          <rect x="0" y="0" width="9.5" height="118" rx="4" fill="url(#pandaBambooGrad)" stroke="#064e3b" strokeWidth="0.8" />
          <rect x="-1" y="34" width="11.5" height="3.2" rx="1.5" fill="#065f46" />
          <rect x="-1" y="72" width="11.5" height="3.2" rx="1.5" fill="#065f46" />
          <line x1="1" y1="34" x2="8.5" y2="34" stroke="#a7f3d0" strokeWidth="1" opacity="0.6" />
          <line x1="1" y1="72" x2="8.5" y2="72" stroke="#a7f3d0" strokeWidth="1" opacity="0.6" />
          <g transform="translate(8, 28) rotate(-32)">
            <path d="M 0 0 C 8 -6, 22 -5, 34 0 C 22 5, 8 6, 0 0 Z" fill="#10b981" stroke="#047857" strokeWidth="0.7" />
            <line x1="2" y1="0" x2="29" y2="0" stroke="#6ee7b7" strokeWidth="0.7" opacity="0.7" />
          </g>
          <g transform="translate(10, 22) rotate(-54)">
            <path d="M 0 0 C 6 -4, 16 -3.5, 25 0 C 16 3.5, 6 4, 0 0 Z" fill="#34d399" stroke="#059669" strokeWidth="0.6" />
          </g>
          <g transform="translate(1, 52) rotate(148)">
            <path d="M 0 0 C 8 -5.5, 20 -4.5, 30 0 C 20 4.5, 8 5.5, 0 0 Z" fill="#10b981" stroke="#047857" strokeWidth="0.7" />
            <line x1="2" y1="0" x2="25" y2="0" stroke="#6ee7b7" strokeWidth="0.7" opacity="0.7" />
          </g>
          <g transform="translate(8, 68) rotate(-25)">
            <path d="M 0 0 C 7 -5, 18 -4, 27 0 C 18 4, 7 5, 0 0 Z" fill="#34d399" stroke="#059669" strokeWidth="0.6" />
          </g>
        </g>

        {/* ── 4. CUDDLY HUGGING FRONT ARMS & PAWS ── */}
        <g id="panda-front-arms">
          {/* Left Hugging Arm */}
          <path
            d="M 112 222 C 74 226, 60 268, 76 304 C 89 326, 122 324, 132 302 C 141 278, 132 238, 112 222 Z"
            fill="url(#pandaFurBlack)"
          />
          <ellipse cx="90" cy="274" rx="13" ry="26" transform="rotate(-12 90 274)" fill="#ffffff" opacity="0.06" />

          {/* Right Hugging Arm */}
          <path
            d="M 288 222 C 326 226, 340 268, 324 304 C 311 326, 278 324, 268 302 C 259 278, 268 238, 288 222 Z"
            fill="url(#pandaFurBlack)"
          />
          <ellipse cx="310" cy="274" rx="13" ry="26" transform="rotate(12 310 274)" fill="#ffffff" opacity="0.06" />
        </g>

        {/* ── 5. SOFT CHIN DROP SHADOW ON CHEST COLLAR ── */}
        <ellipse cx="200" cy="248" rx="68" ry="15" fill="#020617" opacity="0.38" />

        {/* ── 6. FLUFFY ROUNDED PANDA EARS WITH FURRY RIMS ── */}
        <g id="panda-ears">
          {/* Left Ear */}
          <ellipse cx="102" cy="96" rx="39" ry="36" transform="rotate(-26 102 96)" fill="url(#pandaFurBlack)" />
          <path d="M 74 78 Q 68 70 78 69 Q 76 61 86 64" fill="url(#pandaFurBlack)" />
          <ellipse cx="106" cy="101" rx="19" ry="16" transform="rotate(-26 106 101)" fill="url(#pandaEarInner)" />
          <path d="M 80 76 Q 98 62 122 72" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.14" strokeLinecap="round" />

          {/* Right Ear */}
          <ellipse cx="298" cy="96" rx="39" ry="36" transform="rotate(26 298 96)" fill="url(#pandaFurBlack)" />
          <path d="M 326 78 Q 332 70 322 69 Q 324 61 314 64" fill="url(#pandaFurBlack)" />
          <ellipse cx="294" cy="101" rx="19" ry="16" transform="rotate(26 294 101)" fill="url(#pandaEarInner)" />
          <path d="M 320 76 Q 302 62 278 72" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.14" strokeLinecap="round" />
        </g>

        {/* ── 7. CHUBBY PLUSH BABY-PANDA HEAD WITH FUZZY FUR SILHOUETTE ── */}
        <path
          d="M 200 56 C 242 56, 286 72, 304 112 C 324 146, 330 190, 306 222 C 282 248, 244 258, 200 258 C 156 258, 118 248, 94 222 C 70 190, 76 146, 96 112 C 114 72, 158 56, 200 56 Z"
          fill="url(#pandaFurWhite)"
        />
        {/* Soft fuzzy fur tufts along crown & puffy cheeks */}
        <path d="M 186 58 Q 194 46 200 56 Q 207 45 213 57 Q 220 49 222 59" fill="url(#pandaFurWhite)" />
        <path d="M 82 172 Q 70 179 80 186 Q 71 193 83 200 Q 76 207 88 211" fill="url(#pandaFurWhite)" />
        <path d="M 318 172 Q 330 179 320 186 Q 329 193 317 200 Q 324 207 312 211" fill="url(#pandaFurWhite)" />

        {/* Subtle furry forehead highlight & fine fur texture strokes */}
        <ellipse cx="200" cy="104" rx="58" ry="28" fill="#ffffff" opacity="0.68" />
        <path d="M 188 80 Q 192 75 196 80 M 204 82 Q 208 77 212 82" fill="none" stroke="#cbd5e1" strokeWidth="1.2" opacity="0.45" strokeLinecap="round" />

        {/* ── 8. ORGANIC TEARDROP VELVETY EYE PATCHES & SOFT BROW FLUFF ── */}
        <path
          d="M 114 144 C 107 120, 134 102, 162 114 C 184 124, 186 164, 166 184 C 146 202, 119 186, 114 144 Z"
          fill="url(#pandaFurBlack)"
        />
        <path
          d="M 286 144 C 293 120, 266 102, 238 114 C 216 124, 214 164, 234 184 C 254 202, 281 186, 286 144 Z"
          fill="url(#pandaFurBlack)"
        />
        <path d="M 128 106 Q 148 97 166 105" fill="none" stroke="#e2e8f0" strokeWidth="2.2" opacity="0.55" strokeLinecap="round" />
        <path d="M 272 106 Q 252 97 234 105" fill="none" stroke="#e2e8f0" strokeWidth="2.2" opacity="0.55" strokeLinecap="round" />

        {/* ── 9. SOULFUL LIQUID-GLOSSY SPARKLING EYES (BLINKING) ── */}
        <g className="bear-gift-eye">
          <circle cx="151" cy="147" r="15.8" fill="url(#pandaEyeIris)" stroke="#050507" strokeWidth="1" />
          <path d="M 141 153 A 11 11 0 0 0 160 154" fill="none" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" opacity="0.58" />
          <circle cx="151" cy="147" r="8.2" fill="#020203" />
          <path d="M 136 142 Q 150 129 166 140" fill="none" stroke="#09090b" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="145.8" cy="141.2" rx="5.2" ry="4.2" transform="rotate(-24 145.8 141.2)" fill="#ffffff" />
          <circle cx="156.2" cy="153.2" r="2.2" fill="#ffffff" opacity="0.94" />
          <circle cx="143.5" cy="149.2" r="1.1" fill="#bae6fd" opacity="0.82" />
        </g>
        <g className="bear-gift-eye">
          <circle cx="249" cy="147" r="15.8" fill="url(#pandaEyeIris)" stroke="#050507" strokeWidth="1" />
          <path d="M 240 153 A 11 11 0 0 0 259 154" fill="none" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" opacity="0.58" />
          <circle cx="249" cy="147" r="8.2" fill="#020203" />
          <path d="M 234 140 Q 250 129 264 142" fill="none" stroke="#09090b" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="243.8" cy="141.2" rx="5.2" ry="4.2" transform="rotate(-24 243.8 141.2)" fill="#ffffff" />
          <circle cx="254.2" cy="153.2" r="2.2" fill="#ffffff" opacity="0.94" />
          <circle cx="241.5" cy="149.2" r="1.1" fill="#bae6fd" opacity="0.82" />
        </g>

        {/* ── 10. AIRBRUSHED SOFT ROSY CHEEKS ── */}
        <ellipse cx="114" cy="192" rx="25" ry="16" fill="url(#pandaBlush)" />
        <ellipse cx="286" cy="192" rx="25" ry="16" fill="url(#pandaBlush)" />

        {/* ── 11. PLUSH 3D MUZZLE, WET BEAR NOSE & SWEET SMILE ── */}
        <ellipse cx="200" cy="200" rx="42" ry="26" fill="#cbd5e1" opacity="0.38" />
        <ellipse cx="200" cy="194" rx="40" ry="25" fill="url(#pandaMuzzleGrad)" />

        {/* Cute happy rosy tongue peek */}
        <path d="M 192 206 Q 200 220 208 206 Z" fill="#fb7185" opacity="0.92" />
        <path d="M 195.5 208.5 Q 200 213 204.5 208.5" fill="#fda4af" opacity="0.72" />

        {/* Gentle :3 Smile & Philtrum */}
        <path d="M 200 194 L 200 202" stroke="#18181b" strokeWidth="2.3" strokeLinecap="round" />
        <path
          d="M 184 203 Q 192 211 200 202 Q 208 211 216 203"
          fill="none"
          stroke="#18181b"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Velvety Rounded Heart Nose with Specular Gloss & Nostrils */}
        <path
          d="M 185 180 C 185 172.5, 215 172.5, 215 180 C 215 188, 204 195.5, 200 195.5 C 196 195.5, 185 188, 185 180 Z"
          fill="#18181b"
        />
        <ellipse cx="194.5" cy="178.5" rx="4.6" ry="2.1" transform="rotate(-14 194.5 178.5)" fill="#ffffff" opacity="0.78" />
        <circle cx="192" cy="184" r="1.7" fill="#020203" />
        <circle cx="208" cy="184" r="1.7" fill="#020203" />
      </g>
    </svg>
  )
}

function HeartsBurst({ count = 32, seed = 0 }) {
  const particles = useMemo(() => {
    const icons = ['💚', '🎋', '✨', '🌸', '💖', '⭐', '🐾']
    const colors = ['#10b981', '#34d399', '#fbbf24', '#f472b6', '#ffffff']
    const arr = []

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const dist = 160 + Math.random() * 220
      arr.push({
        i,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist - 120,
        rot: (Math.random() - 0.5) * 720,
        scale: 0.8 + Math.random() * 1.6,
        size: 16 + Math.random() * 22,
        delay: Math.random() * 0.25,
        icon: icons[Math.floor(Math.random() * icons.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    return arr
  }, [count, seed])

  return (
    <div className="bear-gift-burst" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.i}
          className="bear-gift-particle"
          style={{
            '--tx': `${particle.tx}px`,
            '--ty': `${particle.ty}px`,
            '--rot': `${particle.rot}deg`,
            '--scale': particle.scale,
            color: particle.color,
            fontSize: `${particle.size}px`,
            animationDelay: `${particle.delay}s`,
            textShadow: '0 0 10px rgba(16,185,129,0.5)',
          }}
        >
          {particle.icon}
        </span>
      ))}
    </div>
  )
}

function GiftBox({ open, onClick }) {
  return (
    <div
      className={`bear-gift-box ${open ? 'open' : ''}`}
      onClick={onClick}
      onTouchEnd={(event) => {
        if (event.cancelable) event.preventDefault()
        onClick?.()
      }}
      role="button"
      tabIndex={0}
      aria-label="Open the Sakura and Pearl Rose-Gold gift box"
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onClick?.()
        }
      }}
    >
      <div className="bear-gift-box-inner">
        {/* Treasure Glow & Golden Light Rays Pouring Out on Open (Extra E) */}
        <div className="bear-gift-treasure-rays" aria-hidden="true" />
        <div className="bear-gift-box-glow" aria-hidden="true" />

        {/* Sakura-Blush Quilted Box Body + Criss-Cross Rose-Gold Ribbons (Extra B & D) */}
        <div className="bear-gift-box-body">
          <span className="bear-gift-ribbon-h" aria-hidden="true" />
          <span className="bear-gift-ribbon-v" aria-hidden="true" />
          <span className="bear-gift-corner bl" aria-hidden="true" />
          <span className="bear-gift-corner br" aria-hidden="true" />
        </div>

        {/* Pearl-White Satin Lid with Gold Bevel Rim (Extra D) */}
        <div className="bear-gift-box-lid">
          <div className="bear-gift-lid-ribbon" />
          <div className="bear-gift-lid-rim" aria-hidden="true" />
        </div>

        {/* Sculpted 4-Loop Silk Bow + Ribbon Tails + Heart Clasp (Extra A) */}
        <div className="bear-gift-bow">
          <div className="bear-gift-bow-tail left" aria-hidden="true" />
          <div className="bear-gift-bow-tail right" aria-hidden="true" />
          <div className="bear-gift-bow-loop back-left" aria-hidden="true" />
          <div className="bear-gift-bow-loop back-right" aria-hidden="true" />
          <div className="bear-gift-bow-loop left" />
          <div className="bear-gift-bow-loop right" />
          <div className="bear-gift-bow-knot">
            <span className="bear-gift-bow-clasp" aria-hidden="true">♥</span>
          </div>
        </div>

        {/* Dangling Calligraphic Gift Tag (Extra C) */}
        <div className="bear-gift-tag" aria-hidden="true">
          <span className="bear-gift-tag-string" />
          <span className="bear-gift-tag-card">
            <span className="bear-gift-tag-eyelet" />
            For Gg 🐼
          </span>
        </div>
      </div>
    </div>
  )
}

/**
 * Velvet Cocoa-Espresso & Liquid-Gold boutique gift stage showcasing Panda holding
 * the Sakura-Blush & Pearl-White keepsake gift box before unveiling the story page.
 */
export default function BearGiftStage({ open, burstKey, onOpen }) {
  const ambient = useMemo(
    () =>
      Array.from({ length: 14 }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        bottom: -10 - Math.random() * 10,
        size: 14 + Math.random() * 22,
        delay: Math.random() * 8,
        duration: 7 + Math.random() * 6,
        opacity: 0.35 + Math.random() * 0.35,
        emoji: index % 3 === 0 ? '💚' : index % 3 === 1 ? '🎋' : '🌸',
      })),
    []
  )

  return (
    <section
      className="bear-gift-root"
      style={{
        background:
          'radial-gradient(ellipse 62% 52% at 50% 42%, rgba(251, 191, 36, 0.16) 0%, rgba(120, 53, 15, 0.25) 36%, rgba(36, 20, 16, 0.88) 68%, #09080a 100%), linear-gradient(145deg, #09080a 0%, #1d110d 52%, #0e0c0d 100%)',
      }}
    >
      <GiftBoutiqueBackdrop />
      <GiftBoxParticles heartScale={0.30} />

      {ambient.map((item) => (
        <span
          key={item.id}
          className="bear-gift-ambient-heart"
          style={{
            left: `${item.left}%`,
            bottom: `${item.bottom}%`,
            fontSize: `${item.size}px`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
            opacity: item.opacity,
          }}
        >
          {item.emoji}
        </span>
      ))}

      <div className="bear-gift-title">
        <div className="bear-gift-eyebrow" style={{ color: '#fde68a' }}>A Special Surprise for My Cutie Gg🐼🥰❤️</div>
        <h1 style={{ color: '#ffffff', textShadow: '0 2px 14px rgba(0,0,0,0.45)' }}>
          Meri cutii Panda🐼🥰❤️ Gg ke liye ek special surprise hai
        </h1>
      </div>

      <div className="bear-gift-stage">
        <div className="bear-gift-floor-shadow" />

        <div className="bear-gift-wrap">
          <PandaArt />
        </div>

        <GiftBox open={open} onClick={onOpen} />

        <div className={`bear-gift-reveal-card ${open ? 'show' : ''}`} style={{ borderColor: '#f472b6', color: '#881337' }}>
          You&apos;re invited Gg🐼! <span className="small">opening your grand surprise…</span>
        </div>

        {open && <HeartsBurst key={burstKey} count={32} seed={burstKey} />}
      </div>

      <div
        className="bear-gift-tap-hint"
        style={{ color: '#fde68a', opacity: open ? 0 : 1, pointerEvents: 'none' }}
      >
        tap the golden bow to open Gg🐼 ✦
      </div>
    </section>
  )
}
