'use client'

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useTransform } from 'framer-motion'
import {
  FullPandaArtwork,
  PandaPuzzleTile,
  PUZZLE_TILES_CONFIG,
} from './PandaPuzzleArtwork'
import BotanicalGardenStage from './BotanicalGardenStage'
import BalloonSkyBackdrop from './BalloonSkyBackdrop'

/* ══════════════════════════════════════════════
   CONSTANTS & DATA (CONCEPT 2: HOT-AIR BASKET)
══════════════════════════════════════════════ */

const SHAYARI = `"तुम हँसो तो घर में रौनक आ जाए,
तुम्हारी डांट में भी प्यार छुपा नज़र आए 🥹💚
जब भी कभी मैं परेशान हुआ,
सबसे पहले तुम्हारी ही याद आए 🥺🐼
ऐसी कोई जगह नहीं इस दुनिया में,
जहाँ मुझे अपनी प्यारी Gg🐼 की याद न आए 💛🌸"`

const PANDA_HOT_AIR_CONFIG = [
  {
    id: 0,
    name: 'Emerald Aviator',
    theme: '#10b981',
    lightTheme: '#a7f3d0',
    accessory: 'bamboo',
    xPct: 0.15,
    yPct: 0.24,
    dur: 3.6,
    delay: 0,
    tilt: 4,
  },
  {
    id: 1,
    name: 'Sakura Cloud',
    theme: '#f43f5e',
    lightTheme: '#fbcfe8',
    accessory: 'flower',
    xPct: 0.29,
    yPct: 0.18,
    dur: 4.2,
    delay: 0.4,
    tilt: -5,
  },
  {
    id: 2,
    name: 'Royal Sunburst',
    theme: '#fbbf24',
    lightTheme: '#fef3c7',
    accessory: 'crown',
    xPct: 0.44,
    yPct: 0.26,
    dur: 3.7,
    delay: 0.2,
    tilt: 3,
  },
  {
    id: 3,
    name: 'Sky Explorer',
    theme: '#3b82f6',
    lightTheme: '#bfdbfe',
    accessory: 'goggles',
    xPct: 0.57,
    yPct: 0.19,
    dur: 3.9,
    delay: 0.6,
    tilt: -4,
  },
  {
    id: 4,
    name: 'Violet Dream',
    theme: '#8b5cf6',
    lightTheme: '#ddd6fe',
    accessory: 'heartEyes',
    xPct: 0.71,
    yPct: 0.25,
    dur: 4.3,
    delay: 0.1,
    tilt: 5,
  },
  {
    id: 5,
    name: 'Peach Horizon',
    theme: '#f97316',
    lightTheme: '#fed7aa',
    accessory: 'bowtie',
    xPct: 0.85,
    yPct: 0.19,
    dur: 3.5,
    delay: 0.5,
    tilt: -3,
  },
]

function useScreenSize() {
  const [size, setSize] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 800,
    h: typeof window !== 'undefined' ? window.innerHeight : 600,
  }))

  useEffect(() => {
    const handler = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return size
}

/* ══════════════════════════════════════════════
   1. PANDA HOT-AIR BALLOON COMPONENT
══════════════════════════════════════════════ */

function PandaHotAirBalloon({ balloon, sw, sh, basketAnchorX, basketAnchorY, popped, onPop }) {
  // Screen-specific aerostat radius clamped for both narrow phones & short laptop heights
  const r = Math.max(34, Math.min(54, sw * 0.052, sh * 0.082))
  const ry = r * 1.35

  const ax = (balloon.id % 2 === 0 ? 0.012 : -0.012) * sw
  const ay = 0.018 * sh

  const x = balloon.xPct * sw
  const y = Math.max(ry * 1.24 + ay + 12, balloon.yPct * sh)
  const { theme, lightTheme, accessory, dur, delay, tilt } = balloon

  const offsetX = useMotionValue(0)
  const offsetY = useMotionValue(0)

  // Rigging suspension cables reaching down to the wicker hot-air basket
  const ropeLeftD = useTransform([offsetX, offsetY], ([ox, oy]) => {
    const bx = x - r * 0.28 + ox
    const by = y + ry * 0.95 + oy
    const tx = basketAnchorX - 45
    return `M ${bx} ${by} C ${bx} ${(by + basketAnchorY) / 2}, ${(bx + tx) / 2} ${(by + basketAnchorY) / 2 + 15}, ${tx} ${basketAnchorY}`
  })

  const ropeRightD = useTransform([offsetX, offsetY], ([ox, oy]) => {
    const bx = x + r * 0.28 + ox
    const by = y + ry * 0.95 + oy
    const tx = basketAnchorX + 45
    return `M ${bx} ${by} C ${bx} ${(by + basketAnchorY) / 2}, ${(bx + tx) / 2} ${(by + basketAnchorY) / 2 + 15}, ${tx} ${basketAnchorY}`
  })

  // Confetti burst particles
  const confetti = useMemo(
    () =>
      Array.from({ length: 24 }).map(() => ({
        angle: Math.random() * Math.PI * 2,
        dist: 80 + Math.random() * 80,
        size: 4 + Math.random() * 6,
        color: Math.random() > 0.4 ? theme : '#fde047',
        isStar: Math.random() > 0.5,
      })),
    [theme]
  )

  // Hot-air balloon contour path (bulbous dome top tapering to burner base)
  const balloonOutline = `
    M ${x - r * 0.24} ${y + ry * 0.92}
    C ${x - r * 0.88} ${y + ry * 0.52}, ${x - r * 1.05} ${y - ry * 0.25}, ${x - r * 0.72} ${y - ry * 0.78}
    C ${x - r * 0.42} ${y - ry * 1.08}, ${x + r * 0.42} ${y - ry * 1.08}, ${x + r * 0.72} ${y - ry * 0.78}
    C ${x + r * 1.05} ${y - ry * 0.25}, ${x + r * 0.88} ${y + ry * 0.52}, ${x + r * 0.24} ${y + ry * 0.92}
    Z
  `

  return (
    <g style={{ pointerEvents: popped ? 'none' : 'auto' }}>
      {/* Rigging Suspension Cables */}
      <AnimatePresence>
        {!popped && (
          <>
            <motion.path
              d={ropeLeftD}
              stroke="rgba(254,240,138,0.7)"
              strokeWidth="1.4"
              fill="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            />
            <motion.path
              d={ropeRightD}
              stroke="rgba(254,240,138,0.7)"
              strokeWidth="1.4"
              fill="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            />
          </>
        )}
      </AnimatePresence>

      {/* Hot-Air Panda Balloon Body */}
      <AnimatePresence>
        {!popped && (
          <motion.g
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [0, ax, -ax * 0.7, ax * 0.4, 0],
              y: [0, -ay, ay * 0.6, -ay * 0.3, 0],
            }}
            exit={{
              opacity: 0,
              scale: 1.6,
              y: -80,
              transition: { duration: 0.35, ease: 'easeOut' },
            }}
            transition={{
              opacity: { duration: 0.5 },
              scale: { duration: 0.5 },
              x: { duration: dur, repeat: Infinity, ease: 'easeInOut', delay },
              y: { duration: dur * 1.15, repeat: Infinity, ease: 'easeInOut', delay },
            }}
            style={{ transformOrigin: `${x}px ${y}px`, cursor: 'crosshair', outline: 'none' }}
            role="button"
            tabIndex={0}
            aria-label={`Launch birthday dart at ${balloon.name} balloon`}
            onClick={() => onPop(balloon.id, x + offsetX.get(), y + offsetY.get())}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onPop(balloon.id, x + offsetX.get(), y + offsetY.get())
              }
            }}
            onUpdate={(latest) => {
              offsetX.set(typeof latest.x === 'number' ? latest.x : 0)
              offsetY.set(typeof latest.y === 'number' ? latest.y : 0)
            }}
          >
            <motion.g
              animate={{ rotate: [0, tilt, -tilt, tilt * 0.5, 0] }}
              transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            >
              {/* Aerostat Shadow Aura */}
              <path d={balloonOutline} fill={theme} opacity="0.3" filter="blur(10px)" />

              {/* ── 1. PANDA EARS ON TOP OF AEROSTAT ── */}
              {/* Left Ear */}
              <circle
                cx={x - r * 0.68}
                cy={y - ry * 0.78}
                r={r * 0.34}
                fill="#1e293b"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="1.2"
              />
              <circle
                cx={x - r * 0.68}
                cy={y - ry * 0.78}
                r={r * 0.17}
                fill={lightTheme}
                opacity="0.85"
              />

              {/* Right Ear */}
              <circle
                cx={x + r * 0.68}
                cy={y - ry * 0.78}
                r={r * 0.34}
                fill="#1e293b"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="1.2"
              />
              <circle
                cx={x + r * 0.68}
                cy={y - ry * 0.78}
                r={r * 0.17}
                fill={lightTheme}
                opacity="0.85"
              />

              {/* ── 2. HOT-AIR BALLOON BODY WITH VERTICAL STRIPES ── */}
              {/* Base Porcelain Body */}
              <path
                d={balloonOutline}
                fill="#ffffff"
                stroke={theme}
                strokeWidth="2.5"
              />

              {/* Left & Right Hot-Air Colored Ribs */}
              <path
                d={`
                  M ${x - r * 0.24} ${y + ry * 0.92}
                  C ${x - r * 0.75} ${y + ry * 0.52}, ${x - r * 0.95} ${y - ry * 0.25}, ${x - r * 0.65} ${y - ry * 0.78}
                  C ${x - r * 0.45} ${y - ry * 1.05}, ${x - r * 0.25} ${y - ry * 1.05}, ${x - r * 0.2} ${y - ry * 0.9}
                  C ${x - r * 0.45} ${y - ry * 0.3}, ${x - r * 0.4} ${y + ry * 0.4}, ${x - r * 0.24} ${y + ry * 0.92}
                  Z
                `}
                fill={lightTheme}
                opacity="0.55"
              />
              <path
                d={`
                  M ${x + r * 0.24} ${y + ry * 0.92}
                  C ${x + r * 0.75} ${y + ry * 0.52}, ${x + r * 0.95} ${y - ry * 0.25}, ${x + r * 0.65} ${y - ry * 0.78}
                  C ${x + r * 0.45} ${y - ry * 1.05}, ${x + r * 0.25} ${y - ry * 1.05}, ${x + r * 0.2} ${y - ry * 0.9}
                  C ${x + r * 0.45} ${y - ry * 0.3}, ${x + r * 0.4} ${y + ry * 0.4}, ${x + r * 0.24} ${y + ry * 0.92}
                  Z
                `}
                fill={lightTheme}
                opacity="0.55"
              />

              {/* Glossy Balloon Curving Sheen */}
              <ellipse
                cx={x - r * 0.35}
                cy={y - ry * 0.42}
                rx={r * 0.26}
                ry={ry * 0.22}
                fill="#ffffff"
                opacity="0.88"
              />

              {/* ── 3. PANDA FACE FEATURES (CENTER OF HOT-AIR BALLOON) ── */}
              {/* Eye Patches */}
              <ellipse
                cx={x - r * 0.32}
                cy={y - ry * 0.04}
                rx={r * 0.24}
                ry={ry * 0.26}
                transform={`rotate(-14 ${x - r * 0.32} ${y - ry * 0.04})`}
                fill="#1e293b"
              />
              <ellipse
                cx={x + r * 0.32}
                cy={y - ry * 0.04}
                rx={r * 0.24}
                ry={ry * 0.26}
                transform={`rotate(14 ${x + r * 0.32} ${y - ry * 0.04})`}
                fill="#1e293b"
              />

              {/* Eye Expressions */}
              {accessory === 'goggles' ? (
                <>
                  {/* Aviator Goggles on Eyes */}
                  <circle cx={x - r * 0.32} cy={y - ry * 0.04} r={r * 0.17} fill="#38bdf8" opacity="0.85" stroke="#fbbf24" strokeWidth="2" />
                  <circle cx={x + r * 0.32} cy={y - ry * 0.04} r={r * 0.17} fill="#38bdf8" opacity="0.85" stroke="#fbbf24" strokeWidth="2" />
                  <line x1={x - r * 0.15} y1={y - ry * 0.04} x2={x + r * 0.15} y2={y - ry * 0.04} stroke="#fbbf24" strokeWidth="2.5" />
                  <ellipse cx={x - r * 0.35} cy={y - ry * 0.08} rx={r * 0.06} ry={r * 0.03} fill="#ffffff" opacity="0.9" />
                  <ellipse cx={x + r * 0.29} cy={y - ry * 0.08} rx={r * 0.06} ry={r * 0.03} fill="#ffffff" opacity="0.9" />
                </>
              ) : accessory === 'heartEyes' ? (
                <>
                  <text x={x - r * 0.32} y={y + ry * 0.03} textAnchor="middle" fontSize={r * 0.28} fill="#f43f5e">♥</text>
                  <text x={x + r * 0.32} y={y + ry * 0.03} textAnchor="middle" fontSize={r * 0.28} fill="#f43f5e">♥</text>
                </>
              ) : (
                <>
                  {/* Sparkling Anime Eyes */}
                  <circle cx={x - r * 0.32} cy={y - ry * 0.05} r={r * 0.11} fill="#090d16" />
                  <circle cx={x - r * 0.34} cy={y - ry * 0.09} r={r * 0.045} fill="#ffffff" />
                  <circle cx={x - r * 0.29} cy={y - ry * 0.02} r={r * 0.022} fill="#ffffff" />

                  <circle cx={x + r * 0.32} cy={y - ry * 0.05} r={r * 0.11} fill="#090d16" />
                  <circle cx={x + r * 0.30} cy={y - ry * 0.09} r={r * 0.045} fill="#ffffff" />
                  <circle cx={x + r * 0.35} cy={y - ry * 0.02} r={r * 0.022} fill="#ffffff" />
                </>
              )}

              {/* Pink Rosy Cheeks */}
              <circle cx={x - r * 0.52} cy={y + ry * 0.18} r={r * 0.15} fill="#f472b6" opacity="0.65" />
              <circle cx={x + r * 0.52} cy={y + ry * 0.18} r={r * 0.15} fill="#f472b6" opacity="0.65" />

              {/* Cute Nose & Smile */}
              <ellipse cx={x} cy={y + ry * 0.14} rx={r * 0.10} ry={r * 0.07} fill="#0f172a" />
              <path
                d={`M ${x - r * 0.13} ${y + ry * 0.22} Q ${x} ${y + ry * 0.29} ${x + r * 0.13} ${y + ry * 0.22}`}
                fill="none"
                stroke="#0f172a"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* ── 4. ACCESSORY DETAILS ── */}
              {accessory === 'bamboo' && (
                <g transform={`translate(${x - r * 0.05}, ${y + ry * 0.22}) rotate(25)`}>
                  <rect x="0" y="-3" width={r * 0.45} height="6" rx="2" fill="#10b981" />
                  <path d={`M ${r * 0.4} -3 C ${r * 0.6} -12, ${r * 0.75} -6, ${r * 0.85} -8 C ${r * 0.75} 0, ${r * 0.55} -1, ${r * 0.4} 0 Z`} fill="#34d399" />
                </g>
              )}

              {accessory === 'crown' && (
                <g transform={`translate(${x}, ${y - ry * 0.95})`}>
                  <polygon
                    points={`-${r * 0.28},0 -${r * 0.36},-${r * 0.26} -${r * 0.16},-${r * 0.11} 0,-${r * 0.34} ${r * 0.16},-${r * 0.11} ${r * 0.36},-${r * 0.26} ${r * 0.28},0`}
                    fill="#fbbf24"
                    stroke="#b45309"
                    strokeWidth="1"
                  />
                  <circle cx="0" cy={-r * 0.34} r="2.5" fill="#ef4444" />
                </g>
              )}

              {accessory === 'flower' && (
                <g transform={`translate(${x - r * 0.58}, ${y - ry * 0.55})`}>
                  <circle cx="0" cy="0" r="5" fill="#f43f5e" />
                  <circle cx="-5" cy="0" r="4" fill="#fbcfe8" />
                  <circle cx="5" cy="0" r="4" fill="#fbcfe8" />
                  <circle cx="0" cy="-5" r="4" fill="#fbcfe8" />
                  <circle cx="0" cy="5" r="4" fill="#fbcfe8" />
                  <circle cx="0" cy="0" r="2.5" fill="#fde047" />
                </g>
              )}

              {accessory === 'bowtie' && (
                <g transform={`translate(${x}, ${y + ry * 0.78})`}>
                  <polygon points={`0,0 -${r * 0.22},-${r * 0.1} -${r * 0.22},${r * 0.1}`} fill="#f43f5e" />
                  <polygon points={`0,0 ${r * 0.22},-${r * 0.1} ${r * 0.22},${r * 0.1}`} fill="#f43f5e" />
                  <circle cx="0" cy="0" r={r * 0.07} fill="#fbbf24" />
                </g>
              )}

              {/* ── 5. HOT-AIR BURNER COLLAR & FLICKERING FLAME ── */}
              <rect
                x={x - r * 0.22}
                y={y + ry * 0.92}
                width={r * 0.44}
                height={ry * 0.08}
                rx="2"
                fill="#fbbf24"
                stroke="#b45309"
                strokeWidth="1"
              />
              {/* Flickering hot-air flame */}
              <path
                d={`M ${x - 3} ${y + ry * 0.92} Q ${x - 6} ${y + ry * 0.8} ${x} ${y + ry * 0.72} Q ${x + 6} ${y + ry * 0.8} ${x + 3} ${y + ry * 0.92} Z`}
                fill="#f59e0b"
                opacity="0.9"
              />
            </motion.g>
          </motion.g>
        )}
      </AnimatePresence>

      {/* Pop Starburst Effect */}
      {popped && (
        <g>
          {confetti.map((piece, index) => (
            <motion.circle
              key={index}
              cx={x}
              cy={y}
              r={piece.size}
              fill={piece.color}
              initial={{ scale: 1, opacity: 1 }}
              animate={{
                cx: x + Math.cos(piece.angle) * piece.dist,
                cy: y + Math.sin(piece.angle) * piece.dist,
                scale: 0,
                opacity: 0,
              }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
          ))}
        </g>
      )}
    </g>
  )
}

/* ══════════════════════════════════════════════
   2. WICKER HOT-AIR BASKET (STAGE 1)
══════════════════════════════════════════════ */

function WickerBasket({ cx, cy, poppedCount, total = 6 }) {
  const basketW = 210
  const basketH = 120

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Basket Soft Floating Shadow */}
      <ellipse cx="0" cy={basketH / 2 + 18} rx={basketW * 0.55} ry="14" fill="#011611" opacity="0.6" filter="blur(8px)" />

      {/* ── 1. CUTE COZY PILOT PANDA IN BASKET ── */}
      <g transform={`translate(0, ${-basketH / 2 + 6})`}>
        {/* Panda Head peeking over rim */}
        <ellipse cx="0" cy="-20" rx="34" ry="26" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />

        {/* Panda Ears */}
        <ellipse cx="-26" cy="-42" rx="13" ry="11" fill="#1e293b" />
        <ellipse cx="-26" cy="-42" rx="6" ry="5" fill="#f472b6" opacity="0.6" />
        <ellipse cx="26" cy="-42" rx="13" ry="11" fill="#1e293b" />
        <ellipse cx="26" cy="-42" rx="6" ry="5" fill="#f472b6" opacity="0.6" />

        {/* Aviator Goggles on Panda Head */}
        <rect x="-24" y="-36" width="48" height="11" rx="5" fill="#fbbf24" stroke="#92400e" strokeWidth="1" />
        <circle cx="-13" cy="-30" r="6" fill="#38bdf8" />
        <circle cx="13" cy="-30" r="6" fill="#38bdf8" />
        <line x1="-7" y1="-30" x2="7" y2="-30" stroke="#92400e" strokeWidth="2" />

        {/* Eyes & Face */}
        <ellipse cx="-13" cy="-19" rx="8" ry="9" fill="#1e293b" />
        <circle cx="-12" cy="-21" r="3" fill="#ffffff" />
        <ellipse cx="13" cy="-19" rx="8" ry="9" fill="#1e293b" />
        <circle cx="12" cy="-21" r="3" fill="#ffffff" />

        {/* Nose & Smile */}
        <ellipse cx="0" cy="-13" rx="4" ry="3" fill="#0f172a" />
        <path d="M -4 -8 Q 0 -5 4 -8" fill="none" stroke="#0f172a" strokeWidth="1.5" strokeLinecap="round" />
        {/* Pink Cheeks */}
        <circle cx="-22" cy="-14" r="5.5" fill="#f472b6" opacity="0.6" />
        <circle cx="22" cy="-14" r="5.5" fill="#f472b6" opacity="0.6" />

        {/* Panda Paws resting on the basket rim */}
        <ellipse cx="-38" cy="-2" rx="12" ry="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
        <circle cx="-38" cy="-2" r="3" fill="#f472b6" opacity="0.6" />
        <ellipse cx="38" cy="-2" rx="12" ry="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
        <circle cx="38" cy="-2" r="3" fill="#f472b6" opacity="0.6" />
      </g>

      {/* ── 2. WOVEN WICKER BASKET BODY ── */}
      {/* Basket Base */}
      <rect
        x={-basketW / 2}
        y={-basketH / 2}
        width={basketW}
        height={basketH}
        rx="14"
        fill="#92400e"
        stroke="#d97706"
        strokeWidth="2.5"
      />
      {/* Basket Texture Crosshatches */}
      {[-45, -15, 15, 45, 75].map((yOffset, i) => (
        <line
          key={`weave-h-${i}`}
          x1={-basketW / 2 + 6}
          y1={-basketH / 2 + 20 + i * 18}
          x2={basketW / 2 - 6}
          y2={-basketH / 2 + 20 + i * 18}
          stroke="#78350f"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
      ))}

      {/* Basket Top Padded Leather Rim */}
      <rect
        x={-basketW / 2 - 4}
        y={-basketH / 2 - 4}
        width={basketW + 8}
        height="14"
        rx="6"
        fill="#b45309"
        stroke="#fde047"
        strokeWidth="1.2"
      />

      {/* Brass Corner Reinforcements */}
      <circle cx={-basketW / 2 + 10} cy={basketH / 2 - 12} r="4.5" fill="#fbbf24" stroke="#78350f" strokeWidth="1" />
      <circle cx={basketW / 2 - 10} cy={basketH / 2 - 12} r="4.5" fill="#fbbf24" stroke="#78350f" strokeWidth="1" />

      {/* Sandbags on sides */}
      <ellipse cx={-basketW / 2 - 6} cy="10" rx="9" ry="13" fill="#d97706" stroke="#78350f" strokeWidth="1" />
      <ellipse cx={basketW / 2 + 6} cy="10" rx="9" ry="13" fill="#d97706" stroke="#78350f" strokeWidth="1" />

      {/* ── 3. FLIGHT BANNER & PUZZLE SLOTS ── */}
      {/* Banner */}
      <rect
        x={-basketW / 2 + 14}
        y={-basketH / 2 + 18}
        width={basketW - 28}
        height="22"
        rx="5"
        fill="#047857"
        stroke="#34d399"
        strokeWidth="1"
      />
      <text
        x="0"
        y={-basketH / 2 + 33}
        textAnchor="middle"
        fill="#fef08a"
        fontSize="11"
        fontWeight="800"
        letterSpacing="1"
      >
        ★ GG'S BIRTHDAY FLIGHT 🧺 ★
      </text>

      {/* 6 Puzzle Piece Badges on Basket Front */}
      <g transform="translate(0, 16)">
        {Array.from({ length: total }).map((_, i) => {
          const isCollected = i < poppedCount
          const px = -68 + i * 27
          return (
            <g key={i} transform={`translate(${px}, 0)`}>
              <rect
                x="-10"
                y="-10"
                width="20"
                height="20"
                rx="4"
                fill={isCollected ? '#fbbf24' : '#064e3b'}
                stroke={isCollected ? '#fef08a' : '#10b981'}
                strokeWidth="1.5"
                filter={isCollected ? 'drop-shadow(0 0 6px #f59e0b)' : 'none'}
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fontSize="10"
                fontWeight="900"
                fill={isCollected ? '#78350f' : '#6ee7b7'}
              >
                {isCollected ? '🧩' : i + 1}
              </text>
            </g>
          )
        })}
      </g>

      {/* Progress Status Text */}
      <text
        x="0"
        y={basketH / 2 - 10}
        textAnchor="middle"
        fill="#a7f3d0"
        fontSize="10.5"
        fontWeight="700"
      >
        {poppedCount < total
          ? `Untether balloons to land basket (${poppedCount}/${total})`
          : '🎉 Basket Landed! Opening Panda Jigsaw...'}
      </text>
    </g>
  )
}

/* ══════════════════════════════════════════════
   3. BASKET JIGSAW PUZZLE BOARD (STAGE 2)
══════════════════════════════════════════════ */

function PandaPuzzleGame({ onSolved }) {
  // 6 slots on the board: null if empty, or { id: number }
  const [boardSlots, setBoardSlots] = useState([null, null, null, null, null, null])

  // Unplaced pieces in tray, initially shuffled
  const [trayPieces, setTrayPieces] = useState(() => {
    return [3, 0, 5, 1, 4, 2].map((id) => ({ id }))
  })

  // Selected piece for tap-to-place
  const [selectedPiece, setSelectedPiece] = useState(null)
  const [showHint, setShowHint] = useState(false)
  const [isSolved, setIsSolved] = useState(false)

  // Verify puzzle completion
  useEffect(() => {
    const allFilled = boardSlots.every((p, idx) => p !== null && p.id === idx)
    if (allFilled && !isSolved) {
      setIsSolved(true)
      setTimeout(() => {
        onSolved?.()
      }, 2400)
    }
  }, [boardSlots, isSolved, onSolved])

  // Tap piece in tray
  const handleTrayPieceClick = (index) => {
    if (isSolved) return
    const piece = trayPieces[index]
    if (selectedPiece && selectedPiece.source === 'tray' && selectedPiece.index === index) {
      setSelectedPiece(null)
    } else {
      setSelectedPiece({ source: 'tray', index, piece })
    }
  }

  // Tap slot on board
  const handleBoardSlotClick = (slotIdx) => {
    if (isSolved) return
    const currentInSlot = boardSlots[slotIdx]

    if (selectedPiece) {
      if (selectedPiece.source === 'tray') {
        const newBoard = [...boardSlots]
        const newTray = [...trayPieces]
        newTray.splice(selectedPiece.index, 1)

        if (currentInSlot) {
          newTray.push(currentInSlot)
        }

        newBoard[slotIdx] = selectedPiece.piece
        setBoardSlots(newBoard)
        setTrayPieces(newTray)
        setSelectedPiece(null)
      } else if (selectedPiece.source === 'board') {
        const newBoard = [...boardSlots]
        const fromSlot = selectedPiece.index
        newBoard[fromSlot] = currentInSlot
        newBoard[slotIdx] = selectedPiece.piece

        setBoardSlots(newBoard)
        setSelectedPiece(null)
      }
    } else {
      if (currentInSlot) {
        setSelectedPiece({ source: 'board', index: slotIdx, piece: currentInSlot })
      }
    }
  }

  // Return piece to tray
  const handleReturnToTray = (slotIdx, e) => {
    e.stopPropagation()
    if (isSolved) return
    const piece = boardSlots[slotIdx]
    if (!piece) return

    const newBoard = [...boardSlots]
    newBoard[slotIdx] = null
    setBoardSlots(newBoard)
    setTrayPieces((prev) => [...prev, piece])
    if (selectedPiece && selectedPiece.source === 'board' && selectedPiece.index === slotIdx) {
      setSelectedPiece(null)
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        maxWidth: '680px',
        margin: '0 auto',
        padding: '12px',
        boxSizing: 'border-box',
        userSelect: 'none',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '12px' }}>
        <h3
          style={{
            margin: '0 0 4px 0',
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.4rem, 3.4vw, 2.2rem)',
            fontWeight: 800,
            background: 'linear-gradient(135deg, #fef08a, #fbbf24, #34d399)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.4))',
          }}
        >
          {isSolved ? '🎉 Safe Landing! Queen Panda Solved! 👑' : '🧺 Hot-Air Basket Jigsaw 🧩'}
        </h3>
        <p
          style={{
            margin: 0,
            fontFamily: "'Dancing Script', cursive",
            fontSize: 'clamp(1rem, 2.2vw, 1.35rem)',
            color: '#a7f3d0',
            fontWeight: 700,
          }}
        >
          {isSolved
            ? 'Basket safely utar gayi My Cutie Gg🐼🥰❤️! Sabse smart pilot! 🥰💖'
            : 'Assemble the 6 pieces from the basket to reveal Queen Panda!'}
        </p>
      </div>

      {/* ── JIGSAW BOARD (3 COLUMNS x 2 ROWS) ── */}
      <div
        style={{
          position: 'relative',
          width: 'min(94vw, 540px)',
          aspectRatio: '3 / 2',
          background: 'linear-gradient(145deg, #022c22, #011611)',
          border: '3.5px solid #d97706',
          borderRadius: '16px',
          boxShadow:
            '0 20px 50px rgba(0,0,0,0.7), 0 0 0 2px rgba(251,191,36,0.35), inset 0 0 25px rgba(16,185,129,0.25)',
          padding: '6px',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {/* Full solved artwork */}
        <AnimatePresence>
          {isSolved && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                inset: 6,
                zIndex: 10,
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: '0 0 30px rgba(251,191,36,0.6)',
              }}
            >
              <FullPandaArtwork />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 6 Grid Slots */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(2, 1fr)',
            gap: '4px',
            width: '100%',
            height: '100%',
          }}
        >
          {boardSlots.map((piece, slotIdx) => {
            const isCorrect = piece !== null && piece.id === slotIdx
            const isSlotSelected =
              selectedPiece && selectedPiece.source === 'board' && selectedPiece.index === slotIdx

            return (
              <div
                key={slotIdx}
                onClick={() => handleBoardSlotClick(slotIdx)}
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  cursor: isSolved ? 'default' : 'pointer',
                  border: isSlotSelected
                    ? '2.5px solid #fef08a'
                    : isCorrect
                    ? '2px solid #34d399'
                    : '1.5px dashed rgba(16,185,129,0.4)',
                  boxShadow: isSlotSelected
                    ? '0 0 16px #fbbf24'
                    : isCorrect
                    ? '0 0 8px rgba(52,211,153,0.5)'
                    : 'none',
                  background: 'rgba(6, 78, 59, 0.45)',
                  transition: 'all 0.25s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Translucent hint watermark */}
                {(showHint || !piece) && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      opacity: showHint ? 0.45 : 0.18,
                      filter: showHint ? 'none' : 'grayscale(100%)',
                      pointerEvents: 'none',
                      transition: 'opacity 0.3s ease',
                    }}
                  >
                    <PandaPuzzleTile pieceId={slotIdx} />
                  </div>
                )}

                {/* Empty slot number */}
                {!piece && !showHint && (
                  <span
                    style={{
                      fontSize: 'clamp(14px, 2.5vw, 20px)',
                      fontWeight: 800,
                      color: 'rgba(167,243,208,0.5)',
                      fontFamily: 'sans-serif',
                    }}
                  >
                    {slotIdx + 1}
                  </span>
                )}

                {/* Placed piece */}
                {piece && (
                  <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                    <PandaPuzzleTile pieceId={piece.id} />

                    {/* Correct match gold checkmark badge */}
                    {isCorrect && !isSolved && (
                      <div
                        style={{
                          position: 'absolute',
                          top: 4,
                          right: 4,
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: '#10b981',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '11px',
                          fontWeight: 900,
                          boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
                        }}
                      >
                        ✓
                      </div>
                    )}

                    {/* Return piece button */}
                    {!isSolved && !isCorrect && (
                      <button
                        onClick={(e) => handleReturnToTray(slotIdx, e)}
                        title="Return to tray"
                        style={{
                          position: 'absolute',
                          top: 4,
                          right: 4,
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          background: 'rgba(239,68,68,0.85)',
                          color: '#ffffff',
                          border: 'none',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '11px',
                          fontWeight: 900,
                          lineHeight: 1,
                        }}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* ── CONTROLS & HINT BUTTON ── */}
      {!isSolved && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: 'min(94vw, 540px)',
            margin: '10px 0 6px 0',
            padding: '0 4px',
            boxSizing: 'border-box',
          }}
        >
          <span
            style={{
              fontSize: 'clamp(0.85rem, 1.8vw, 1.05rem)',
              color: '#fde68a',
              fontFamily: "'Dancing Script', cursive",
              fontWeight: 700,
            }}
          >
            🧺 Pieces in basket tray: {trayPieces.length}
          </span>

          <button
            onClick={() => setShowHint((prev) => !prev)}
            style={{
              background: showHint ? '#fbbf24' : 'rgba(16,185,129,0.3)',
              color: showHint ? '#78350f' : '#a7f3d0',
              border: '1px solid #10b981',
              borderRadius: '20px',
              padding: '4px 14px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.25s ease',
            }}
          >
            💡 {showHint ? 'Hide Hint' : 'Peek Hint'}
          </button>
        </div>
      )}

      {/* ── UNPLACED PIECES TRAY ── */}
      {!isSolved && trayPieces.length > 0 && (
        <div
          style={{
            width: 'min(94vw, 540px)',
            background: 'rgba(2, 44, 34, 0.75)',
            border: '1.5px solid rgba(217,119,6,0.5)',
            borderRadius: '14px',
            padding: '10px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            flexWrap: 'wrap',
          }}
        >
          {trayPieces.map((piece, index) => {
            const isPieceSelected =
              selectedPiece && selectedPiece.source === 'tray' && selectedPiece.index === index

            return (
              <motion.div
                key={piece.id}
                onClick={() => handleTrayPieceClick(index)}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                animate={isPieceSelected ? { y: -6, scale: 1.08 } : { y: 0, scale: 1 }}
                style={{
                  width: 'clamp(55px, 12vw, 75px)',
                  aspectRatio: '1 / 1',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: isPieceSelected
                    ? '3px solid #fef08a'
                    : '1.5px solid rgba(251,191,36,0.6)',
                  boxShadow: isPieceSelected
                    ? '0 0 18px #fbbf24, 0 8px 16px rgba(0,0,0,0.6)'
                    : '0 4px 10px rgba(0,0,0,0.4)',
                  background: '#011611',
                  transition: 'border 0.2s ease, box-shadow 0.2s ease',
                  position: 'relative',
                }}
              >
                <PandaPuzzleTile pieceId={piece.id} />
                <span
                  style={{
                    position: 'absolute',
                    bottom: 2,
                    right: 4,
                    fontSize: '9px',
                    fontWeight: 900,
                    color: '#fef08a',
                    background: 'rgba(0,0,0,0.6)',
                    padding: '1px 4px',
                    borderRadius: '4px',
                  }}
                >
                  P{piece.id + 1}
                </span>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* ══════════════════════════════════════════════
   4. MAIN STAGE ORCHESTRATOR
══════════════════════════════════════════════ */

/**
 * Multi-stage Hot-Air Balloon festival flight: dart-popping 6 Panda balloons,
 * 6-piece sunlit-forest jigsaw puzzle, birthday shayari reveal, and garden transition.
 */
export default function BalloonRoseStage({ onComplete }) {
  const { w: sw, h: sh } = useScreenSize()

  // Track popped / untethered balloon IDs
  const [poppedIds, setPoppedIds] = useState(new Set())
  const [flyingDarts, setFlyingDarts] = useState([])
  const [blasts, setBlasts] = useState([])

  // Stage: 'balloons' -> 'puzzle' -> 'shayari' -> 'lotus'
  const [stage, setStage] = useState('balloons')
  const [showInfo, setShowInfo] = useState(true)
  const infoDockRef = useRef(null)
  const autoHideTimerRef = useRef(null)

  const clearAutoHideTimer = useCallback(() => {
    if (autoHideTimerRef.current) {
      clearTimeout(autoHideTimerRef.current)
      autoHideTimerRef.current = null
    }
  }, [])

  // Auto-show the guide briefly on stage mount, then tuck it into the `i` button
  useEffect(() => {
    autoHideTimerRef.current = setTimeout(() => {
      setShowInfo(false)
      autoHideTimerRef.current = null
    }, 4800)
    return clearAutoHideTimer
  }, [clearAutoHideTimer])

  useEffect(() => {
    if (stage !== 'balloons') {
      clearAutoHideTimer()
      setShowInfo(false)
      return
    }
    if (!showInfo) return
    const handleOutsideTap = (e) => {
      if (infoDockRef.current && !infoDockRef.current.contains(e.target)) {
        clearAutoHideTimer()
        setShowInfo(false)
      }
    }
    document.addEventListener('pointerdown', handleOutsideTap)
    return () => document.removeEventListener('pointerdown', handleOutsideTap)
  }, [stage, showInfo, clearAutoHideTimer])

  const audioCtxRef = useRef(null)
  const rawAudioRef = useRef({})
  const decodedAudioRef = useRef({})
  const targetedIdsRef = useRef(new Set())
  const timersRef = useRef([])

  useEffect(() => {
    const urls = { snap: '/sounds/popper-snap.mp3', pop: '/sounds/party-pop.mp3' }
    Object.entries(urls).forEach(([key, url]) => {
      fetch(url)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => {
          if (buf) rawAudioRef.current[key] = buf
        })
        .catch(() => {})
    })
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t))
      timersRef.current = []
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [])

  const unlockAudioCtx = useCallback(() => {
    if (typeof window === 'undefined') return null
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx && !audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx()
      }
      const ctx = audioCtxRef.current
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {})
      }
      if (ctx) {
        Object.entries(rawAudioRef.current).forEach(async ([key, buf]) => {
          if (!decodedAudioRef.current[key]) {
            try {
              decodedAudioRef.current[key] = await ctx.decodeAudioData(buf.slice(0))
            } catch {
              // Fallback HTMLAudioElement handles un-decoded audio
            }
          }
        })
      }
      return ctx
    } catch {
      return null
    }
  }, [])

  const playBalloonPopSound = useCallback(() => {
    const ctx = audioCtxRef.current
    const playKey = (key, vol) => {
      const decoded = decodedAudioRef.current[key]
      if (ctx && decoded) {
        try {
          const src = ctx.createBufferSource()
          src.buffer = decoded
          const g = ctx.createGain()
          g.gain.setValueAtTime(vol, ctx.currentTime)
          src.connect(g)
          g.connect(ctx.destination)
          src.start(0)
          return
        } catch {
          // Fall through
        }
      }
      try {
        const audio = new Audio(key === 'snap' ? '/sounds/popper-snap.mp3' : '/sounds/party-pop.mp3')
        audio.volume = vol
        audio.play().catch(() => {})
      } catch {
        // Optional sound
      }
    }

    playKey('snap', 0.92)
    playKey('pop', 0.72)

    // Crisp punchy balloon-membrane transient pop via Web Audio
    if (ctx) {
      try {
        const now = ctx.currentTime
        const osc = ctx.createOscillator()
        const g = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(340, now)
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.085)
        g.gain.setValueAtTime(0.28, now)
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.095)
        osc.connect(g)
        g.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.1)
      } catch {
        // Optional sound
      }
    }
  }, [])

  /** Soft paper-slide rustle & subtle crystal chime on envelope open/close. */
  const playEnvelopeRustle = useCallback(
    (mode) => {
      const ctx = unlockAudioCtx()
      if (!ctx) return
      try {
        const now = ctx.currentTime
        // Gentle filtered paper slide noise (~130ms)
        const len = Math.floor(ctx.sampleRate * 0.13)
        const buf = ctx.createBuffer(1, len, ctx.sampleRate)
        const ch = buf.getChannelData(0)
        for (let i = 0; i < len; i++) {
          const env = Math.sin((i / len) * Math.PI)
          ch[i] = (Math.random() * 2 - 1) * env * 0.25
        }
        const src = ctx.createBufferSource()
        src.buffer = buf
        const bp = ctx.createBiquadFilter()
        bp.type = 'bandpass'
        bp.frequency.setValueAtTime(mode === 'open' ? 1900 : 1200, now)
        bp.Q.setValueAtTime(1.4, now)
        const gain = ctx.createGain()
        gain.gain.setValueAtTime(0.18, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13)
        src.connect(bp)
        bp.connect(gain)
        gain.connect(ctx.destination)
        src.start(now)

        // Delicate bell sparkle when opening
        if (mode === 'open') {
          const osc = ctx.createOscillator()
          const og = ctx.createGain()
          osc.type = 'triangle'
          osc.frequency.setValueAtTime(880, now + 0.06)
          osc.frequency.exponentialRampToValueAtTime(1318.5, now + 0.24)
          og.gain.setValueAtTime(0.05, now + 0.06)
          og.gain.exponentialRampToValueAtTime(0.0001, now + 0.28)
          osc.connect(og)
          og.connect(ctx.destination)
          osc.start(now + 0.06)
          osc.stop(now + 0.3)
        }
      } catch {
        // Optional ambient SFX
      }
    },
    [unlockAudioCtx]
  )

  const basketX = sw / 2
  const basketY = sh * 0.61
  const basketAnchorX = basketX
  const basketAnchorY = basketY - 60

  const allPopped = poppedIds.size === PANDA_HOT_AIR_CONFIG.length

  // Transition from balloons to puzzle once all 6 are released
  useEffect(() => {
    if (allPopped && stage === 'balloons') {
      const timer = setTimeout(() => {
        setStage('puzzle')
      }, 1100)
      return () => clearTimeout(timer)
    }
  }, [allPopped, stage])

  const handlePop = (id, targetX, targetY) => {
    if (poppedIds.has(id) || targetedIdsRef.current.has(id)) return
    targetedIdsRef.current.add(id)
    unlockAudioCtx()

    const dartOriginX = sw * 0.5
    const dartOriginY = Math.min(sh - 84, basketY + 106)
    const tx = typeof targetX === 'number' ? targetX : sw * 0.5
    const ty = typeof targetY === 'number' ? targetY : sh * 0.2
    const angleDeg = Math.atan2(ty - dartOriginY, tx - dartOriginX) * (180 / Math.PI)
    const dartKey = `${id}-${Date.now()}`

    setFlyingDarts((prev) => [
      ...prev,
      { id: dartKey, startX: dartOriginX, startY: dartOriginY, targetX: tx, targetY: ty, angleDeg },
    ])

    const impactTimer = window.setTimeout(() => {
      setFlyingDarts((prev) => prev.filter((d) => d.id !== dartKey))
      playBalloonPopSound()

      const blastKey = `blast-${dartKey}`
      const theme = PANDA_HOT_AIR_CONFIG.find((b) => b.id === id)?.theme || '#fbbf24'
      setBlasts((prev) => [...prev, { id: blastKey, x: tx, y: ty, color: theme }])
      setPoppedIds((prev) => new Set([...prev, id]))

      const clearBlastTimer = window.setTimeout(() => {
        setBlasts((prev) => prev.filter((b) => b.id !== blastKey))
      }, 650)
      timersRef.current.push(clearBlastTimer)
    }, 210)
    timersRef.current.push(impactTimer)
  }

  const remainingDarts = Math.max(0, PANDA_HOT_AIR_CONFIG.length - poppedIds.size)

  return (
    <section
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        overflow: 'hidden',
        background:
          'linear-gradient(180deg, #1ea7e8 0%, #56ccf2 36%, #99e2fc 60%, #fed7aa 82%, #fbcfe8 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Combined Aqua Sky + Pastel Rainbow + Sunset Clouds + Distant Balloons + Misty Hills */}
      {stage !== 'lotus' && <BalloonSkyBackdrop />}

      {/* ── STAGE 1: PANDA HOT-AIR BALLOONS, WICKER BASKET & FLYING DART (SVG) ── */}
      {stage === 'balloons' && (
        <svg
          width="100%"
          height="100%"
          style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%', display: 'block' }}
          viewBox={`0 0 ${sw} ${sh}`}
        >
          {/* Floating Hot-Air Wicker Basket */}
          <WickerBasket
            cx={basketX}
            cy={basketY}
            poppedCount={poppedIds.size}
            total={6}
          />

          {/* 6 Giant Panda Hot-Air Balloons */}
          {PANDA_HOT_AIR_CONFIG.map((balloon) => (
            <PandaHotAirBalloon
              key={balloon.id}
              balloon={balloon}
              sw={sw}
              sh={sh}
              basketAnchorX={basketAnchorX}
              basketAnchorY={basketAnchorY}
              popped={poppedIds.has(balloon.id)}
              onPop={handlePop}
            />
          ))}

          {/* Impact Blast Shockwaves & Radial Rays */}
          {blasts.map((b) => (
            <g key={b.id} style={{ pointerEvents: 'none' }}>
              <motion.circle
                cx={b.x}
                cy={b.y}
                fill="none"
                stroke="#fef08a"
                strokeWidth="4"
                initial={{ r: 8, opacity: 1 }}
                animate={{ r: 82, opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
              <motion.circle
                cx={b.x}
                cy={b.y}
                fill="none"
                stroke={b.color}
                strokeWidth="3"
                initial={{ r: 4, opacity: 0.95 }}
                animate={{ r: 62, opacity: 0 }}
                transition={{ duration: 0.38, ease: 'easeOut' }}
              />
              {Array.from({ length: 8 }).map((_, ri) => {
                const ang = (ri / 8) * Math.PI * 2
                return (
                  <motion.line
                    key={ri}
                    x1={b.x + Math.cos(ang) * 14}
                    y1={b.y + Math.sin(ang) * 14}
                    x2={b.x + Math.cos(ang) * 44}
                    y2={b.y + Math.sin(ang) * 44}
                    stroke={ri % 2 === 0 ? '#ffffff' : '#fbbf24'}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    initial={{ opacity: 1, scale: 0.5 }}
                    animate={{ opacity: 0, scale: 1.35 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    style={{ transformOrigin: `${b.x}px ${b.y}px` }}
                  />
                )
              })}
            </g>
          ))}

          {/* Active Flying Birthday Darts */}
          {flyingDarts.map((d) => (
            <motion.g
              key={d.id}
              initial={{ x: d.startX, y: d.startY, scale: 1.1 }}
              animate={{ x: d.targetX, y: d.targetY, scale: 0.92 }}
              transition={{ duration: 0.21, ease: [0.22, 0.85, 0.36, 1] }}
              style={{ pointerEvents: 'none' }}
            >
              <g transform={`rotate(${d.angleDeg})`}>
                {/* Sparkle streak behind flying dart */}
                <line x1="-54" y1="0" x2="-12" y2="0" stroke="rgba(254, 240, 138, 0.78)" strokeWidth="3" strokeLinecap="round" />
                {/* Feathered tail fins */}
                <polygon points="-24,0 -34,-8 -20,-4" fill="#f43f5e" stroke="#fef08a" strokeWidth="0.9" />
                <polygon points="-24,0 -34,8 -20,4" fill="#f43f5e" stroke="#fef08a" strokeWidth="0.9" />
                {/* Sleek golden dart shaft */}
                <line x1="-22" y1="0" x2="10" y2="0" stroke="#fbbf24" strokeWidth="4.2" strokeLinecap="round" />
                {/* Needle tip */}
                <polygon points="10,-3.5 22,0 10,3.5" fill="#fffbeb" stroke="#d97706" strokeWidth="0.8" />
              </g>
            </motion.g>
          ))}
        </svg>
      )}

      {/* ── STAGE 2: 6-PIECE PANDA JIGSAW BOARD ── */}
      {stage === 'puzzle' && (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(6, 24, 38, 0.44)',
            backdropFilter: 'blur(3px)',
            zIndex: 10,
          }}
        >
          <PandaPuzzleGame onSolved={() => setStage('shayari')} />
        </div>
      )}

      {/* ── STAGE 3: SHAYARI LETTER (UNLOCKED AFTER SOLVING JIGSAW) ── */}
      {stage === 'shayari' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: 'min(92vw, 560px)',
            background: 'linear-gradient(155deg, #ffffff 0%, #f0fdf4 50%, #ecfdf5 100%)',
            border: '2px solid #a7f3d0',
            borderRadius: '24px',
            padding: 'clamp(20px, 4vh, 32px) clamp(18px, 4vw, 36px)',
            boxShadow:
              '0 30px 70px rgba(16,185,129,0.35), 0 0 0 6px rgba(255,255,255,0.7)',
            textAlign: 'center',
            boxSizing: 'border-box',
            zIndex: 15,
            cursor: 'pointer',
          }}
          onClick={() => setStage('lotus')}
        >
          <div style={{ fontSize: '18px', color: '#10b981', marginBottom: '8px' }}>
            🎋 ✦ 👑 QUEEN GG'S BIRTHDAY FLIGHT 🐼 ✦ 🎋
          </div>

          <div
            style={{
              fontFamily: "'Dancing Script', cursive",
              color: '#064e3b',
              whiteSpace: 'pre-line',
              fontSize: 'clamp(1.15rem, 2.5vw, 1.55rem)',
              lineHeight: 1.55,
              fontWeight: 700,
              margin: '12px 0',
            }}
          >
            {SHAYARI}
          </div>

          <div
            style={{
              width: '60%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #34d399, transparent)',
              margin: '14px auto',
            }}
          />

          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            style={{
              fontSize: 'clamp(0.85rem, 1.8vw, 1rem)',
              color: '#059669',
              fontFamily: 'system-ui, sans-serif',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontWeight: 800,
              background: 'rgba(16, 185, 129, 0.12)',
              padding: '8px 18px',
              borderRadius: '20px',
              display: 'inline-block',
            }}
          >
            🌸 Enter the Enchanted Botanical Garden 🌿
          </motion.div>
        </motion.div>
      )}

      {/* ── STAGE 4: ENCHANTED BOTANICAL SUNRISE GARDEN & LAKE ── */}
      {stage === 'lotus' && (
        <BotanicalGardenStage
          sw={sw}
          sh={sh}
          onComplete={onComplete}
        />
      )}

      {/* ── DART QUIVER COUNTER & CUTE INFO POPOVER BUTTON ── */}
      {stage === 'balloons' && (
        <div
          ref={infoDockRef}
          style={{
            position: 'absolute',
            bottom: 'clamp(0.85rem, 2.5vh, 1.75rem)',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            pointerEvents: 'none',
            userSelect: 'none',
            width: 'min(94vw, 480px)',
          }}
        >
          {/* Expandable Cute Storybook Info Card */}
          <AnimatePresence>
            {showInfo && (
              <motion.div
                key="balloon-info-popover"
                role="dialog"
                aria-label="Birthday Balloon Flight Guide"
                initial={{ opacity: 0, y: 14, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                style={{
                  position: 'relative',
                  marginBottom: '12px',
                  width: 'min(92vw, 430px)',
                  padding: '14px 16px 13px',
                  borderRadius: '24px',
                  background:
                    'linear-gradient(155deg, rgba(255, 253, 248, 0.97) 0%, rgba(255, 241, 246, 0.96) 55%, rgba(236, 254, 255, 0.96) 100%)',
                  border: '2px solid rgba(251, 191, 36, 0.72)',
                  boxShadow:
                    '0 18px 40px rgba(15, 23, 42, 0.22), 0 0 0 4px rgba(255, 255, 255, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(14px)',
                  pointerEvents: 'auto',
                  textAlign: 'center',
                  boxSizing: 'border-box',
                }}
              >
                {/* Header strip & close button */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    marginBottom: '8px',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '3px 11px',
                      borderRadius: '999px',
                      background:
                        'linear-gradient(135deg, rgba(251, 113, 133, 0.16), rgba(251, 191, 36, 0.2))',
                      border: '1px solid rgba(244, 63, 94, 0.28)',
                      color: '#9f1239',
                      fontFamily: 'system-ui, sans-serif',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                    }}
                  >
                    <span>🎈</span>
                    <span>Flight Guide</span>
                    <span>✨</span>
                  </span>

                  <motion.button
                    type="button"
                    aria-label="Close guide"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      clearAutoHideTimer()
                      setShowInfo(false)
                    }}
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '999px',
                      border: '1px solid rgba(244, 63, 94, 0.25)',
                      background: 'rgba(255, 228, 230, 0.85)',
                      color: '#be123c',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      padding: 0,
                      lineHeight: 1,
                    }}
                  >
                    ✕
                  </motion.button>
                </div>

                {/* Main Hinglish message preserved verbatim */}
                <p
                  style={{
                    margin: 0,
                    color: '#6b1d45',
                    fontSize: 'clamp(1.06rem, 2.5vw, 1.36rem)',
                    fontFamily: "'Dancing Script', cursive",
                    fontWeight: 700,
                    lineHeight: 1.42,
                    textShadow: '0 1px 0 rgba(255, 255, 255, 0.9)',
                  }}
                >
                  🐼 Gg! Kisi bhi Panda Balloon ko tap karo aur pop karo! 🎈 Har balloon mein ek cute puzzle piece chhipa hai! 🧩💗
                </p>

                {/* Cute mini pastel step chips */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '6px',
                    marginTop: '10px',
                    paddingTop: '9px',
                    borderTop: '1px dashed rgba(244, 114, 182, 0.35)',
                  }}
                >
                  {[
                    { icon: '🎯', label: 'Pop 6 Balloons' },
                    { icon: '🧩', label: 'Solve Puzzle' },
                    { icon: '🌸', label: 'Unlock Surprise' },
                  ].map((step) => (
                    <span
                      key={step.label}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '3px 9px',
                        borderRadius: '999px',
                        background: 'rgba(255, 255, 255, 0.86)',
                        border: '1px solid rgba(16, 185, 129, 0.25)',
                        color: '#0f766e',
                        fontFamily: 'system-ui, sans-serif',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                      }}
                    >
                      <span>{step.icon}</span>
                      <span>{step.label}</span>
                    </span>
                  ))}
                </div>

                {/* Little pointer triangle down toward the dock */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    bottom: '-8px',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(45deg)',
                    width: '14px',
                    height: '14px',
                    background: 'rgba(242, 250, 252, 0.98)',
                    borderRight: '2px solid rgba(251, 191, 36, 0.72)',
                    borderBottom: '2px solid rgba(251, 191, 36, 0.72)',
                    borderBottomRightRadius: '3px',
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Frosted Pearl-Cream Dock: Dart Counter + Cute Panda-Ear Info Button */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '5px 7px 5px 14px',
              borderRadius: '999px',
              background:
                'linear-gradient(135deg, rgba(255, 252, 245, 0.92) 0%, rgba(255, 241, 246, 0.9) 55%, rgba(236, 253, 245, 0.9) 100%)',
              border: '1.5px solid rgba(251, 191, 36, 0.72)',
              boxShadow:
                '0 10px 26px rgba(15, 23, 42, 0.18), 0 0 0 3px rgba(255, 255, 255, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(12px)',
              pointerEvents: 'auto',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                color: '#115e59',
                fontFamily: 'system-ui, sans-serif',
                fontSize: 'clamp(0.75rem, 1.6vw, 0.88rem)',
                fontWeight: 800,
                letterSpacing: '0.25px',
                whiteSpace: 'nowrap',
              }}
            >
              <span>🎯</span>
              <span>Darts Ready:</span>
              <span
                style={{
                  padding: '2px 9px',
                  borderRadius: '999px',
                  background:
                    remainingDarts > 0
                      ? 'linear-gradient(135deg, #fde68a, #fbcfe8)'
                      : 'linear-gradient(135deg, #a7f3d0, #6ee7b7)',
                  color: '#7c2d12',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  border: '1px solid rgba(245, 158, 11, 0.45)',
                }}
              >
                {remainingDarts} / 6
              </span>
            </div>

            {/* Cute Panda-Eared Interactive `i` Button */}
            <motion.button
              type="button"
              aria-label={showInfo ? 'Hide balloon guide' : 'Show balloon guide'}
              aria-expanded={showInfo}
              whileHover={{ scale: 1.09, y: -1 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                clearAutoHideTimer()
                setShowInfo((prev) => !prev)
              }}
              style={{
                position: 'relative',
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                border: showInfo
                  ? '1.5px solid #fff1f2'
                  : '1.5px solid rgba(244, 63, 94, 0.45)',
                background: showInfo
                  ? 'linear-gradient(135deg, #fb7185 0%, #f43f5e 100%)'
                  : 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 55%, #fef3c7 100%)',
                color: showInfo ? '#ffffff' : '#be123c',
                boxShadow: showInfo
                  ? '0 4px 14px rgba(244, 63, 94, 0.42)'
                  : '0 4px 12px rgba(244, 114, 182, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                flexShrink: 0,
              }}
            >
              {/* Tiny cute panda ears perched on top of the i-button */}
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '-4px',
                  left: '3px',
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  background: '#1e293b',
                  border: '1.5px solid #fff8f1',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.18)',
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '3px',
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  background: '#1e293b',
                  border: '1.5px solid #fff8f1',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.18)',
                }}
              />

              {/* Subtle pulsing attention halo when unopened */}
              {!showInfo && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.38, 1], opacity: [0.55, 0, 0.55] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    inset: '-3px',
                    borderRadius: '999px',
                    border: '2px solid rgba(251, 113, 133, 0.6)',
                    pointerEvents: 'none',
                  }}
                />
              )}

              <span
                style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  fontStyle: 'italic',
                  fontWeight: 900,
                  fontSize: '1.08rem',
                  lineHeight: 1,
                  position: 'relative',
                  top: '0.5px',
                }}
              >
                i
              </span>
            </motion.button>
          </div>
        </div>
      )}
    </section>
  )
}
