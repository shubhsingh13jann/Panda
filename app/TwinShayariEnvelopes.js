'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue } from 'framer-motion'

/* ══════════════════════════════════════════════════════════════════════════
   SHAYARI DATA FOR THE TWO KEEPSAKE ENVELOPES
══════════════════════════════════════════════════════════════════════════ */

const ENVELOPE_LETTERS = [
  {
    id: 0,
    label: 'Letter 1 • Pyaar & Fikr',
    sealEmoji: '🌸',
    stampEmoji: '🧸',
    footerFlourish: '🧸🌸',
    theme: {
      // Sakura Blush Palette
      bodyGrad: 'linear-gradient(160deg, #fff5f7 0%, #ffe4ec 55%, #fecdd3 100%)',
      pocketTopGrad: 'linear-gradient(180deg, #ffe4ec 0%, #fecdd3 100%)',
      flapGrad: 'linear-gradient(165deg, #fff1f5 0%, #fecdd3 85%, #fda4af 100%)',
      flapInnerGrad: 'linear-gradient(180deg, #fffbeb 0%, #fde68a 55%, #fbcfe8 100%)',
      pocketInnerBg: 'linear-gradient(180deg, #9f1239 0%, #be123c 100%)',
      border: '#fda4af',
      borderGlow: 'rgba(244, 63, 94, 0.28)',
      sealGrad: 'radial-gradient(circle at 32% 30%, #ffe4e6 0%, #fb7185 52%, #e11d48 100%)',
      sealRing: '#fde68a',
      inkColor: '#6b1d45',
      titleColor: '#9f1239',
      chipBg: 'rgba(255, 228, 230, 0.85)',
      chipText: '#9f1239',
      sheetBg: 'linear-gradient(165deg, #fffdf9 0%, #fff7f9 60%, #fff1f5 100%)',
      sheetBorder: '#f9a8d4',
      inkGlow: 'rgba(244, 63, 94, 0.45)',
    },
    lines: [
      'Aapki daant mein bhi ek alag sa pyaar hai 🥹💕,',
      'Aapki fikr mein chhupa mera sansaar hai 🌷💚.',
      'Kabhi hansa deti hain 🤭, kabhi samjha deti hain 🥺,',
      'Meri Gg 🐼🥰❤️, aap sach mein bemisaal hain 🐼👑💖.',
    ],
  },
  {
    id: 1,
    label: 'Letter 2 • Panda Moments',
    sealEmoji: '✨',
    stampEmoji: '🐼',
    footerFlourish: '✨🫶🏻🌈',
    theme: {
      // Pastel Sky & Soft Lavender Palette
      bodyGrad: 'linear-gradient(160deg, #f5f8ff 0%, #e0e7ff 55%, #ddd6fe 100%)',
      pocketTopGrad: 'linear-gradient(180deg, #e0f2fe 0%, #ddd6fe 100%)',
      flapGrad: 'linear-gradient(165deg, #f0f9ff 0%, #e0e7ff 75%, #c4b5fd 100%)',
      flapInnerGrad: 'linear-gradient(180deg, #fefce8 0%, #fde68a 52%, #e0e7ff 100%)',
      pocketInnerBg: 'linear-gradient(180deg, #3730a3 0%, #4f46e5 100%)',
      border: '#a5b4fc',
      borderGlow: 'rgba(99, 102, 241, 0.26)',
      sealGrad: 'radial-gradient(circle at 32% 30%, #fef3c7 0%, #a78bfa 55%, #6366f1 100%)',
      sealRing: '#fde68a',
      inkColor: '#312e81',
      titleColor: '#4338ca',
      chipBg: 'rgba(224, 231, 255, 0.88)',
      chipText: '#3730a3',
      sheetBg: 'linear-gradient(165deg, #fffdf9 0%, #f5f8ff 60%, #f3e8ff 100%)',
      sheetBorder: '#c4b5fd',
      inkGlow: 'rgba(99, 102, 241, 0.42)',
    },
    lines: [
      'Duniya mein log toh bahut mil jaate hain 🌍,',
      'Par aap jaise pyaare kahan mil paate hain 🥹💗.',
      'Aap hamesha yun hi hansti-muskurati rahiye 😚🌷,',
      'Kyunki aapke bina hamare Panda moments adhoore reh jaate hain 🤭🐼💛.',
    ],
  },
]

/* ══════════════════════════════════════════════════════════════════════════
   ROYAL GOLD-NIB FOUNTAIN PEN SVG (NIB TIP ANCHORED AT BOTTOM-LEFT (0, 0))
══════════════════════════════════════════════════════════════════════════ */

function RoyalFountainPen() {
  return (
    <svg
      width="74"
      height="74"
      viewBox="0 0 80 80"
      style={{
        overflow: 'visible',
        filter: 'drop-shadow(0 4px 10px rgba(15, 23, 42, 0.28))',
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="penBarrelGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffdf7" />
          <stop offset="48%" stopColor="#ffe4e6" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>
        <linearGradient id="penGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="45%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="nibGoldGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>

      {/* Subtle wet ink spark right at the nib tip (3, 77) */}
      <circle cx="3" cy="77" r="3.2" fill="#f59e0b" opacity="0.65" />
      <circle cx="3" cy="77" r="1.5" fill="#fffbeb" />

      {/* Pen slanted naturally down-left from top-right like a hand writing */}
      <g transform="translate(3, 77) rotate(8) translate(-3, -77)">
        {/* Shimmering Gold Beveled Nib */}
        <path
          d="M 3 77 L 10 60 L 14 64 L 18 68 Z"
          fill="url(#nibGoldGrad)"
          stroke="#78350f"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        {/* Nib slit & breather heart/dot */}
        <line x1="3" y1="77" x2="11.5" y2="66.5" stroke="#451a03" strokeWidth="0.85" />
        <circle cx="11.8" cy="66.2" r="1.3" fill="#451a03" />

        {/* Gold Grip Collar */}
        <polygon
          points="10,60 18,68 23,63 15,55"
          fill="url(#penGoldGrad)"
          stroke="#92400e"
          strokeWidth="0.7"
        />

        {/* Ivory & Sakura-Rose Barrel */}
        <polygon
          points="15,55 23,63 59,27 51,19"
          fill="url(#penBarrelGrad)"
          stroke="#fb7185"
          strokeWidth="0.9"
        />
        {/* Gloss highlight stripe along barrel */}
        <line
          x1="19"
          y1="56"
          x2="53"
          y2="22"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Decorative Twin Gold Rings */}
        <polygon
          points="27,43 35,51 37.5,48.5 29.5,40.5"
          fill="url(#penGoldGrad)"
          stroke="#92400e"
          strokeWidth="0.5"
        />
        <polygon
          points="48,22 56,30 59,27 51,19"
          fill="url(#penGoldGrad)"
          stroke="#92400e"
          strokeWidth="0.6"
        />

        {/* Crown Finial Jewel */}
        <polygon
          points="51,19 59,27 66,18 60,12"
          fill="url(#penGoldGrad)"
          stroke="#92400e"
          strokeWidth="0.7"
        />
        <circle cx="62" cy="16" r="2.2" fill="#fda4af" stroke="#fff" strokeWidth="0.6" />
      </g>
    </svg>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   SINGLE INTERACTIVE 3D ENVELOPE POCKET (STAYS ANCHORED BELOW THE SHEET)
══════════════════════════════════════════════════════════════════════════ */

function SingleEnvelopePocket({
  letter,
  isOpen,
  isRead,
  isDimmed,
  paperOut,
  onClick,
  isMobile,
}) {
  const { theme } = letter
  // Keep envelope dimensions fixed across idle/open states to avoid layout reflow
  const envW = isMobile ? 142 : 204
  const envH = isMobile ? 94 : 132

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`${letter.label} — ${isOpen ? 'Close envelope' : 'Open envelope'}`}
      whileHover={{ y: isOpen ? -2 : -4, scale: isOpen ? 1.01 : 1.025 }}
      whileTap={{ scale: 0.97 }}
      animate={{
        opacity: isDimmed ? 0.52 : 1,
        scale: isOpen ? 1.03 : isDimmed ? 0.95 : 1,
        y: isOpen ? 3 : 0,
      }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'relative',
        width: `${envW}px`,
        height: `${envH}px`,
        padding: 0,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        perspective: '950px',
        outline: 'none',
        flexShrink: 0,
        willChange: 'transform, opacity',
      }}
    >
      {/* 1. Envelope Back Wall & Deep Lining */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '14px',
          background: theme.bodyGrad,
          border: `1.8px solid ${theme.border}`,
          boxShadow: isOpen
            ? `0 12px 26px ${theme.borderGlow}`
            : '0 8px 18px rgba(15, 23, 42, 0.12)',
          overflow: 'visible',
        }}
      >
        {/* Dark rich silk interior visible inside the open mouth */}
        <div
          style={{
            position: 'absolute',
            inset: '4px',
            borderRadius: '11px',
            background: theme.pocketInnerBg,
            opacity: isOpen ? 0.92 : 0.15,
            transition: 'opacity 0.35s ease',
          }}
        />
      </div>

      {/* 2. Top 3D Triangular Flap (behind emerged sheet once open!) */}
      <motion.div
        animate={{
          rotateX: isOpen ? 172 : 0,
        }}
        transition={{ duration: 0.44, ease: [0.25, 0.9, 0.32, 1] }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '58%',
          transformOrigin: 'top center',
          transformStyle: 'preserve-3d',
          zIndex: isOpen ? 1 : 4,
          pointerEvents: 'none',
        }}
      >
        {/* Front exterior of flap */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 230 88"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            filter: 'drop-shadow(0 3px 5px rgba(15, 23, 42, 0.14))',
          }}
        >
          <path
            d="M 2 2 L 228 2 L 118 82 Q 115 84 112 82 Z"
            fill={letter.id === 0 ? '#ffe4ec' : '#e0e7ff'}
            stroke={theme.border}
            strokeWidth="2.2"
          />
          <path
            d="M 12 7 L 218 7 L 115 76 Z"
            fill="none"
            stroke="rgba(251, 191, 36, 0.55)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Inner golden silk lining visible once flap swings up */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 230 88"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: 0,
            transform: 'rotateX(180deg)',
            backfaceVisibility: 'hidden',
          }}
        >
          <path
            d="M 2 2 L 228 2 L 118 82 Q 115 84 112 82 Z"
            fill={letter.id === 0 ? '#fffbeb' : '#fefce8'}
            stroke="#fbbf24"
            strokeWidth="2"
          />
        </svg>
      </motion.div>

      {/* 3. Inner Mini Paper Stub peeking & dipping smoothly inside the pocket */}
      <motion.div
        aria-hidden="true"
        animate={{
          y: paperOut ? -34 : isOpen ? -16 : 6,
          opacity: paperOut ? 0 : isOpen ? 1 : 0,
          scale: paperOut ? 1.06 : 0.94,
        }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          left: '10%',
          right: '10%',
          top: '14%',
          height: '72%',
          borderRadius: '10px',
          background: theme.sheetBg,
          border: `1.5px solid ${theme.sheetBorder}`,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
          zIndex: 2,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: '10px',
          fontSize: isMobile ? '0.68rem' : '0.8rem',
          color: theme.inkColor,
          fontFamily: "'Dancing Script', cursive",
          fontWeight: 700,
        }}
      >
        <span>{letter.footerFlourish}</span>
      </motion.div>

      {/* 4. Front Side & Bottom Envelope Pocket Triangles */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 230 150"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          pointerEvents: 'none',
          borderRadius: '14px',
        }}
      >
        {/* Left & Right Fold Flaps */}
        <path
          d="M 2 6 L 106 78 L 2 144 Z"
          fill={letter.id === 0 ? '#ffdbe6' : '#d8e0fe'}
          stroke={theme.border}
          strokeWidth="1.2"
        />
        <path
          d="M 228 6 L 124 78 L 228 144 Z"
          fill={letter.id === 0 ? '#ffdbe6' : '#d8e0fe'}
          stroke={theme.border}
          strokeWidth="1.2"
        />
        {/* Bottom Front Envelope Pocket */}
        <path
          d="M 2 148 L 106 76 Q 115 70 124 76 L 228 148 Z"
          fill={letter.id === 0 ? '#fff1f5' : '#eef2ff'}
          stroke={theme.border}
          strokeWidth="1.6"
        />
        {/* Gold Foil Inner Trim on Pocket Peak */}
        <path
          d="M 14 146 L 108 82 Q 115 77 122 82 L 216 146"
          fill="none"
          stroke="rgba(251, 191, 36, 0.58)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Mini Postage Stamp (Top-right corner of closed pocket) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: isMobile ? '7px' : '9px',
          right: isMobile ? '8px' : '10px',
          zIndex: 5,
          width: isMobile ? '22px' : '26px',
          height: isMobile ? '24px' : '29px',
          borderRadius: '4px',
          background: '#fffdf8',
          border: '1.5px dashed rgba(245, 158, 11, 0.72)',
          boxShadow: '0 2px 6px rgba(15,23,42,0.12)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: isMobile ? '0.68rem' : '0.84rem',
          lineHeight: 1,
          opacity: isOpen ? 0.55 : 0.96,
          pointerEvents: 'none',
        }}
      >
        <span>{letter.stampEmoji}</span>
      </div>

      {/* Wax Seal Medallion (pops off gracefully when envelope opens) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="wax-seal"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.35, opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            style={{
              position: 'absolute',
              top: '52%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: isMobile ? '34px' : '40px',
              height: isMobile ? '34px' : '40px',
              borderRadius: '50%',
              background: theme.sealGrad,
              border: `2px solid ${theme.sealRing}`,
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.22), inset 0 2px 4px rgba(255,255,255,0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isMobile ? '0.95rem' : '1.1rem',
              zIndex: 6,
              pointerEvents: 'none',
            }}
          >
            {letter.sealEmoji}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Label Badge on Envelope Pocket */}
      <div
        style={{
          position: 'absolute',
          bottom: isMobile ? '7px' : '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 5,
          padding: isMobile ? '2px 8px' : '3px 10px',
          borderRadius: '999px',
          background: theme.chipBg,
          border: `1px solid ${theme.border}`,
          color: theme.chipText,
          fontFamily: 'system-ui, sans-serif',
          fontSize: isMobile ? '0.58rem' : '0.68rem',
          fontWeight: 800,
          whiteSpace: 'nowrap',
          boxShadow: '0 2px 6px rgba(15,23,42,0.08)',
          pointerEvents: 'none',
        }}
      >
        {isOpen
          ? 'Tap to Tuck Back 💌'
          : isRead
            ? `${letter.label} ✓`
            : letter.label}
      </div>
    </motion.button>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   EXPANDED PARCHMENT LETTER SHEET WITH LIVE FOUNTAIN PEN WRITING
══════════════════════════════════════════════════════════════════════════ */

function ParchmentWritingSheet({
  letter,
  replayTick,
  writingDone,
  onWritingComplete,
  onReplay,
  onRequestClose,
  onPenStroke,
  onFinishChime,
}) {
  const { theme, lines, footerFlourish } = letter
  const writingBoxRef = useRef(null)
  const lineRefs = useRef([])
  const spanRefs = useRef([])
  const rafRef = useRef(null)
  const lastStrokeAtRef = useRef(0)
  const onCompleteRef = useRef(onWritingComplete)
  const onStrokeRef = useRef(onPenStroke)
  const onChimeRef = useRef(onFinishChime)
  onCompleteRef.current = onWritingComplete
  onStrokeRef.current = onPenStroke
  onChimeRef.current = onFinishChime

  const penX = useMotionValue(0)
  const penY = useMotionValue(0)
  const penRotate = useMotionValue(0)
  const [penActive, setPenActive] = useState(true)

  useEffect(() => {
    setPenActive(true)
    lastStrokeAtRef.current = 0
    const totalLines = lines.length + 1 // 4 shayari lines + footer flourish
    const clips = lineRefs.current

    // Reset all lines to hidden before handwriting begins
    for (let i = 0; i < totalLines; i++) {
      if (clips[i]) {
        clips[i].style.clipPath = 'inset(-4px 100% -4px -4px)'
        clips[i].style.opacity = '1'
      }
    }

    // Pre-cache line box metrics once (and refresh only on resize) -> ZERO rAF layout thrash
    let cachedBoxes = []
    const measureBoxes = () => {
      cachedBoxes = spanRefs.current.slice(0, totalLines).map((el) =>
        el
          ? {
              left: el.offsetLeft,
              top: el.offsetTop,
              width: el.offsetWidth,
              height: el.offsetHeight,
            }
          : { left: 0, top: 0, width: 0, height: 24 }
      )
    }

    const allTexts = [...lines, footerFlourish]
    const durations = allTexts.map((txt, idx) =>
      idx === allTexts.length - 1 ? 650 : Math.max(1450, txt.length * 40)
    )
    const pauseBetweenLines = 150

    // Start writing once accordion expansion finishes smoothly (360ms)
    const windows = []
    let cursorMs = 360
    for (let i = 0; i < totalLines; i++) {
      const start = cursorMs
      const end = start + durations[i]
      windows.push({ start, end })
      cursorMs = end + pauseBetweenLines
    }
    const totalDuration = cursorMs + 100

    let startTs = null
    let finished = false
    let lastCompletedIdx = -1

    measureBoxes()
    window.addEventListener('resize', measureBoxes)

    const tick = (now) => {
      if (!startTs) {
        startTs = now
        measureBoxes()
      }
      const elapsed = now - startTs

      let isWritingNow = false
      for (let i = 0; i < totalLines; i++) {
        const w = windows[i]
        const clipEl = clips[i]
        const box = cachedBoxes[i]
        if (!clipEl || !box) continue

        if (elapsed >= w.end) {
          if (i > lastCompletedIdx) {
            clipEl.style.clipPath = 'inset(-4px 0% -4px -4px)'
            lastCompletedIdx = i
          }
        } else if (elapsed >= w.start) {
          isWritingNow = true
          const p = Math.min(1, Math.max(0, (elapsed - w.start) / (w.end - w.start)))
          clipEl.style.clipPath = `inset(-4px ${(1 - p) * 100}% -4px -4px)`

          const bobY = Math.sin(elapsed * 0.034) * 2
          const tilt = Math.cos(elapsed * 0.026) * 4
          penX.set(box.left + box.width * p)
          penY.set(box.top + box.height * 0.72 + bobY)
          penRotate.set(tilt)
        } else {
          if (i > 0 && elapsed >= windows[i - 1].end && elapsed < w.start) {
            const prevBox = cachedBoxes[i - 1]
            if (prevBox) {
              const tp = (elapsed - windows[i - 1].end) / (w.start - windows[i - 1].end)
              const easeTp = tp * (2 - tp)
              const fromX = prevBox.left + prevBox.width
              const fromY = prevBox.top + prevBox.height * 0.72
              const toX = box.left
              const toY = box.top + box.height * 0.72
              penX.set(fromX + (toX - fromX) * easeTp)
              penY.set(fromY + (toY - fromY) * easeTp - Math.sin(easeTp * Math.PI) * 9)
              penRotate.set(5)
            }
          }
          break
        }
      }

      if (isWritingNow && now - lastStrokeAtRef.current >= 74) {
        lastStrokeAtRef.current = now
        onStrokeRef.current?.()
      }

      if (elapsed < windows[0].start && cachedBoxes[0]) {
        const b0 = cachedBoxes[0]
        penX.set(b0.left)
        penY.set(b0.top + b0.height * 0.72 - (1 - elapsed / windows[0].start) * 10)
        penRotate.set(-4)
      }

      if (elapsed >= totalDuration && !finished) {
        finished = true
        setPenActive(false)
        onChimeRef.current?.()
        onCompleteRef.current?.()
        return
      }

      if (!finished) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('resize', measureBoxes)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [letter.id, replayTick, lines, footerFlourish, penX, penY, penRotate])

  const originOffsetX = letter.id === 0 ? -64 : 64

  return (
    <motion.div
      key={`sheet-${letter.id}`}
      initial={{
        height: 0,
        opacity: 0,
        marginBottom: 0,
      }}
      animate={{
        height: 'auto',
        opacity: 1,
        marginBottom: 14,
      }}
      exit={{
        height: 0,
        opacity: 0,
        marginBottom: 0,
        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
      }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      style={{
        overflow: 'hidden',
        position: 'relative',
        zIndex: 6,
        willChange: 'height, opacity',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 42, x: originOffsetX, scale: 0.88 }}
        animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
        exit={{
          opacity: 0,
          y: 44,
          x: originOffsetX,
          scale: 0.86,
          transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] },
        }}
        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'relative',
          width: '100%',
          borderRadius: '20px',
          background: theme.sheetBg,
          border: `1.8px solid ${theme.sheetBorder}`,
          boxShadow: '0 14px 30px rgba(15, 23, 42, 0.12)',
          padding: 'clamp(14px, 2.5vh, 22px) clamp(10px, 2.5vw, 22px)',
          boxSizing: 'border-box',
          willChange: 'transform, opacity',
        }}
      >
      {/* Subtle stationery ruled notebook lines */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '14px',
          backgroundImage:
            'repeating-linear-gradient(180deg, transparent 0px, transparent 27px, rgba(244, 114, 182, 0.08) 28px)',
          pointerEvents: 'none',
          borderRadius: '14px',
        }}
      />

      {/* Sheet Top Bar: Title + Replay + Close */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          marginBottom: '10px',
        }}
      >
        <span
          style={{
            padding: '3px 10px',
            borderRadius: '999px',
            background: theme.chipBg,
            color: theme.titleColor,
            fontFamily: 'system-ui, sans-serif',
            fontSize: '0.7rem',
            fontWeight: 800,
            letterSpacing: '0.4px',
          }}
        >
          {letter.sealEmoji} {letter.label}
        </span>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          {writingDone && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.93 }}
              onClick={onReplay}
              style={{
                padding: '3px 10px',
                borderRadius: '999px',
                border: `1px solid ${theme.border}`,
                background: 'rgba(255, 255, 255, 0.9)',
                color: theme.titleColor,
                fontFamily: 'system-ui, sans-serif',
                fontSize: '0.68rem',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              🔄 Replay Pen
            </motion.button>
          )}
          <motion.button
            type="button"
            aria-label="Fold letter back into envelope"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={onRequestClose}
            style={{
              width: '26px',
              height: '26px',
              borderRadius: '999px',
              border: `1px solid ${theme.border}`,
              background: 'rgba(255, 255, 255, 0.92)',
              color: theme.titleColor,
              fontSize: '0.76rem',
              fontWeight: 900,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
            }}
          >
            ✕
          </motion.button>
        </div>
      </div>

      {/* Live Ink-Written Shayari Lines + Gliding Fountain Pen */}
      <div
        ref={writingBoxRef}
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '12px 0 4px',
        }}
      >
        {[...lines, footerFlourish].map((text, idx) => {
          const isFlourish = idx === lines.length
          return (
            <div
              key={`${letter.id}-line-${idx}`}
              style={{
                marginTop: isFlourish ? '10px' : '2px',
                lineHeight: 1.62,
              }}
            >
              <span
                ref={(el) => {
                  // Clip and measure on the EXACT same inline-block span so nib aligns 1:1
                  lineRefs.current[idx] = el
                  spanRefs.current[idx] = el
                }}
                style={{
                  display: 'inline-block',
                  whiteSpace: 'nowrap',
                  clipPath: 'inset(-4px 100% -4px -4px)',
                  willChange: 'clip-path',
                  fontFamily: "'Dancing Script', cursive",
                  color: theme.inkColor,
                  fontWeight: 700,
                  fontSize: isFlourish
                    ? 'clamp(0.95rem, 2.5vw, 1.25rem)'
                    : 'clamp(0.62rem, 2.4vw, 1.02rem)',
                }}
              >
                {text}
              </span>
            </div>
          )
        })}

        {/* Floating Royal Gold-Nib Fountain Pen Positioned Directly at Nib Tip */}
        <AnimatePresence>
          {penActive && (
            <motion.div
              key="active-pen"
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.85 }}
              transition={{ duration: 0.2 }}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                x: penX,
                y: penY,
                rotate: penRotate,
                // Offset by scaled (3, 77) inside the 74x74 SVG so nib touches (penX, penY)
                marginLeft: '-3px',
                marginTop: '-71px',
                transformOrigin: '3px 71px',
                backdropFilter: 'blur(12px)',
                pointerEvents: 'none',
                zIndex: 10,
              }}
            >
              <RoyalFountainPen />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </motion.div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   UNIFIED PEARL ROSE-GOLD KEEPSAKE FOLIO FRAME (MAIN EXPORT)
══════════════════════════════════════════════════════════════════════════ */

export default function TwinShayariEnvelopes({ onContinue, playRustle }) {
  // openId: null | 0 | 1
  const [openId, setOpenId] = useState(null)
  // paperOutId tracks when the paper sheet has lifted clear of the flap
  const [paperOutId, setPaperOutId] = useState(null)
  const [writingDone, setWritingDone] = useState(false)
  const [readIds, setReadIds] = useState(() => new Set())
  const [replayTick, setReplayTick] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  const timersRef = useRef([])
  const audioCtxRef = useRef(null)
  const noiseBufRef = useRef(null)

  const unlockWritingAudio = useCallback(() => {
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
      if (ctx && !noiseBufRef.current) {
        const len = Math.floor(ctx.sampleRate * 0.2)
        const buf = ctx.createBuffer(1, len, ctx.sampleRate)
        const data = buf.getChannelData(0)
        for (let i = 0; i < len; i++) {
          data[i] = Math.random() * 2 - 1
        }
        noiseBufRef.current = buf
      }
      return ctx
    } catch {
      return null
    }
  }, [])

  const playPenStroke = useCallback(() => {
    const ctx = audioCtxRef.current
    const noiseBuf = noiseBufRef.current
    if (!ctx || !noiseBuf || ctx.state !== 'running') return
    try {
      const now = ctx.currentTime
      const dur = 0.044
      const src = ctx.createBufferSource()
      src.buffer = noiseBuf
      src.playbackRate.value = 0.88 + Math.random() * 0.26

      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.setValueAtTime(2450 + Math.random() * 950, now)
      bp.Q.setValueAtTime(2.6, now)

      const gain = ctx.createGain()
      const peak = 0.14 + Math.random() * 0.07
      gain.gain.setValueAtTime(0.001, now)
      gain.gain.linearRampToValueAtTime(peak, now + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur)

      src.connect(bp)
      bp.connect(gain)
      gain.connect(ctx.destination)
      src.start(now, Math.random() * 0.12, dur)
    } catch {
      // Optional writing SFX
    }
  }, [])

  const playFinishChime = useCallback(() => {
    const ctx = audioCtxRef.current
    if (!ctx || ctx.state !== 'running') return
    try {
      const now = ctx.currentTime
      ;[1046.5, 1318.5, 1567.98].forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const g = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, now + idx * 0.075)
        g.gain.setValueAtTime(0.055, now + idx * 0.075)
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.075 + 0.34)
        osc.connect(g)
        g.connect(ctx.destination)
        osc.start(now + idx * 0.075)
        osc.stop(now + idx * 0.075 + 0.36)
      })
    } catch {
      // Optional chime
    }
  }, [])

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t))
    timersRef.current = []
  }, [])

  useEffect(() => {
    const syncViewport = () => setIsMobile(window.innerWidth < 600)
    syncViewport()
    window.addEventListener('resize', syncViewport)
    return () => {
      window.removeEventListener('resize', syncViewport)
      clearTimers()
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [clearTimers])

  const openEnvelope = useCallback(
    (id) => {
      clearTimers()
      unlockWritingAudio()
      playRustle?.('open')
      setWritingDone(false)
      setOpenId(id)
      // Step 1: Flap opens first (~210ms), then sheet rises smoothly out
      const t1 = setTimeout(() => {
        setPaperOutId(id)
      }, 210)
      timersRef.current.push(t1)
    },
    [clearTimers, playRustle, unlockWritingAudio]
  )

  const closeEnvelope = useCallback(
    (thenOpenId = null) => {
      clearTimers()
      unlockWritingAudio()
      playRustle?.('close')
      setWritingDone(false)
      // Step 1: Parchment slides smoothly back into the envelope
      setPaperOutId(null)
      // Step 2: Once tucked inside (~320ms), flap folds shut cleanly
      const t1 = setTimeout(() => {
        setOpenId(null)
        if (thenOpenId !== null) {
          const t2 = setTimeout(() => {
            openEnvelope(thenOpenId)
          }, 210)
          timersRef.current.push(t2)
        }
      }, 320)
      timersRef.current.push(t1)
    },
    [clearTimers, openEnvelope, playRustle, unlockWritingAudio]
  )

  const handleEnvelopeClick = (id) => {
    if (openId === id) {
      // Clicking the same envelope tucks page back inside & closes flap
      closeEnvelope(null)
    } else if (openId !== null) {
      // Another envelope is open -> tuck that one back first, then open clicked one
      closeEnvelope(id)
    } else {
      openEnvelope(id)
    }
  }

  const handleWritingDone = useCallback((id) => {
    setWritingDone(true)
    setReadIds((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      return next
    })
  }, [])

  const activeLetter =
    paperOutId !== null ? ENVELOPE_LETTERS.find((l) => l.id === paperOutId) : null
  const bothRead = readIds.size === ENVELOPE_LETTERS.length

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 26 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'relative',
        width: 'min(95vw, 760px)',
        maxHeight: '90dvh',
        overflowY: 'auto',
        background:
          'linear-gradient(155deg, rgba(255, 253, 250, 0.98) 0%, rgba(255, 241, 246, 0.97) 52%, rgba(245, 243, 255, 0.97) 100%)',
        border: '2.5px solid rgba(244, 163, 184, 0.88)',
        borderRadius: '28px',
        padding: 'clamp(16px, 2.8vh, 26px) clamp(12px, 3vw, 28px)',
        boxShadow:
          '0 24px 54px rgba(15, 23, 42, 0.22), 0 0 0 5px rgba(255, 255, 255, 0.65), inset 0 0 0 2px rgba(251, 191, 36, 0.35)',
        textAlign: 'center',
        boxSizing: 'border-box',
        zIndex: 15,
        willChange: 'transform',
      }}
    >
      {/* Dainty Corner Sparkle Filigrees */}
      {[
        { top: '10px', left: '14px' },
        { top: '10px', right: '14px' },
        { bottom: '10px', left: '14px' },
        { bottom: '10px', right: '14px' },
      ].map((pos, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          style={{
            position: 'absolute',
            ...pos,
            color: '#f59e0b',
            fontSize: '0.85rem',
            opacity: 0.72,
            pointerEvents: 'none',
          }}
        >
          ✦
        </span>
      ))}

      {/* Unified Folio Title Banner */}
      <div
        style={{
          fontSize: 'clamp(0.75rem, 1.8vw, 0.95rem)',
          color: '#be185d',
          fontFamily: 'system-ui, sans-serif',
          fontWeight: 800,
          letterSpacing: '1.2px',
          marginBottom: '4px',
        }}
      >
        🎋 ✦ 👑 QUEEN GG'S BIRTHDAY FLIGHT 🐼 ✦ 🎋
      </div>

      <h2
        style={{
          margin: '0 0 6px',
          fontFamily: "'Dancing Script', cursive",
          fontSize: 'clamp(1.15rem, 2.8vw, 1.6rem)',
          fontWeight: 700,
          color: '#831843',
        }}
      >
        💗🐼 Meri Pyaari Gg 🥰❤️🐼💗
      </h2>

      <p
        style={{
          margin: '0 0 14px',
          fontFamily: 'system-ui, sans-serif',
          fontSize: 'clamp(0.72rem, 1.5vw, 0.84rem)',
          color: '#64748b',
          fontWeight: 600,
        }}
      >
        {openId === null
          ? 'Tap any sealed envelope below to reveal your birthday shayari 💌✨'
          : 'Tap the same open envelope (or ✕) anytime to fold the letter smoothly back inside 💌'}
      </p>

      {/* Active Popped-Out Shayari Sheet (Direct AnimatePresence child for smooth return animation) */}
      <AnimatePresence mode="wait">
        {activeLetter && (
          <ParchmentWritingSheet
            key={`sheet-${activeLetter.id}`}
            letter={activeLetter}
            replayTick={replayTick}
            writingDone={writingDone}
            onWritingComplete={() => handleWritingDone(activeLetter.id)}
            onReplay={() => {
              unlockWritingAudio()
              setWritingDone(false)
              setReplayTick((t) => t + 1)
            }}
            onRequestClose={() => closeEnvelope(null)}
            onPenStroke={playPenStroke}
            onFinishChime={playFinishChime}
          />
        )}
      </AnimatePresence>

      {/* Twin Envelopes Dock inside the Single Outer Rose-Gold Border */}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: isMobile ? '12px' : '28px',
          padding: '16px 6px 6px',
          height: isMobile ? '114px' : '152px',
        }}
      >
        {ENVELOPE_LETTERS.map((letter) => (
          <SingleEnvelopePocket
            key={letter.id}
            letter={letter}
            isOpen={openId === letter.id}
            isRead={readIds.has(letter.id)}
            isDimmed={openId !== null && openId !== letter.id}
            paperOut={paperOutId === letter.id}
            onClick={() => handleEnvelopeClick(letter.id)}
            isMobile={isMobile}
          />
        ))}
      </div>

      {/* Subtle Divider */}
      <div
        style={{
          width: '62%',
          height: '1px',
          background:
            'linear-gradient(90deg, transparent, rgba(244, 114, 182, 0.55), transparent)',
          margin: '16px auto 14px',
        }}
      />

      {/* Explicit Botanical Garden Entry Button (Never triggers accidentally from envelope taps) */}
      <motion.button
        type="button"
        onClick={onContinue}
        whileHover={{ scale: 1.04, y: -1 }}
        whileTap={{ scale: 0.96 }}
        animate={bothRead ? { scale: [1, 1.045, 1] } : undefined}
        transition={bothRead ? { repeat: Infinity, duration: 1.8 } : undefined}
        style={{
          fontSize: 'clamp(0.76rem, 1.7vw, 0.95rem)',
          color: bothRead ? '#ffffff' : '#065f46',
          fontFamily: 'system-ui, sans-serif',
          letterSpacing: '1.3px',
          textTransform: 'uppercase',
          fontWeight: 800,
          background: bothRead
            ? 'linear-gradient(135deg, #fb7185 0%, #f59e0b 50%, #10b981 100%)'
            : 'linear-gradient(135deg, rgba(209, 250, 229, 0.9) 0%, rgba(254, 243, 199, 0.85) 100%)',
          border: bothRead
            ? '1.5px solid #fef08a'
            : '1.5px solid rgba(16, 185, 129, 0.4)',
          boxShadow: bothRead
            ? '0 10px 24px rgba(244, 63, 94, 0.32)'
            : '0 6px 16px rgba(16, 185, 129, 0.16)',
          padding: '10px 20px',
          borderRadius: '999px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
        }}
      >
        <span>🌸</span>
        <span>
          {bothRead
            ? 'Both Letters Read! Enter Botanical Garden ✨'
            : 'Enter the Enchanted Botanical Garden'}
        </span>
        <span>🌿</span>
      </motion.button>
    </motion.div>
  )
}
