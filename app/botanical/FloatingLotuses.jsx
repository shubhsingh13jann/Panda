'use client'

import React from 'react'

/* ══════════════════════════════════════════════════════════════════
   🌸 SCULPTED BOTANICAL LOTUS PETAL (PLUMP CUPPED TEARDROP + VENATION)
   - Swells organically into a velvety spoon/boat cup with soft pointed tip
   - Natural inward curve offset (`curve`) so petals embrace the flower bowl
   - Delicate longitudinal botanical venation & silky edge specular highlight
══════════════════════════════════════════════════════════════════ */
function BotanicalLotusPetal({
  width = 38,
  height = 60,
  stroke = '#be185d',
  fill = 'url(#lotusPetalGrad)',
  curve = 0, // + leans tip right, - leans tip left
  veinColor = '#be185d',
  veinOpacity = 0.2,
  strokeWidth = 0.5,
  strokeOpacity = 0.65,
}) {
  const hw = width / 2
  const tipX = curve
  const midL = -hw * 1.15 + curve * 0.25
  const midR = hw * 1.15 + curve * 0.25

  const petalPath = [
    `M -3.2 0`,
    `C ${-hw * 1.02} ${-height * 0.18}, ${midL} ${-height * 0.56}, ${tipX} ${-height}`,
    `C ${midR} ${-height * 0.56}, ${hw * 1.02} ${-height * 0.18}, 3.2 0`,
    `Z`,
  ].join(' ')

  return (
    <g>
      <path
        d={petalPath}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeOpacity={strokeOpacity}
        strokeLinejoin="round"
      />
      {/* Delicate longitudinal botanical ribs & veins */}
      <path
        d={`M 0 -2 Q ${curve * 0.35} ${-height * 0.5}, ${tipX} ${-height * 0.95}`}
        fill="none"
        stroke={veinColor}
        strokeWidth="0.6"
        opacity={veinOpacity * 1.1}
      />
      <path
        d={`M -1.5 -3 Q ${-hw * 0.45 + curve * 0.2} ${-height * 0.45}, ${tipX - hw * 0.16} ${-height * 0.85}`}
        fill="none"
        stroke={veinColor}
        strokeWidth="0.45"
        opacity={veinOpacity}
      />
      <path
        d={`M 1.5 -3 Q ${hw * 0.45 + curve * 0.2} ${-height * 0.45}, ${tipX + hw * 0.16} ${-height * 0.85}`}
        fill="none"
        stroke={veinColor}
        strokeWidth="0.45"
        opacity={veinOpacity}
      />
      <path
        d={`M -2 -4 Q ${-hw * 0.78 + curve * 0.15} ${-height * 0.4}, ${tipX - hw * 0.36} ${-height * 0.7}`}
        fill="none"
        stroke={veinColor}
        strokeWidth="0.4"
        opacity={veinOpacity * 0.7}
      />
      <path
        d={`M 2 -4 Q ${hw * 0.78 + curve * 0.15} ${-height * 0.4}, ${tipX + hw * 0.36} ${-height * 0.7}`}
        fill="none"
        stroke={veinColor}
        strokeWidth="0.4"
        opacity={veinOpacity * 0.7}
      />
      {/* Soft silky inner margin rim sheen */}
      <path
        d={`M ${-hw * 0.6} ${-height * 0.28} Q ${midL * 0.82} ${-height * 0.58}, ${tipX} ${-height * 0.96}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.34"
      />
    </g>
  )
}

/* ══════════════════════════════════════════════════════════════════
   🪷 COMPLETE BIOLOGICAL SACRED LOTUS (NELUMBO NUCIFERA)
   - Curved 3D cylindrical stem anchored directly into its green lily pad
   - Subtle calyx sepals cradling the underside of the bloom cleanly
   - Back/shadowed rose petals -> glowing golden seed pod & stamens -> front petals
   - Front petals foreshorten gracefully when open so the golden heart shines out
══════════════════════════════════════════════════════════════════ */
function RealisticBloomingLotus({
  x = 832,
  y = 660,
  stemH = 44,
  scale = 1.2,
  bloom = 1.0, // 0.0 = night closed bud, 1.0 = midday open bloom
  isNight = false,
  variant = 'center', // 'center' | 'sister' | 'budding'
  lean = 0, // Horizontal offset from flower base to stem anchor on lily pad
  onInspect,
}) {
  // Smooth continuous petal flare: plump closed bud (bloom=0) -> radiant open lotus (bloom=1)
  const lowerAngle = 6 + 66 * bloom
  const midAngle = 3 + 42 * bloom
  const topAngle = 2 + 19 * bloom

  const petalScaleY = 0.9 + 0.1 * bloom
  const petalScaleX = 0.76 + 0.24 * bloom

  const podOpacity = Math.max(0, Math.min(1, (bloom - 0.22) / 0.4))
  // Perspective foreshortening of front petals when open so golden seed pod & stamens are visible!
  const frontPetalHeightScale = 1.0 - 0.38 * bloom
  const frontCupScaleX = 0.74 + 0.22 * bloom

  // Curved organic stalk anchored directly to (baseX, stemH) on the green lily pad
  const baseX = lean
  const ctrlX = lean * 0.45
  const ctrlY = stemH * 0.52
  const stemPath = `M 0 2 Q ${ctrlX} ${ctrlY}, ${baseX} ${stemH}`

  const petalStroke = isNight ? '#f472b6' : '#9d174d'
  const deepStroke = isNight ? '#db2777' : '#831843'

  // Natural golden stamens radiating around the seed pod
  const stamens = [
    -16, -14, -12, -10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10, 12, 14, 16,
  ]

  // Recessed seed cavities (carpels) across flat top of obconical torus
  const carpelPits = [
    { cx: -6.8, cy: -22.2, rx: 1.5, ry: 0.7 },
    { cx: -2.3, cy: -22.8, rx: 1.6, ry: 0.75 },
    { cx: 2.5, cy: -22.8, rx: 1.6, ry: 0.75 },
    { cx: 6.8, cy: -22.1, rx: 1.5, ry: 0.7 },
    { cx: -4.5, cy: -20.8, rx: 1.6, ry: 0.72 },
    { cx: 0, cy: -20.5, rx: 1.8, ry: 0.8 },
    { cx: 4.5, cy: -20.8, rx: 1.6, ry: 0.72 },
  ]

  return (
    <g
      transform={`translate(${x}, ${y})`}
      style={{ cursor: 'pointer' }}
      onClick={() => onInspect('lotus')}
      title="Tap to inspect Nelumbo nucifera (Sacred Lotus)"
    >
      {/* ── 1. PAD-ANCHORED STEM SOCKET & CAST SHADOW ON LILY PAD ── */}
      <g transform={`translate(${baseX}, ${stemH})`}>
        {/* Cast stalk shadow across green lily pad */}
        <ellipse
          cx={3}
          cy="1.2"
          rx="9"
          ry="2.6"
          fill="#04150d"
          opacity="0.48"
        />
        {/* Cupped petiole socket where stalk grows out of the green lily pad */}
        <ellipse
          cx="0"
          cy="0.4"
          rx="5.2"
          ry="2.0"
          fill="#0b2416"
          opacity="0.72"
        />
      </g>

      {/* ── 2. CURVED 3D BOTANICAL PEDUNCLE (STEM) CONNECTING BLOOM TO PAD ── */}
      <path
        d={stemPath}
        fill="none"
        stroke="#082414"
        strokeWidth="6.2"
        strokeLinecap="round"
      />
      <path
        d={stemPath}
        fill="none"
        stroke="url(#lotusStemGrad)"
        strokeWidth="5.0"
        strokeLinecap="round"
      />
      {/* Sunlit left ridge sheen along stalk */}
      <path
        d={`M -0.9 3 Q ${ctrlX - 0.9} ${ctrlY}, ${baseX - 0.9} ${stemH - 1}`}
        fill="none"
        stroke="#86efac"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.4"
      />

      {/* ── 3. NIGHTTIME BIOLUMINESCENT GLOW AURA ── */}
      {isNight && (
        <ellipse
          cx="0"
          cy="-26"
          rx={40 + 24 * (1 - bloom)}
          ry={34 + 20 * (1 - bloom)}
          fill="url(#sunGlowGrad)"
          opacity={0.35 * (1 - bloom)}
        />
      )}

      {/* ── 4. SCULPTED MULTI-TIERED LOTUS FLOWER HEAD ── */}
      <g transform={`scale(${scale}) rotate(${lean * 0.35})`}>
        {/* Subtle outer calyx sepals cradling the underside behind the petals */}
        <g transform={`rotate(${-18 - 18 * bloom}) scale(0.76, 0.56)`}>
          <BotanicalLotusPetal
            width={22}
            height={28}
            curve={4}
            fill="url(#lotusPetalOuterSepalGrad)"
            stroke="#1e3a1e"
            veinColor="#14532d"
            veinOpacity={0.25}
            strokeWidth={0.45}
          />
        </g>
        <g transform={`rotate(${18 + 18 * bloom}) scale(0.76, 0.56)`}>
          <BotanicalLotusPetal
            width={22}
            height={28}
            curve={-4}
            fill="url(#lotusPetalOuterSepalGrad)"
            stroke="#1e3a1e"
            veinColor="#14532d"
            veinOpacity={0.25}
            strokeWidth={0.45}
          />
        </g>
        {/* Seamless green-to-blush calyx collar connecting stem to base */}
        <path
          d="M -4.2 3.2 C -7.5 -0.2, -11 -2.8, -9.5 -5.8 L 9.5 -5.8 C 11 -2.8, 7.5 -0.2, 4.2 3.2 Z"
          fill="url(#lotusPetalOuterSepalGrad)"
          stroke="#1e3a1e"
          strokeWidth="0.45"
        />

        {/* ── TIER 1: SHADOWED BACK PETAL LAYER (DEPTH) ── */}
        <g transform={`translate(0, -1) scale(${petalScaleX * 0.96}, ${petalScaleY})`}>
          <BotanicalLotusPetal
            width={36}
            height={60}
            fill="url(#lotusPetalDeepGrad)"
            stroke={deepStroke}
            veinOpacity={0.24}
          />
        </g>
        <g transform={`translate(-2, -1) rotate(${-topAngle * 1.05}) scale(${petalScaleX * 0.94}, ${petalScaleY})`}>
          <BotanicalLotusPetal
            width={35}
            height={58}
            curve={4.5}
            fill="url(#lotusPetalDeepGrad)"
            stroke={deepStroke}
            veinOpacity={0.22}
          />
        </g>
        <g transform={`translate(2, -1) rotate(${topAngle * 1.05}) scale(${petalScaleX * 0.94}, ${petalScaleY})`}>
          <BotanicalLotusPetal
            width={35}
            height={58}
            curve={-4.5}
            fill="url(#lotusPetalDeepGrad)"
            stroke={deepStroke}
            veinOpacity={0.22}
          />
        </g>

        {/* ── TIER 2: MID-OUTER WING PETALS (CARESSING BOTH SIDES) ── */}
        <g transform={`translate(-2.5, -1) rotate(${-lowerAngle}) scale(${petalScaleX * 0.92}, ${petalScaleY * 0.95})`}>
          <BotanicalLotusPetal
            width={34}
            height={50}
            curve={7}
            fill="url(#lotusPetalMidGrad)"
            stroke={petalStroke}
            veinOpacity={0.22}
          />
        </g>
        <g transform={`translate(2.5, -1) rotate(${lowerAngle}) scale(${petalScaleX * 0.92}, ${petalScaleY * 0.95})`}>
          <BotanicalLotusPetal
            width={34}
            height={50}
            curve={-7}
            fill="url(#lotusPetalMidGrad)"
            stroke={petalStroke}
            veinOpacity={0.22}
          />
        </g>

        {/* Mid Flanking Cupped Petals */}
        <g transform={`translate(-2, -2) rotate(${-midAngle}) scale(${petalScaleX * 0.95}, ${petalScaleY})`}>
          <BotanicalLotusPetal
            width={36}
            height={55}
            curve={6}
            fill="url(#lotusPetalMidGrad)"
            stroke={petalStroke}
            veinOpacity={0.2}
          />
        </g>
        <g transform={`translate(2, -2) rotate(${midAngle}) scale(${petalScaleX * 0.95}, ${petalScaleY})`}>
          <BotanicalLotusPetal
            width={36}
            height={55}
            curve={-6}
            fill="url(#lotusPetalMidGrad)"
            stroke={petalStroke}
            veinOpacity={0.2}
          />
        </g>

        {/* ── TIER 3: GOLDEN TORUS SEED POD & STAMEN HALO (VISIBLE IN HEART OF CUP!) ── */}
        <g opacity={podOpacity}>
          {/* Back ring of delicate golden filaments + plump anthers */}
          {stamens.map((sx, idx) => {
            const norm = sx / 16
            const baseY = -15 - Math.abs(norm) * 2
            const tipX = sx * 1.25
            const tipY = -33 + Math.abs(norm) * 5.5
            const ctrlSX = sx * 1.15
            const ctrlSY = -25 + Math.abs(norm) * 2
            return (
              <g key={`stamen-${idx}`}>
                <path
                  d={`M ${sx * 0.55} ${baseY} Q ${ctrlSX} ${ctrlSY}, ${tipX} ${tipY}`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.0"
                  strokeLinecap="round"
                />
                <ellipse
                  cx={tipX}
                  cy={tipY}
                  rx="1.2"
                  ry="1.8"
                  transform={`rotate(${sx * 1.8} ${tipX} ${tipY})`}
                  fill="#fef08a"
                  stroke="#b45309"
                  strokeWidth="0.4"
                />
              </g>
            )
          })}

          {/* Obconical Golden-Chartreuse Lotus Seed Pod (Torus Receptacle) */}
          <path
            d="M -13 -22 L -6.8 -6 Q 0 -3 6.8 -6 L 13 -22 Z"
            fill="url(#lotusTorusSideGrad)"
            stroke="#854d0e"
            strokeWidth="0.6"
          />
          <ellipse
            cx="0"
            cy="-22"
            rx="13"
            ry="4.4"
            fill="url(#lotusTorusTopGrad)"
            stroke="#a16207"
            strokeWidth="0.6"
          />
          {/* Dark recessed carpel pores (seed chambers) */}
          {carpelPits.map((pit, idx) => (
            <g key={`carpel-${idx}`}>
              <ellipse cx={pit.cx} cy={pit.cy} rx={pit.rx} ry={pit.ry} fill="#422006" opacity="0.88" />
              <ellipse cx={pit.cx} cy={pit.cy - 0.15} rx={pit.rx * 0.52} ry={pit.ry * 0.52} fill="#84cc16" opacity="0.82" />
            </g>
          ))}
        </g>

        {/* ── TIER 4: FOREGROUND CUPPED PETALS (SPLAY DOWN IN DAY, FOLD TALL AT NIGHT) ── */}
        {/* Left & Right Front Cupping Petals */}
        <g
          transform={`translate(${-2 - 10 * bloom}, ${-1 * bloom}) rotate(${-5 - 15 * bloom}) scale(${frontCupScaleX}, ${frontPetalHeightScale})`}
        >
          <BotanicalLotusPetal
            width={36}
            height={50}
            curve={8}
            fill="url(#lotusPetalGrad)"
            stroke={petalStroke}
            veinOpacity={0.18}
          />
        </g>
        <g
          transform={`translate(${2 + 10 * bloom}, ${-1 * bloom}) rotate(${5 + 15 * bloom}) scale(${frontCupScaleX}, ${frontPetalHeightScale})`}
        >
          <BotanicalLotusPetal
            width={36}
            height={50}
            curve={-8}
            fill="url(#lotusPetalGrad)"
            stroke={petalStroke}
            veinOpacity={0.18}
          />
        </g>
        {/* Center Front Cradling Petal (Lifts gently in bud mode, cradles lower pod in open bloom) */}
        <g
          transform={`translate(0, 1) scale(${0.86 + 0.08 * bloom}, ${1.06 - 0.52 * bloom})`}
        >
          <BotanicalLotusPetal
            width={36}
            height={50}
            curve={0}
            fill="url(#lotusPetalGrad)"
            stroke={petalStroke}
            veinOpacity={0.16}
          />
        </g>
      </g>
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
   🪷 MASTER FLOATING AQUATIC LOTUSES & POND LILY PADS LAYER
══════════════════════════════════════════════════════════════════ */
function FloatingLotuses({ bloom = 1.0, isNight, onInspect }) {
  const bloomFactor = bloom
  const handleInspect = onInspect

  return (
    <g id="floating-aquatic-lotuses">
      {/* ── ALL FLOATING GREEN LILY PADS ON WATER SURFACE ── */}
      <RealisticLilyPad cx={636} cy={658} rx={36} ry={10.5} notchSide="right" hasDew={true} />
      <RealisticLilyPad cx={898} cy={656} rx={38} ry={11} notchSide="right" hasDew={true} />

      <RealisticLilyPad cx={700} cy={692} rx={42} ry={12} notchSide="left" hasDew={false} />
      <RealisticLilyPad cx={834} cy={704} rx={46} ry={13.5} notchSide="right" hasDew={false} />
      <RealisticLilyPad cx={954} cy={688} rx={44} ry={12.8} notchSide="left" hasDew={false} />

      <RealisticLilyPad cx={565} cy={682} rx={34} ry={10} notchSide="left" hasDew={false} />
      <RealisticLilyPad cx={1042} cy={694} rx={35} ry={10.2} notchSide="right" hasDew={false} />

      {/* ── FLOATING PERSPECTIVE WHITE WATER LILIES SEATED ON CORNER PADS ── */}
      <FloatingWaterLily cx={565} cy={681} bloom={bloomFactor} onInspect={handleInspect} />
      <FloatingWaterLily cx={1042} cy={693} bloom={bloomFactor} onInspect={handleInspect} />

      {/* ── 16. THE THREE SACRED LOTUSES (STEMS CONNECTED DIRECTLY TO GREEN PADS) ── */}
      {/* Left Sister Lotus -> connected cleanly to center (700, 692) of left green pad */}
      <RealisticBloomingLotus
        x={705}
        y={656}
        stemH={36}
        scale={1.04}
        bloom={bloomFactor}
        isNight={isNight}
        variant="sister"
        lean={-5}
        onInspect={handleInspect}
      />

      {/* Center Grand Sacred Lotus -> connected cleanly to center (834, 704) of center green pad */}
      <RealisticBloomingLotus
        x={832}
        y={660}
        stemH={44}
        scale={1.2}
        bloom={bloomFactor}
        isNight={isNight}
        variant="center"
        lean={2}
        onInspect={handleInspect}
      />

      {/* Right Tender Morning Lotus -> connected cleanly to center (954, 688) of right green pad */}
      <RealisticBloomingLotus
        x={948}
        y={658}
        stemH={30}
        scale={0.96}
        bloom={bloomFactor}
        isNight={isNight}
        variant="budding"
        lean={6}
        onInspect={handleInspect}
      />
    </g>
  )
}

export default React.memo(FloatingLotuses)
export { RealisticBloomingLotus, FloatingWaterLily, BotanicalLotusPetal }
