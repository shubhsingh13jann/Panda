'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const heartPoint = (t) => {
  const x = 16 * Math.pow(Math.sin(t), 3)
  const y = -(
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t)
  )
  return { x, y }
}

const POPPER_SOUNDS = {
  pop: '/sounds/party-pop.mp3',
  snap: '/sounds/popper-snap.mp3',
}

const BALLOON_THEMES = [
  { body: '#fff7fa', mid: '#ffe4ef', dark: '#f9a8d4', rim: '#fbcfe8' }, // Pearl White
  { body: '#fb7185', mid: '#f43f5e', dark: '#be123c', rim: '#fecdd3' }, // Strawberry Rose
  { body: '#fde047', mid: '#fbbf24', dark: '#d97706', rim: '#fef9c3' }, // Champagne Gold
  { body: '#f472b6', mid: '#ec4899', dark: '#9d174d', rim: '#fbcfe8' }, // Bubblegum Pink
  { body: '#7dd3fc', mid: '#38bdf8', dark: '#0369a1', rim: '#e0f2fe' }, // Sky Aqua
  { body: '#d8b4fe', mid: '#c084fc', dark: '#7e22ce', rim: '#f3e8ff' }, // Pastel Lavender
]

const CONFETTI_COLORS = [
  '#ffffff',
  '#fb7185',
  '#fbbf24',
  '#f472b6',
  '#38bdf8',
  '#c084fc',
  '#34d399',
  '#fde68a',
]

/**
 * Interactive Pearl-White & Strawberry-Rose silk curtain reveal featuring
 * a medallion trigger, party-popper confetti cannons, balloons, and pop sound.
 */
export default function RealisticCurtainStage({ onStart, onFinish }) {
  const canvasRef = useRef(null)
  const [opened, setOpened] = useState(false)
  const [isOpeningState, setIsOpeningState] = useState(false)
  const [passThrough, setPassThrough] = useState(false)
  const [fadeIn, setFadeIn] = useState(false)

  const audioCtxRef = useRef(null)
  const rawBytesRef = useRef({})
  const decodedRef = useRef({})
  const triggerPeelRef = useRef(null)
  const timersRef = useRef([])

  useEffect(() => {
    const id = requestAnimationFrame(() => setFadeIn(true))
    return () => cancelAnimationFrame(id)
  }, [])

  // Preload party popper MP3 files into memory on mount
  useEffect(() => {
    Object.entries(POPPER_SOUNDS).forEach(([key, url]) => {
      fetch(url)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => {
          if (buf) rawBytesRef.current[key] = buf
        })
        .catch(() => {})
    })
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t))
      timersRef.current = []
    }
  }, [])

  const playPopperCelebrationSound = useCallback(() => {
    if (typeof window === 'undefined') return

    let ctx = audioCtxRef.current
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx && !ctx) {
        ctx = new AudioCtx()
        audioCtxRef.current = ctx
      }
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {})
      }
    } catch {
      ctx = null
    }

    const playClip = (key, volume = 0.85, delayMs = 0) => {
      const run = async () => {
        const decoded = decodedRef.current[key]
        if (ctx && decoded) {
          try {
            const src = ctx.createBufferSource()
            src.buffer = decoded
            const gain = ctx.createGain()
            gain.gain.setValueAtTime(volume, ctx.currentTime)
            src.connect(gain)
            gain.connect(ctx.destination)
            src.start(0)
            return
          } catch {
            // Fall through to HTMLAudioElement
          }
        }

        try {
          const audio = new Audio(POPPER_SOUNDS[key])
          audio.volume = volume
          audio.play().catch(() => {})
        } catch {
          // Optional sound
        }

        if (ctx && rawBytesRef.current[key] && !decodedRef.current[key]) {
          try {
            decodedRef.current[key] = await ctx.decodeAudioData(rawBytesRef.current[key].slice(0))
          } catch {
            // Ignore decode error
          }
        }
      }

      if (delayMs <= 0) {
        run()
      } else {
        const timer = window.setTimeout(run, delayMs)
        timersRef.current.push(timer)
      }
    }

    // Twin staggered party-popper POP + joyful confetti shimmer
    playClip('snap', 0.9, 0)
    playClip('pop', 0.85, 65)
    playClip('snap', 0.72, 210)
    playClip('pop', 0.78, 280)

    // Subtle sparkle chord shimmer behind the pop
    if (ctx) {
      try {
        const now = ctx.currentTime + 0.08
        ;[523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = ctx.createOscillator()
          const g = ctx.createGain()
          osc.type = 'triangle'
          osc.frequency.setValueAtTime(freq, now + i * 0.045)
          g.gain.setValueAtTime(0.0001, now + i * 0.045)
          g.gain.exponentialRampToValueAtTime(0.04, now + i * 0.045 + 0.03)
          g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.045 + 0.45)
          osc.connect(g)
          g.connect(ctx.destination)
          osc.start(now + i * 0.045)
          osc.stop(now + i * 0.045 + 0.48)
        })
      } catch {
        // Optional chime
      }
    }
  }, [])

  const onStartRef = useRef(onStart)
  const onFinishRef = useRef(onFinish)
  const playPopRef = useRef(playPopperCelebrationSound)
  useEffect(() => {
    onStartRef.current = onStart
    onFinishRef.current = onFinish
    playPopRef.current = playPopperCelebrationSound
  })

  const isOpeningRef = useRef(false)
  const openStartTsRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let raf = 0
    let running = true

    let width = 0
    let height = 0
    let cx = 0
    let cy = 0
    let scale = 1

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const stageW = Math.min(width * 0.9, 720)
      const stageH = height
      const maxHeartHeight = stageH * 0.84
      const maxHeartWidth = stageW

      scale = Math.min(maxHeartWidth / 32, maxHeartHeight / 28.923)
      cx = width / 2
      cy = stageH * 0.5 - 2.538 * scale
    }

    resize()
    window.addEventListener('resize', resize)

    const GOLD = { r: 251, g: 191, b: 36 }
    const ROSE_PINK = { r: 244, g: 114, b: 182 }
    const PEARL_WHITE = { r: 255, g: 246, b: 250 }

    const OPEN_DURATION = 3400
    let progress = 0
    let crestTriggered = false
    let passedThrough = false

    const trailingSparks = []
    const shockwaves = []
    const driftingPetals = []
    const celebrationBalloons = []
    const popperConfetti = []
    const popperCannons = []

    const spawnTipSparks = (sx, sy, count = 2) => {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2
        const spd = Math.random() * 2.2 + 0.6
        const pick = i % 3 === 0 ? PEARL_WHITE : i % 3 === 1 ? GOLD : ROSE_PINK
        trailingSparks.push({
          x: sx,
          y: sy,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd + 0.3,
          size: Math.random() * 2.8 + 1.2,
          life: 1,
          decay: 0.02 + Math.random() * 0.02,
          color: pick,
        })
      }
    }

    const spawnCelebrationWave = () => {
      const w = width || window.innerWidth
      const h = height || window.innerHeight
      const isCompact = w < 640

      // 1. Visual twin Party-Popper Cannons on bottom-left & bottom-right
      popperCannons.push(
        { x: w * 0.08, y: h * 0.88, angle: -Math.PI * 0.34, life: 1 },
        { x: w * 0.92, y: h * 0.88, angle: -Math.PI * 0.66, life: 1 }
      )

      // 2. Party Popper bursts (left & right upward sprays + high canopy shower) -> falling confetti & ribbons!
      const blastFromCannon = (originX, originY, baseAngle, count) => {
        for (let i = 0; i < count; i++) {
          const spread = (Math.random() - 0.5) * 0.95
          const ang = baseAngle + spread
          const spd = (isCompact ? 7 : 10) + Math.random() * (isCompact ? 6.5 : 8.5)
          const shapes = ['ribbon', 'rect', 'star', 'circle']
          popperConfetti.push({
            x: originX,
            y: originY,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            gravity: 0.16 + Math.random() * 0.08,
            drag: 0.985,
            size: (isCompact ? 6 : 8) + Math.random() * 7,
            color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            shape: shapes[i % shapes.length],
            rot: Math.random() * Math.PI * 2,
            rotSpd: (Math.random() - 0.5) * 0.18,
            flutterPhase: Math.random() * Math.PI * 2,
            flutterSpd: 0.08 + Math.random() * 0.06,
            alpha: 1,
          })
        }
      }

      blastFromCannon(w * 0.08, h * 0.88, -Math.PI * 0.33, isCompact ? 34 : 46)
      blastFromCannon(w * 0.92, h * 0.88, -Math.PI * 0.67, isCompact ? 34 : 46)

      // Additional falling top confetti & ribbons raining down softly
      const topRainCount = isCompact ? 26 : 38
      for (let i = 0; i < topRainCount; i++) {
        popperConfetti.push({
          x: Math.random() * w,
          y: -20 - Math.random() * h * 0.35,
          vx: (Math.random() - 0.5) * 2.2,
          vy: 1.8 + Math.random() * 2.4,
          gravity: 0.05 + Math.random() * 0.04,
          drag: 0.994,
          size: (isCompact ? 6 : 7.5) + Math.random() * 6,
          color: CONFETTI_COLORS[(i + 2) % CONFETTI_COLORS.length],
          shape: i % 3 === 0 ? 'ribbon' : i % 3 === 1 ? 'star' : 'rect',
          rot: Math.random() * Math.PI * 2,
          rotSpd: (Math.random() - 0.5) * 0.12,
          flutterPhase: Math.random() * Math.PI * 2,
          flutterSpd: 0.07 + Math.random() * 0.05,
          alpha: 0.95,
        })
      }

      // 3. Rising Glossy Multi-Colored Balloons
      const balloonCount = isCompact ? 13 : 18
      for (let i = 0; i < balloonCount; i++) {
        const theme = BALLOON_THEMES[i % BALLOON_THEMES.length]
        const rx = (isCompact ? 20 : 25) + Math.random() * (isCompact ? 10 : 14)
        celebrationBalloons.push({
          x: w * (0.06 + (i / Math.max(1, balloonCount - 1)) * 0.88) + (Math.random() - 0.5) * 24,
          y: h + 65 + Math.random() * 220,
          vy: -(2.3 + Math.random() * 2.1),
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.03 + Math.random() * 0.025,
          swayAmp: 0.7 + Math.random() * 0.9,
          rx,
          ry: rx * 1.18,
          tilt: (Math.random() - 0.5) * 0.24,
          theme,
          alpha: 0.95,
        })
      }
    }

    const triggerPeel = () => {
      if (isOpeningRef.current) return
      isOpeningRef.current = true
      openStartTsRef.current = performance.now()
      setIsOpeningState(true)
      if (playPopRef.current) playPopRef.current()
      if (onStartRef.current) onStartRef.current()

      spawnCelebrationWave()

      const apexY = cy + 17 * scale
      for (let i = 0; i < 32; i++) {
        const a = Math.random() * Math.PI * 2
        const spd = Math.random() * 4.2 + 1
        trailingSparks.push({
          x: cx,
          y: apexY,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 0.6,
          size: Math.random() * 3 + 1.4,
          life: 1,
          decay: 0.018 + Math.random() * 0.015,
          color: i % 3 === 0 ? PEARL_WHITE : i % 3 === 1 ? GOLD : ROSE_PINK,
        })
      }
    }
    triggerPeelRef.current = triggerPeel

    canvas.addEventListener('click', triggerPeel)
    canvas.addEventListener('pointerdown', triggerPeel)
    window.addEventListener('pointerdown', triggerPeel, { once: true })
    window.addEventListener('click', triggerPeel, { once: true })

    for (let i = 0; i < 24; i++) {
      driftingPetals.push({
        x: Math.random() * (width || 800),
        y: Math.random() * (height || 800),
        vx: (Math.random() - 0.5) * 0.5,
        vy: Math.random() * 0.6 + 0.4,
        size: Math.random() * 3.5 + 3,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.016 + Math.random() * 0.012,
        opacity: Math.random() * 0.4 + 0.5,
      })
    }

    const render = (now) => {
      if (!running) return

      if (isOpeningRef.current) {
        const elapsed = now - openStartTsRef.current
        progress = Math.min(1, elapsed / OPEN_DURATION)

        if (progress >= 0.72 && !passedThrough) {
          passedThrough = true
          setPassThrough(true)
        }

        if (progress >= 1 && !crestTriggered) {
          crestTriggered = true
          const topY = cy - 5 * scale
          shockwaves.push({
            x: cx,
            y: topY,
            radius: 8,
            maxRadius: 270,
            growth: 5.5,
            opacity: 0.9,
            decay: 0.014,
            color: GOLD,
          })
          shockwaves.push({
            x: cx,
            y: topY,
            radius: 4,
            maxRadius: 195,
            growth: 4.2,
            opacity: 0.82,
            decay: 0.016,
            color: ROSE_PINK,
          })

          // Allow balloons & falling poppers to keep gliding cleanly, then fade smoothly away
          const fadeTimer = window.setTimeout(() => {
            setOpened(true)
            const finishTimer = window.setTimeout(() => {
              if (onFinishRef.current) onFinishRef.current()
            }, 550)
            timersRef.current.push(finishTimer)
          }, 1850)
          timersRef.current.push(fadeTimer)
        }
      }

      ctx.clearRect(0, 0, width, height)

      const p = 0.5 - 0.5 * Math.cos(progress * Math.PI)
      const tRight = Math.PI - p * Math.PI
      const tLeft = Math.PI + p * Math.PI

      const ptR = heartPoint(tRight)
      const ptL = heartPoint(tLeft)
      const xr = cx + ptR.x * scale
      const yr = cy + ptR.y * scale
      const xl = cx + ptL.x * scale
      const yl = cy + ptL.y * scale
      const yPeak = (cy + 17 * scale) - p * (22 * scale)

      const drapeAlpha = Math.max(0, 1 - Math.pow(p, 1.2))
      const valanceAlpha = Math.max(0, 1 - Math.pow(p, 1.3))

      // ── 1. PEARL-WHITE & STRAWBERRY-ROSE CANDY SILK DRAPES ──
      if (drapeAlpha > 0.01) {
        ctx.save()
        ctx.globalAlpha = drapeAlpha

        ctx.beginPath()
        ctx.rect(0, 0, width, height)

        if (p > 0.002) {
          ctx.moveTo(xr, yr)
          const steps = 60
          for (let i = 1; i <= steps; i++) {
            const t = tRight + (Math.PI - tRight) * (i / steps)
            const pt = heartPoint(t)
            ctx.lineTo(cx + pt.x * scale, cy + pt.y * scale)
          }
          for (let i = 1; i <= steps; i++) {
            const t = Math.PI + (tLeft - Math.PI) * (i / steps)
            const pt = heartPoint(t)
            ctx.lineTo(cx + pt.x * scale, cy + pt.y * scale)
          }
          if (p < 0.99) {
            ctx.quadraticCurveTo(cx - (cx - xl) * 0.35, yPeak, cx, yPeak)
            ctx.quadraticCurveTo(cx + (xr - cx) * 0.35, yPeak, xr, yr)
          } else {
            ctx.lineTo(cx, cy - 5 * scale)
            ctx.lineTo(xr, yr)
          }
        }
        ctx.closePath()
        ctx.clip('evenodd')

        const PLEATS = 36
        const pleatW = width / PLEATS
        for (let i = 0; i < PLEATS; i++) {
          const x0 = i * pleatW
          const wSeg = pleatW + 0.7
          const isWhiteStripe = Math.floor(i / 2) % 2 === 0
          const lighting = 0.5 + 0.5 * Math.cos(i * 1.15)

          if (isWhiteStripe) {
            // Silky Snowy Pearl-White pleat with soft rose-lavender fold shadows
            const r = Math.round(224 + 31 * lighting)
            const g = Math.round(202 + 48 * lighting)
            const b = Math.round(216 + 37 * lighting)
            ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
            ctx.fillRect(x0, 0, wSeg, height)

            if (lighting > 0.65) {
              ctx.fillStyle = 'rgba(255, 255, 255, 0.35)'
              ctx.fillRect(x0 + pleatW * 0.3, 0, pleatW * 0.34, height)
            }
          } else {
            // Vibrant Strawberry-Rose & Berry-Coral silk pleat
            const r = Math.round(175 + 72 * lighting)
            const g = Math.round(44 + 78 * lighting)
            const b = Math.round(88 + 68 * lighting)
            ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
            ctx.fillRect(x0, 0, wSeg, height)

            if (lighting > 0.65) {
              ctx.fillStyle = 'rgba(255, 224, 236, 0.22)'
              ctx.fillRect(x0 + pleatW * 0.32, 0, pleatW * 0.32, height)
            }
          }

          // Subtle Champagne Gold woven pinstripe between white and strawberry-rose bands
          if (i > 0 && i % 2 === 0) {
            ctx.fillStyle = 'rgba(251, 191, 36, 0.28)'
            ctx.fillRect(x0 - 0.6, 0, 1.4, height)
          }
        }

        // Soft top-to-bottom depth vignette so silk looks plush & theatrical
        const sheenGrad = ctx.createLinearGradient(0, 0, 0, height)
        sheenGrad.addColorStop(0, 'rgba(65, 16, 44, 0.28)')
        sheenGrad.addColorStop(0.32, 'rgba(255, 255, 255, 0.05)')
        sheenGrad.addColorStop(0.72, 'rgba(255, 240, 246, 0.03)')
        sheenGrad.addColorStop(1, 'rgba(42, 10, 32, 0.34)')
        ctx.fillStyle = sheenGrad
        ctx.fillRect(0, 0, width, height)

        // Champagne Gold & Rose center seam before parting
        if (p < 0.95) {
          ctx.strokeStyle = 'rgba(136, 19, 55, 0.55)'
          ctx.lineWidth = 3.5
          ctx.beginPath()
          ctx.moveTo(cx, 0)
          ctx.lineTo(cx, yPeak)
          ctx.stroke()

          ctx.strokeStyle = 'rgba(253, 230, 138, 0.85)'
          ctx.lineWidth = 1.6
          ctx.beginPath()
          ctx.moveTo(cx, 0)
          ctx.lineTo(cx, yPeak)
          ctx.stroke()
        }

        ctx.restore()
      }

      // ── 2. PLUSH ROSE-GOLD ROD, ALTERNATING VALANCE, TASSELS & FAIRY BULBS ──
      if (valanceAlpha > 0.01) {
        ctx.save()
        ctx.globalAlpha = valanceAlpha

        const rodGrad = ctx.createLinearGradient(0, 0, 0, 18)
        rodGrad.addColorStop(0, '#fffbeb')
        rodGrad.addColorStop(0.45, '#fbbf24')
        rodGrad.addColorStop(1, '#b45309')
        ctx.fillStyle = rodGrad
        ctx.fillRect(0, 0, width, 18)

        const ringW = width / 36
        ctx.fillStyle = '#fef08a'
        for (let rx = ringW / 2; rx < width; rx += ringW) {
          ctx.beginPath()
          ctx.arc(rx, 9, 4.4, 0, Math.PI * 2)
          ctx.fill()
        }

        const SCALLOPS = Math.max(8, Math.round(width / 78))
        const scW = width / SCALLOPS
        const valanceH = 42
        for (let s = 0; s < SCALLOPS; s++) {
          const sx = s * scW
          const isWhiteScallop = s % 2 === 0
          const scGrad = ctx.createLinearGradient(sx, 18, sx, 18 + valanceH)
          if (isWhiteScallop) {
            scGrad.addColorStop(0, '#fff8fb')
            scGrad.addColorStop(1, '#fbcfe8')
          } else {
            scGrad.addColorStop(0, '#fb7185')
            scGrad.addColorStop(1, '#be123c')
          }

          ctx.fillStyle = scGrad
          ctx.beginPath()
          ctx.moveTo(sx, 18)
          ctx.quadraticCurveTo(sx + scW / 2, 18 + valanceH * 1.15, sx + scW, 18)
          ctx.closePath()
          ctx.fill()

          ctx.strokeStyle = '#fbbf24'
          ctx.lineWidth = 2.2
          ctx.beginPath()
          ctx.moveTo(sx, 18)
          ctx.quadraticCurveTo(sx + scW / 2, 18 + valanceH * 1.15, sx + scW, 18)
          ctx.stroke()

          // Warm twinkling fairy bulb along bottom curve of each scallop
          const twinkle = 0.55 + 0.45 * Math.sin(now * 0.004 + s * 1.3)
          const bx = sx + scW / 2
          const by = 18 + valanceH * 0.57
          const bulbGlow = ctx.createRadialGradient(bx, by, 0, bx, by, 13)
          bulbGlow.addColorStop(0, `rgba(255, 251, 235, ${0.85 * twinkle})`)
          bulbGlow.addColorStop(0.5, `rgba(251, 191, 36, ${0.42 * twinkle})`)
          bulbGlow.addColorStop(1, 'transparent')
          ctx.fillStyle = bulbGlow
          ctx.beginPath()
          ctx.arc(bx, by, 13, 0, Math.PI * 2)
          ctx.fill()

          ctx.fillStyle = `rgba(255, 253, 240, ${0.75 + 0.25 * twinkle})`
          ctx.beginPath()
          ctx.arc(bx, by, 3.2, 0, Math.PI * 2)
          ctx.fill()

          // Golden tassel at scallop junction
          if (s > 0) {
            ctx.strokeStyle = '#fde68a'
            ctx.lineWidth = 1.6
            ctx.beginPath()
            ctx.moveTo(sx, 18)
            ctx.lineTo(sx, 36)
            ctx.stroke()

            ctx.fillStyle = '#fbbf24'
            ctx.beginPath()
            ctx.moveTo(sx - 4, 36)
            ctx.lineTo(sx + 4, 36)
            ctx.lineTo(sx + 5.5, 48)
            ctx.lineTo(sx - 5.5, 48)
            ctx.closePath()
            ctx.fill()
          }
        }
        ctx.restore()
      }

      // ── 3. UPPER PARTING HEM (ROSE, PEARL WHITE & GOLD) ──
      if (p > 0.005 && p < 0.99 && drapeAlpha > 0.05) {
        ctx.save()
        ctx.globalAlpha = drapeAlpha

        const traceUpperHem = () => {
          ctx.beginPath()
          ctx.moveTo(xl, yl)
          ctx.quadraticCurveTo(cx - (cx - xl) * 0.35, yPeak, cx, yPeak)
          ctx.quadraticCurveTo(cx + (xr - cx) * 0.35, yPeak, xr, yr)
        }

        ctx.strokeStyle = 'rgba(136, 19, 55, 0.45)'
        ctx.lineWidth = 6
        traceUpperHem()
        ctx.stroke()

        ctx.strokeStyle = '#fff1f2'
        ctx.lineWidth = 3.2
        traceUpperHem()
        ctx.stroke()

        ctx.strokeStyle = '#fbbf24'
        ctx.lineWidth = 1.7
        traceUpperHem()
        ctx.stroke()

        ctx.restore()

        spawnTipSparks(xr, yr, 2)
        spawnTipSparks(xl, yl, 2)
      }

      // ── 4. APEX SHOCKWAVES ──
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i]
        sw.radius += sw.growth
        sw.opacity -= sw.decay

        if (sw.opacity <= 0 || sw.radius >= sw.maxRadius) {
          shockwaves.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.strokeStyle = `rgba(${sw.color.r}, ${sw.color.g}, ${sw.color.b}, ${sw.opacity})`
        ctx.lineWidth = 2.4
        ctx.beginPath()
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      }

      // ── 5. TRAILING STARDUST SPARKS ──
      for (let i = trailingSparks.length - 1; i >= 0; i--) {
        const sp = trailingSparks[i]
        sp.x += sp.vx
        sp.y += sp.vy
        sp.life -= sp.decay

        if (sp.life <= 0) {
          trailingSparks.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.fillStyle = `rgba(${sp.color.r}, ${sp.color.g}, ${sp.color.b}, ${sp.life})`
        ctx.beginPath()
        ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // ── 6. PARTY POPPER CONES (FLASHING ON BURST) ──
      for (let i = popperCannons.length - 1; i >= 0; i--) {
        const pc = popperCannons[i]
        pc.life -= 0.016
        if (pc.life <= 0) {
          popperCannons.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.translate(pc.x, pc.y)
        ctx.rotate(pc.angle + Math.PI / 2)
        ctx.globalAlpha = Math.min(1, pc.life * 1.4)

        // Festive striped party popper cone
        ctx.fillStyle = '#f43f5e'
        ctx.beginPath()
        ctx.moveTo(0, 22)
        ctx.lineTo(-14, -14)
        ctx.lineTo(14, -14)
        ctx.closePath()
        ctx.fill()

        ctx.fillStyle = '#fef08a'
        ctx.beginPath()
        ctx.moveTo(-6, 7)
        ctx.lineTo(6, 7)
        ctx.lineTo(10, -4)
        ctx.lineTo(-10, -4)
        ctx.closePath()
        ctx.fill()

        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(-14, -14)
        ctx.lineTo(14, -14)
        ctx.stroke()
        ctx.restore()
      }

      // ── 7. FALLING PARTY POPPER CONFETTI & CURLING RIBBONS ──
      for (let i = popperConfetti.length - 1; i >= 0; i--) {
        const cf = popperConfetti[i]
        cf.flutterPhase += cf.flutterSpd
        cf.vx *= cf.drag
        cf.vy = cf.vy * cf.drag + cf.gravity
        cf.x += cf.vx + Math.sin(cf.flutterPhase) * 0.85
        cf.y += cf.vy
        cf.rot += cf.rotSpd

        if (cf.y > height + 40) {
          popperConfetti.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.translate(cf.x, cf.y)
        ctx.rotate(cf.rot)
        ctx.globalAlpha = cf.alpha * Math.max(0.25, Math.min(1, (height + 30 - cf.y) / 90))
        ctx.fillStyle = cf.color
        ctx.strokeStyle = cf.color

        if (cf.shape === 'ribbon') {
          ctx.lineWidth = 2.6
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(-cf.size, -cf.size * 0.3)
          ctx.quadraticCurveTo(0, cf.size * 0.5, cf.size, -cf.size * 0.3)
          ctx.stroke()
        } else if (cf.shape === 'star') {
          ctx.beginPath()
          const spikes = 4
          const outerR = cf.size * 0.65
          const innerR = cf.size * 0.25
          for (let s = 0; s < spikes * 2; s++) {
            const rad = s % 2 === 0 ? outerR : innerR
            const ang = (s * Math.PI) / spikes
            if (s === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad)
            else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad)
          }
          ctx.closePath()
          ctx.fill()
        } else if (cf.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(0, 0, cf.size * 0.36, 0, Math.PI * 2)
          ctx.fill()
        } else {
          const flutterScale = Math.cos(cf.flutterPhase)
          ctx.scale(1, Math.max(0.28, Math.abs(flutterScale)))
          ctx.fillRect(-cf.size * 0.5, -cf.size * 0.28, cf.size, cf.size * 0.56)
        }

        ctx.restore()
      }

      // ── 8. RISING GLOSSY BIRTHDAY BALLOONS ──
      for (let i = celebrationBalloons.length - 1; i >= 0; i--) {
        const b = celebrationBalloons[i]
        b.swayPhase += b.swaySpeed
        b.x += Math.sin(b.swayPhase) * b.swayAmp
        b.y += b.vy

        if (b.y < -140) {
          celebrationBalloons.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(b.tilt + Math.sin(b.swayPhase) * 0.06)
        ctx.globalAlpha = b.alpha

        // Delicate curly golden ribbon string
        ctx.strokeStyle = 'rgba(253, 230, 138, 0.85)'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(0, b.ry + 4)
        ctx.quadraticCurveTo(-7, b.ry + 22, 5, b.ry + 40)
        ctx.quadraticCurveTo(10, b.ry + 54, -2, b.ry + 70)
        ctx.stroke()

        // Glossy 3D radial gradient balloon body
        const bGrad = ctx.createRadialGradient(
          -b.rx * 0.32,
          -b.ry * 0.32,
          b.rx * 0.12,
          0,
          0,
          b.ry * 1.05
        )
        bGrad.addColorStop(0, '#ffffff')
        bGrad.addColorStop(0.22, b.theme.body)
        bGrad.addColorStop(0.7, b.theme.mid)
        bGrad.addColorStop(1, b.theme.dark)

        ctx.fillStyle = bGrad
        ctx.beginPath()
        ctx.ellipse(0, 0, b.rx, b.ry, 0, 0, Math.PI * 2)
        ctx.fill()

        ctx.strokeStyle = b.theme.rim
        ctx.lineWidth = 1.1
        ctx.stroke()

        // Specular shine highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)'
        ctx.beginPath()
        ctx.ellipse(-b.rx * 0.36, -b.ry * 0.35, b.rx * 0.18, b.ry * 0.28, -0.42, 0, Math.PI * 2)
        ctx.fill()

        // Balloon knot
        ctx.fillStyle = b.theme.mid
        ctx.beginPath()
        ctx.moveTo(-4, b.ry - 1)
        ctx.lineTo(4, b.ry - 1)
        ctx.lineTo(0, b.ry + 6)
        ctx.closePath()
        ctx.fill()

        ctx.restore()
      }

      // ── 9. DRIFTING SAKURA PETALS ──
      if (p > 0.35) {
        const petalAlpha = Math.min(1, (p - 0.35) * 2)
        driftingPetals.forEach((petal) => {
          petal.swayPhase += petal.swaySpeed
          petal.x += Math.sin(petal.swayPhase) * 0.7 + petal.vx
          petal.y += petal.vy
          petal.rot += petal.rotSpeed

          if (petal.y > height + 20) {
            petal.y = -20
            petal.x = Math.random() * width
          }

          ctx.save()
          ctx.translate(petal.x, petal.y)
          ctx.rotate(petal.rot)
          ctx.globalAlpha = petal.opacity * petalAlpha

          const s = petal.size
          const petalGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, s)
          petalGrad.addColorStop(0, '#fde2ec')
          petalGrad.addColorStop(0.65, '#f472b6')
          petalGrad.addColorStop(1, '#fda4af')

          ctx.fillStyle = petalGrad
          ctx.beginPath()
          ctx.ellipse(0, 0, s * 0.55, s, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        })
      }

      // ── 10. CUTE PEARL-WHITE & ROSE-GOLD RIBBON MEDALLION BUTTON (BEFORE OPENING) ──
      if (!isOpeningRef.current && progress === 0) {
        const pulse = 1 + 0.045 * Math.sin(now * 0.0032)
        const promptY = cy + 2.538 * scale
        const isNarrow = width < 480

        ctx.save()
        ctx.translate(cx, promptY)
        ctx.scale(pulse, pulse)

        const badgeW = isNarrow ? 236 : 268
        const badgeH = isNarrow ? 52 : 58
        const radius = badgeH / 2

        // Soft warm rose & gold aura
        const glow = ctx.createRadialGradient(0, 0, 12, 0, 0, 150)
        glow.addColorStop(0, 'rgba(255, 241, 242, 0.58)')
        glow.addColorStop(0.45, 'rgba(251, 191, 36, 0.34)')
        glow.addColorStop(1, 'transparent')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(0, 0, 150, 0, Math.PI * 2)
        ctx.fill()

        // Cute Strawberry-Rose Satin Swallowtail Ribbon Tails sticking out left & right
        const tailExt = badgeW / 2 + 28
        const tailH = 16
        const tailGrad = ctx.createLinearGradient(-tailExt, 0, tailExt, 0)
        tailGrad.addColorStop(0, '#be123c')
        tailGrad.addColorStop(0.5, '#fb7185')
        tailGrad.addColorStop(1, '#be123c')
        ctx.fillStyle = tailGrad

        // Left ribbon tail
        ctx.beginPath()
        ctx.moveTo(-badgeW / 2 + 12, -tailH)
        ctx.lineTo(-tailExt, -tailH + 2)
        ctx.lineTo(-tailExt + 12, 0)
        ctx.lineTo(-tailExt, tailH - 2)
        ctx.lineTo(-badgeW / 2 + 12, tailH)
        ctx.closePath()
        ctx.fill()
        ctx.strokeStyle = '#fde68a'
        ctx.lineWidth = 1.4
        ctx.stroke()

        // Right ribbon tail
        ctx.beginPath()
        ctx.moveTo(badgeW / 2 - 12, -tailH)
        ctx.lineTo(tailExt, -tailH + 2)
        ctx.lineTo(tailExt - 12, 0)
        ctx.lineTo(tailExt, tailH - 2)
        ctx.lineTo(badgeW / 2 - 12, tailH)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()

        // Pearl-White frosted medallion pill shadow
        ctx.save()
        ctx.shadowColor = 'rgba(136, 19, 55, 0.38)'
        ctx.shadowBlur = 22
        ctx.shadowOffsetY = 8

        const pearlGrad = ctx.createLinearGradient(0, -badgeH / 2, 0, badgeH / 2)
        pearlGrad.addColorStop(0, '#ffffff')
        pearlGrad.addColorStop(0.55, '#fff5f7')
        pearlGrad.addColorStop(1, '#ffe4ec')
        ctx.fillStyle = pearlGrad
        ctx.beginPath()
        ctx.roundRect(-badgeW / 2, -badgeH / 2, badgeW, badgeH, radius)
        ctx.fill()
        ctx.restore()

        // Double Champagne-Gold & Strawberry-Rose border rings
        ctx.strokeStyle = '#fbbf24'
        ctx.lineWidth = 2.6
        ctx.beginPath()
        ctx.roundRect(-badgeW / 2, -badgeH / 2, badgeW, badgeH, radius)
        ctx.stroke()

        ctx.strokeStyle = 'rgba(244, 63, 94, 0.35)'
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.roundRect(-badgeW / 2 + 5, -badgeH / 2 + 5, badgeW - 10, badgeH - 10, radius - 4)
        ctx.stroke()

        // Cute golden bow emblem perched on top edge of medallion
        ctx.save()
        ctx.translate(0, -badgeH / 2 - 2)
        ctx.fillStyle = '#f43f5e'
        ctx.strokeStyle = '#fde68a'
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.ellipse(-9, 0, 8, 5, -0.35, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
        ctx.beginPath()
        ctx.ellipse(9, 0, 8, 5, 0.35, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
        ctx.fillStyle = '#fbbf24'
        ctx.beginPath()
        ctx.arc(0, 0, 4.4, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()

        // Crisp readable berry-rose label text
        ctx.font = isNarrow ? '700 13.5px sans-serif' : '700 15px sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = '#9f1239'
        ctx.fillText('🎉 Tap to Unveil Surprise ✨', 0, 1)

        ctx.restore()
      }

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      canvas.removeEventListener('click', triggerPeel)
      canvas.removeEventListener('pointerdown', triggerPeel)
      window.removeEventListener('pointerdown', triggerPeel)
      window.removeEventListener('click', triggerPeel)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div
      role="button"
      tabIndex={opened || passThrough ? -1 : 0}
      onClick={() => triggerPeelRef.current?.()}
      onPointerDown={() => triggerPeelRef.current?.()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          triggerPeelRef.current?.()
        }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        // Warm berry-rose backdrop before tap so next stage stays hidden cleanly
        background: isOpeningState ? 'transparent' : '#3b162b',
        pointerEvents: opened || passThrough ? 'none' : 'auto',
        opacity: opened ? 0 : (fadeIn || isOpeningState) ? 1 : 0,
        transition: opened ? 'opacity 1s ease-out' : isOpeningState ? 'none' : 'opacity 0.85s ease-out',
        cursor: opened || passThrough ? 'default' : 'pointer',
        outline: 'none',
      }}
      aria-label="Pearl-White and Strawberry-Rose Celebration Curtain — Tap or press Enter to unveil"
    >
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  )
}
