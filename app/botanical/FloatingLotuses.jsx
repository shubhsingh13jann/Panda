'use client'

import React, { useMemo } from 'react'

function BotanicalLotusPetal({ width = 36, height = 64, stroke = '#d81b60', fill = 'url(#lotusPetalGrad)' }) {
  const hw = width / 2
  return (
    <path
      d={`M 0 0 C ${-hw * 1.05} ${-height * 0.25}, ${-hw * 1.15} ${-height * 0.72}, 0 ${-height} C ${hw * 1.15} ${-height * 0.72}, ${hw * 1.05} ${-height * 0.25}, 0 0 Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  )
}

/* ══════════════════════════════════════════════════════════════════
   🪷 COMPLETE BIOLOGICAL LOTUS BLOOM ENGINE
   Transitions continuously from:
   - Stage 0: Tight Sleeping Bud (Right Lotus in user ref 63b0c510.png)
   - Stage 1: Half-bloomed Awakening (Left Lotus in user ref 63b0c510.png)
   - Stage 2: Grand Multi-tiered Bloom (Center Lotus in user ref 63b0c510.png)
══════════════════════════════════════════════════════════════════ */


function RealisticBloomingLotus({
  x = 840,
  y = 575,
  stemH = 105,
  scale = 1.22,
  bloom = 1.0, // 0.0 = night closed bud, 1.0 = midday open bloom
  isNight = false,
  variant = 'center', // 'center' | 'sister' | 'budding'
  onInspect,
}) {
  // Opening flare angles scaled continuously by individual bloom factor
  // Lower wide petals spread out to 74° in day, fold down to 4° in bud
  const lowerAngle = 74 * bloom
  // Mid tier petals spread to 45° in day, fold to 3° in bud
  const midAngle = 46 * bloom
  // Upper top petals spread to 22° in day, fold to 2° in bud
  const topAngle = 22 * bloom

  // Vertical elongation of petals when closed into bud vs splayed in bloom
  const petalScaleY = 0.86 + 0.14 * bloom
  const petalScaleX = 0.75 + 0.25 * bloom

  // Receptacle pod reveals in sunlight (bloom > 0.4)
  const podOpacity = Math.max(0, Math.min(1, (bloom - 0.3) / 0.4))
  // Outer bud shell envelope visible at night/early dawn (bloom < 0.6)
  const budCoverOpacity = Math.max(0, Math.min(1, (0.55 - bloom) / 0.45))

  return (
    <g
      transform={`translate(${x}, ${y})`}
      style={{ cursor: 'pointer' }}
      onClick={() => onInspect('lotus')}
      title="Tap to inspect Nelumbo nucifera (Sacred Lotus)"
    >
      {/* ── 1. CLEAN VERTICAL GREEN STEM DESCENDING INTO LAKE ── */}
      <line x1="0" y1="0" x2="0" y2={stemH} stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="-1" y1="0" x2="-1" y2={stemH} stroke="#22c55e" strokeWidth="2" opacity="0.6" strokeLinecap="round" />

      {/* ── 2. NIGHTTIME BIOLUMINESCENT GLOW AURA ── */}
      {isNight && (
        <ellipse
          cx="0"
          cy="-30"
          rx={45 + 35 * (1 - bloom)}
          ry={40 + 30 * (1 - bloom)}
          fill="url(#sunGlowGrad)"
          opacity={0.42 * (1 - bloom)}
          filter="blur(16px)"
        />
      )}

      <g transform={`scale(${scale})`}>
        {/* ── 3. TIER 1: APEX & UPPER FLANKING PETALS ── */}
        {/* Upper Center Petal */}
        <g transform={`translate(0, ${-4 * (1 - bloom)}) scale(${petalScaleX}, ${petalScaleY})`}>
          <BotanicalLotusPetal width={36} height={68} stroke={isNight ? '#f472b6' : '#d81b60'} />
        </g>
        {/* Upper Left Petal */}
        <g transform={`rotate(${-topAngle}) scale(${petalScaleX * 0.96}, ${petalScaleY})`}>
          <BotanicalLotusPetal width={34} height={64} stroke={isNight ? '#f472b6' : '#d81b60'} />
        </g>
        {/* Upper Right Petal */}
        <g transform={`rotate(${topAngle}) scale(${petalScaleX * 0.96}, ${petalScaleY})`}>
          <BotanicalLotusPetal width={34} height={64} stroke={isNight ? '#f472b6' : '#d81b60'} />
        </g>

        {/* ── 4. TIER 2: MID-TIER FLANKING PETALS ── */}
        {/* Mid Left Petal */}
        <g transform={`rotate(${-midAngle}) scale(${petalScaleX * 0.94}, ${petalScaleY})`}>
          <BotanicalLotusPetal width={34} height={58} stroke={isNight ? '#f472b6' : '#d81b60'} />
        </g>
        {/* Mid Right Petal */}
        <g transform={`rotate(${midAngle}) scale(${petalScaleX * 0.94}, ${petalScaleY})`}>
          <BotanicalLotusPetal width={34} height={58} stroke={isNight ? '#f472b6' : '#d81b60'} />
        </g>

        {/* ── 5. TIER 3: LOWER WIDE WING PETALS (FLARE OUT WIDE IN SUNSHINE) ── */}
        <g transform={`rotate(${-lowerAngle}) scale(${petalScaleX * 0.92}, ${petalScaleY})`}>
          <BotanicalLotusPetal width={34} height={54} stroke={isNight ? '#f472b6' : '#d81b60'} />
        </g>
        <g transform={`rotate(${lowerAngle}) scale(${petalScaleX * 0.92}, ${petalScaleY})`}>
          <BotanicalLotusPetal width={34} height={54} stroke={isNight ? '#f472b6' : '#d81b60'} />
        </g>

        {/* ── 6. TIER 4: FRONT CUPPED PETALS (CRADLE THE CENTRAL RECEPTACLE) ── */}
        <g transform={`translate(${-13 * bloom}, ${-3 * bloom}) rotate(${-12 * bloom}) scale(${0.72 + 0.18 * bloom})`}>
          <BotanicalLotusPetal width={38} height={46} stroke={isNight ? '#f472b6' : '#d81b60'} />
        </g>
        <g transform={`translate(${13 * bloom}, ${-3 * bloom}) rotate(${12 * bloom}) scale(${0.72 + 0.18 * bloom})`}>
          <BotanicalLotusPetal width={38} height={46} stroke={isNight ? '#f472b6' : '#d81b60'} />
        </g>

        {/* ── 7. GOLDEN SEED POD RECEPTACLE & STAMENS (UNVEILED BY SUNSHINE) ── */}
        <g opacity={podOpacity}>
          <path
            d="M -18 0 C -18 10, 18 10, 18 0 C 12 -4, -12 -4, -18 0 Z"
            fill="url(#lotusCoreGrad)"
            stroke="#b45309"
            strokeWidth="1.2"
          />
          {[-12, -8, -4, 0, 4, 8, 12].map((dotX, idx) => (
            <circle key={`dot-${idx}`} cx={dotX} cy={1.5} r={1.5} fill="#fef08a" stroke="#d97706" strokeWidth="0.5" />
          ))}
        </g>

        {/* ── 8. SLEEPING BUD SHELL ENVELOPE (EXACT MATCH TO RIGHT OF USER REF 63b0c510.png) ── */}
        {budCoverOpacity > 0.01 && (
          <g opacity={budCoverOpacity}>
            {/* Outer Oval Shell */}
            <ellipse
              cx="0"
              cy="-28"
              rx={16 + 4 * (1 - bloom)}
              ry={28 + 4 * (1 - bloom)}
              fill="url(#lotusPetalGrad)"
              stroke="#d81b60"
              strokeWidth="1.4"
            />
            {/* Inner lighter pink triangular petal cleft */}
            <polygon points="0,-52 -9,-15 9,-15" fill="#fbcfe8" opacity="0.88" />
            <line x1="0" y1="-52" x2="0" y2="-15" stroke="#ec4899" strokeWidth="1" opacity="0.7" />
          </g>
        )}

        {/* ── 9. GOLDEN BASE RECEPTACLE NODE ── */}
        <circle cx="0" cy="0" r={variant === 'center' ? 8 : 6.5} fill="url(#lotusCoreGrad)" stroke="#b45309" strokeWidth="1.2" />
      </g>
    </g>
  )
}

/* ══════════════════════════════════════════════════════════════════
   🌼 PERSPECTIVE EUROPEAN WHITE WATER LILY (NYMPHAEA ALBA)
   - True ~24° oblique water perspective matching the lily pads beneath!
   - Outer olive-green sepals + multi-tiered pointed pearl-white star petals
   - Rich 3D golden-yellow curving stamen crown & warm cream throat shadow
   - Morphs smoothly into an ivory floating cone bud when bloom -> 0
══════════════════════════════════════════════════════════════════ */
function FloatingWaterLily({ cx = 700, cy = 680, bloom = 1.0, onInspect }) {
  const renderPetalWhorl = (count, angleOffset, len, width, perspectiveY, liftScale, fill, stroke) => {
    return Array.from({ length: count }).map((_, idx) => {
      const deg = (idx / count) * 360 + angleOffset
      const rad = (deg * Math.PI) / 180
      const dx = Math.cos(rad)
      const dy = Math.sin(rad) * perspectiveY
      const cupLift = (1 - bloom) * 16 + liftScale
      const tipX = dx * len * (0.28 + 0.72 * bloom)
      const tipY = dy * len * (0.28 + 0.72 * bloom) - cupLift

      const px = -Math.sin(rad) * width
      const py = Math.cos(rad) * width * perspectiveY

      const ctrl1X = tipX * 0.42 + px
      const ctrl1Y = tipY * 0.42 + py - cupLift * 0.25
      const ctrl2X = tipX * 0.42 - px
      const ctrl2Y = tipY * 0.42 - py - cupLift * 0.25

      return (
        <g key={`wl-${count}-${idx}`}>
          <path
            d={`M 0 0 Q ${ctrl1X} ${ctrl1Y}, ${tipX} ${tipY} Q ${ctrl2X} ${ctrl2Y}, 0 0 Z`}
            fill={fill}
            stroke={stroke}
            strokeWidth="0.6"
            strokeLinejoin="round"
          />
          <line
            x1={tipX * 0.15}
            y1={tipY * 0.15}
            x2={tipX * 0.82}
            y2={tipY * 0.82}
            stroke="#cbd5e1"
            strokeWidth="0.45"
            opacity="0.45"
          />
        </g>
      )
    })
  }

  const stamenOpacity = Math.max(0, Math.min(1, (bloom - 0.2) / 0.45))

  return (
    <g
      transform={`translate(${cx}, ${cy})`}
      style={{ cursor: 'pointer' }}
      onClick={() => onInspect('waterlily')}
      title="Tap to inspect Nymphaea alba (European White Water Lily)"
    >
      {/* Subtle contact shadow onto lily pad */}
      <ellipse cx="0" cy="2" rx={14 + 12 * bloom} ry={4.5 + 3.5 * bloom} fill="#061a11" opacity="0.48" />

      {/* 1. Outer 4 Olive-Green Calyx Sepals Resting Flat on Pad */}
      {renderPetalWhorl(4, 28, 28, 6.2, 0.42, 0, 'url(#waterLilySepalGrad)', '#1e3a1e')}

      {/* 2. Outer Splayed Star Petal Whorl (10 Pointed Creamy-White Petals) */}
      {renderPetalWhorl(10, 18, 28, 5.4, 0.44, 1.5, 'url(#waterLilyPetalBackGrad)', '#cbd5e1')}

      {/* 3. Middle Cupped Whorl (9 Luminous Pearl-White Petals) */}
      {renderPetalWhorl(9, 0, 23.5, 4.8, 0.48, 5.5, 'url(#waterLilyPetalGrad)', '#cbd5e1')}

      {/* 4. Rich 3D Golden-Yellow Inward-Curving Stamen Crown */}
      <g opacity={stamenOpacity}>
        <ellipse cx="0" cy="-2" rx="6.2" ry="3.0" fill="#d97706" />
        {Array.from({ length: 16 }).map((_, idx) => {
          const deg = (idx / 16) * 360
          const rad = (deg * Math.PI) / 180
          const sx = Math.cos(rad) * 4.5
          const sy = Math.sin(rad) * 2.1 - 2
          const tx = Math.cos(rad) * 7.8
          const ty = Math.sin(rad) * 3.4 - 7.5
          return (
            <g key={`wl-stamen-${idx}`}>
              <path
                d={`M ${sx * 0.4} -2 Q ${sx} ${sy - 2}, ${tx} ${ty}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
              <circle cx={tx} cy={ty} r="0.95" fill="#fef08a" />
            </g>
          )
        })}
        <ellipse cx="0" cy="-3.5" rx="3.4" ry="1.8" fill="#fef08a" stroke="#b45309" strokeWidth="0.5" />
      </g>

      {/* 5. Inner Front Cupping Petals (Overlapping Lower Front of Stamen Crown!) */}
      {[15, 52, 90, 128, 165].map((deg, idx) => {
        const rad = (deg * Math.PI) / 180
        const len = 17.5
        const cupLift = 8 + (1 - bloom) * 9
        const tipX = Math.cos(rad) * len * (0.28 + 0.72 * bloom)
        const tipY = Math.sin(rad) * len * 0.45 * (0.28 + 0.72 * bloom) - cupLift
        const px = -Math.sin(rad) * 4.2
        const py = Math.cos(rad) * 4.2 * 0.45
        return (
          <path
            key={`wl-front-${idx}`}
            d={`M 0 0 Q ${tipX * 0.45 + px} ${tipY * 0.45 + py - 2}, ${tipX} ${tipY} Q ${tipX * 0.45 - px} ${tipY * 0.45 - py - 2}, 0 0 Z`}
            fill="url(#waterLilyPetalGrad)"
            stroke="#cbd5e1"
            strokeWidth="0.55"
            strokeLinejoin="round"
            opacity="0.96"
          />
        )
      })}
    </g>
  )
}

/* ══════════════════════════════════════════════════════════════════
   🌿 REALISTIC NOTCHED LILY PAD (WITH V-SINUS CLEFT, VEINS & DEWDROP)
   - True 20° water perspective ellipse with authentic V-shaped sinus cleft
   - Subtle organic bronze-green outer margin, radiating palmate veins & water shadow
══════════════════════════════════════════════════════════════════ */
function RealisticLilyPad({ cx, cy, rx, ry, notchSide = 'right', hasDew = true }) {
  const dir = notchSide === 'left' ? -1 : 1
  const notchOuterY1 = -ry * 0.24
  const notchOuterY2 = ry * 0.24
  const notchEdgeX = dir * rx * 0.96
  const notchApexX = dir * rx * 0.22

  const padPath = [
    `M ${notchApexX} 0`,
    `L ${notchEdgeX} ${notchOuterY1}`,
    `C ${dir * rx * 0.85} ${-ry * 0.78}, ${dir * rx * 0.35} ${-ry}, 0 ${-ry}`,
    `C ${-dir * rx * 0.62} ${-ry}, ${-dir * rx} ${-ry * 0.52}, ${-dir * rx} 0`,
    `C ${-dir * rx} ${ry * 0.55}, ${-dir * rx * 0.6} ${ry}, 0 ${ry}`,
    `C ${dir * rx * 0.38} ${ry}, ${dir * rx * 0.86} ${ry * 0.78}, ${notchEdgeX} ${notchOuterY2}`,
    `Z`,
  ].join(' ')

  const veins = [
    { x2: -dir * rx * 0.82, y2: 0 },
    { x2: -dir * rx * 0.62, y2: -ry * 0.58 },
    { x2: -dir * rx * 0.62, y2: ry * 0.58 },
    { x2: 0, y2: -ry * 0.78 },
    { x2: 0, y2: ry * 0.78 },
    { x2: dir * rx * 0.52, y2: -ry * 0.64 },
    { x2: dir * rx * 0.52, y2: ry * 0.64 },
  ]

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Soft water meniscus ring */}
      <ellipse
        cx="0"
        cy="1"
        rx={rx + 5}
        ry={ry + 2.6}
        fill="none"
        stroke="#38bdf8"
        strokeWidth="0.85"
        opacity="0.22"
      />
      {/* Cast shadow beneath lily pad on dark water */}
      <ellipse
        cx={dir * -1.5}
        cy="2.8"
        rx={rx * 0.98}
        ry={ry * 0.96}
        fill="#020b14"
        opacity="0.52"
      />

      {/* Main notched lily pad leaf */}
      <path
        d={padPath}
        fill="url(#lilyPadGrad)"
        stroke="#4d3b27"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Delicate sunlit upper rim lip */}
      <path
        d={padPath}
        fill="none"
        stroke="#6ee7b7"
        strokeWidth="0.55"
        opacity="0.28"
      />

      {/* Radiating botanical leaf veins */}
      {veins.map((v, idx) => (
        <path
          key={`vein-${idx}`}
          d={`M 0 0 Q ${v.x2 * 0.5} ${v.y2 * 0.65}, ${v.x2} ${v.y2}`}
          fill="none"
          stroke="#52b788"
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity="0.38"
        />
      ))}

      {/* Central petiole attachment dimple */}
      <ellipse cx="0" cy="0" rx="2.6" ry="1.1" fill="#132a1c" opacity="0.65" />

      {/* Natural glistening water droplet on pad */}
      {hasDew && (
        <g transform={`translate(${-dir * rx * 0.28}, ${-ry * 0.16})`}>
          <ellipse cx="0.6" cy="0.9" rx="2.4" ry="1.2" fill="#04120c" opacity="0.55" />
          <ellipse cx="0" cy="0" rx="2.1" ry="1.15" fill="#e0f2fe" opacity="0.72" />
          <circle cx="-0.6" cy="-0.35" r="0.6" fill="#ffffff" opacity="0.95" />
        </g>
      )}
    </g>
  )
}


function FloatingLotuses({ bloom = 1.0, isNight, onInspect }) {
  const bloomFactor = bloom
  const handleInspect = onInspect
  return (
    <g id="floating-aquatic-lotuses">
        {/* ── 15. FLOATING LILY PADS (ORGANIC NOTCHED LEAVES IN PERSPECTIVE) ── */}
        <RealisticLilyPad cx={636} cy={658} rx={36} ry={10.5} notchSide="right" hasDew={true} />
        <RealisticLilyPad cx={898} cy={656} rx={38} ry={11} notchSide="right" hasDew={true} />

        <RealisticLilyPad cx={700} cy={692} rx={42} ry={12} notchSide="left" hasDew={false} />
        <RealisticLilyPad cx={834} cy={704} rx={46} ry={13.5} notchSide="right" hasDew={false} />
        <RealisticLilyPad cx={954} cy={688} rx={44} ry={12.8} notchSide="left" hasDew={false} />

        <RealisticLilyPad cx={565} cy={682} rx={34} ry={10} notchSide="left" hasDew={false} />
        <RealisticLilyPad cx={1042} cy={694} rx={35} ry={10.2} notchSide="right" hasDew={false} />

        {/* Floating Star Water Lilies on Pads (Bloom with Sun, Close into Cones at Night!) */}
        <FloatingWaterLily cx={565} cy={681} bloom={bloomFactor} onInspect={handleInspect} />
        <FloatingWaterLily cx={1042} cy={693} bloom={bloomFactor} onInspect={handleInspect} />

        {/* ── 16. THE THREE SACRED LOTUSES (DYNAMIC ORGANIC BLOOMING ENGINE) ── */}
        {/* Left Sister Lotus (Awakens & Blooms from Bud into Radiant Blossom) */}
        <RealisticBloomingLotus
          x={710}
          y={585}
          stemH={90}
          scale={1.06}
          bloom={bloomFactor}
          isNight={isNight}
          variant="sister"
          onInspect={handleInspect}
        />

        {/* Center Grand Multi-Tiered Sacred Lotus (The Masterpiece Centerpiece!) */}
        <RealisticBloomingLotus
          x={840}
          y={575}
          stemH={105}
          scale={1.25}
          bloom={bloomFactor}
          isNight={isNight}
          variant="center"
          onInspect={handleInspect}
        />

        {/* Right Tender Morning Lotus (Opens from Slender Bud into Fresh Bloom) */}
        <RealisticBloomingLotus
          x={980}
          y={595}
          stemH={85}
          scale={0.96}
          bloom={bloomFactor}
          isNight={isNight}
          variant="budding"
          onInspect={handleInspect}
        />


    </g>
  )
}

export default React.memo(FloatingLotuses)
export { RealisticBloomingLotus, FloatingWaterLily, BotanicalLotusPetal }
