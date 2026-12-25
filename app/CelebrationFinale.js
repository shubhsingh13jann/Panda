'use client'
import { useCallback, useEffect, useRef, useState } from 'react'

const BLESSING_TOASTS = [
  'Always Your Chhota Bhai 💖',
  'Sabse Best Badi Behen 👑',
  'Stay Tension-Free, Gg🐼 ✨',
  'Forever Bhai-Behen Bond 🐼💛',
  'Aapki Muskaan = Roshni 🌟',
  'Proud Of You, My Cutie Gg🐼🥰❤️',
  'Lots Of Pyaar & Blessings 🎂',
]

const SKY_LANTERNS = [
  { id: 'l1', left: '7%', size: 34, delay: '0s', duration: '17s', drift: '18px', hue: '#fbbf24' },
  { id: 'l2', left: '19%', size: 24, delay: '-6s', duration: '21s', drift: '-14px', hue: '#f9a8d4' },
  { id: 'l3', left: '34%', size: 20, delay: '-11s', duration: '24s', drift: '12px', hue: '#fde68a' },
  { id: 'l4', left: '68%', size: 22, delay: '-4s', duration: '22s', drift: '-16px', hue: '#fde68a' },
  { id: 'l5', left: '82%', size: 32, delay: '-9s', duration: '18s', drift: '15px', hue: '#fbbf24' },
  { id: 'l6', left: '92%', size: 25, delay: '-14s', duration: '20s', drift: '-12px', hue: '#f472b6' },
]

const CONSTELLATION_STARS = [
  { cx: 90, cy: 68, r: 2.3, delay: '0.2s' },
  { cx: 148, cy: 44, r: 1.8, delay: '1.1s' },
  { cx: 205, cy: 78, r: 2.6, delay: '0.6s' },
  { cx: 262, cy: 48, r: 2.0, delay: '1.9s' },
  { cx: 318, cy: 86, r: 1.7, delay: '0.8s' },
  { cx: 882, cy: 76, r: 2.1, delay: '0.4s' },
  { cx: 940, cy: 42, r: 2.7, delay: '1.4s' },
  { cx: 998, cy: 68, r: 1.9, delay: '0.9s' },
  { cx: 1054, cy: 38, r: 2.4, delay: '1.7s' },
  { cx: 1110, cy: 74, r: 2.0, delay: '0.3s' },
  { cx: 480, cy: 32, r: 1.5, delay: '1.2s' },
  { cx: 718, cy: 28, r: 1.6, delay: '0.7s' },
]

function SiblingCrestSVG() {
  return (
    <div className="finale-crest-wrap">
      <div className="finale-crest-halo" aria-hidden="true" />
      <svg
        className="finale-crest-svg"
        viewBox="0 0 220 220"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Royal Queen Panda Gg and Chhota Bhai Panda stargazing crest"
      >
        <defs>
          <radialGradient id="crest-sky-grad" cx="50%" cy="34%" r="72%">
            <stop offset="0%" stopColor="#311b4e" />
            <stop offset="55%" stopColor="#1c1130" />
            <stop offset="100%" stopColor="#0f091a" />
          </radialGradient>
          <linearGradient id="crest-gold-ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#fbbf24" />
            <stop offset="80%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
          <linearGradient id="crest-hill-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2c1946" />
            <stop offset="100%" stopColor="#130a22" />
          </linearGradient>
          <linearGradient id="crest-crown-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <clipPath id="crest-inner-clip">
            <circle cx="110" cy="110" r="88" />
          </clipPath>
        </defs>

        {/* Outer dashed gold zodiac ring */}
        <circle
          cx="110"
          cy="110"
          r="102"
          fill="none"
          stroke="url(#crest-gold-ring)"
          strokeWidth="1.4"
          strokeDasharray="3 6"
          opacity="0.7"
        />

        {/* Orbiting tiny celestial sparkles */}
        <g className="crest-orbit-stars" aria-hidden="true">
          <circle cx="110" cy="8" r="2.6" fill="#fde68a" />
          <circle cx="182" cy="38" r="2.1" fill="#f9a8d4" />
          <circle cx="212" cy="110" r="2.5" fill="#fbbf24" />
          <circle cx="182" cy="182" r="2.0" fill="#e9d5ff" />
          <circle cx="38" cy="182" r="2.2" fill="#f9a8d4" />
          <circle cx="8" cy="110" r="2.5" fill="#fde68a" />
          <circle cx="38" cy="38" r="2.0" fill="#fbbf24" />
        </g>

        {/* Main medallion border */}
        <circle cx="110" cy="110" r="92" fill="url(#crest-sky-grad)" stroke="url(#crest-gold-ring)" strokeWidth="2.8" />

        {/* Clipped starry twilight scene inside medallion */}
        <g clipPath="url(#crest-inner-clip)">
          {/* Soft ambient glow */}
          <ellipse cx="110" cy="126" rx="76" ry="42" fill="#f472b6" opacity="0.1" />
          <circle cx="56" cy="54" r="24" fill="#fde68a" opacity="0.09" />

          {/* Crescent Moon */}
          <path
            d="M 54 39 C 46 42, 43 52, 48 60 C 53 67, 63 69, 70 64 C 61 65, 55 59, 54 51 C 53 46, 54 42, 54 39 Z"
            fill="#fef08a"
            opacity="0.92"
          />

          {/* Tiny Shooting Star */}
          <path
            d="M 142 46 Q 158 51 174 62"
            fill="none"
            stroke="#fde68a"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.7"
          />
          <polygon
            points="174,56 175.8,60.5 180.5,62 175.8,63.5 174,68 172.2,63.5 167.5,62 172.2,60.5"
            fill="#fffbeb"
          />

          {/* Twinkling sky stars */}
          <circle cx="88" cy="42" r="1.4" fill="#fffbeb" opacity="0.85" />
          <circle cx="116" cy="34" r="1.7" fill="#fde68a" opacity="0.9" />
          <circle cx="132" cy="54" r="1.2" fill="#f9a8d4" opacity="0.8" />
          <circle cx="164" cy="84" r="1.5" fill="#fffbeb" opacity="0.75" />
          <circle cx="44" cy="88" r="1.4" fill="#e9d5ff" opacity="0.75" />

          {/* Midnight Meadow Hill */}
          <path d="M 16 164 Q 110 132 204 164 L 204 205 L 16 205 Z" fill="url(#crest-hill-grad)" />
          <path d="M 22 162 Q 110 133 198 162" fill="none" stroke="rgba(251,191,36,0.32)" strokeWidth="1.2" />

          {/* ── BIG SIS QUEEN PANDA (Left, Crowned) ── */}
          <g transform="translate(81, 118)">
            {/* Back arms / hugging posture */}
            <ellipse cx="18" cy="24" rx="8" ry="12" transform="rotate(-18 18 24)" fill="#1f1b24" />
            {/* Body */}
            <ellipse cx="0" cy="23" rx="20" ry="19" fill="#fffaf5" />
            <path d="M -18 17 Q 0 25 18 17 Q 19 25 14 29 Q 0 33 -14 29 Q -19 25 -18 17 Z" fill="#1f1b24" opacity="0.92" />
            {/* Little paws */}
            <ellipse cx="-12" cy="38" rx="7" ry="5" fill="#1f1b24" />
            <ellipse cx="12" cy="38" rx="7" ry="5" fill="#1f1b24" />
            {/* Ears */}
            <circle cx="-16" cy="-16" r="8.5" fill="#1f1b24" />
            <circle cx="16" cy="-16" r="8.5" fill="#1f1b24" />
            <circle cx="-16" cy="-16" r="4" fill="#43384a" opacity="0.55" />
            <circle cx="16" cy="-16" r="4" fill="#43384a" opacity="0.55" />
            {/* Cute pink hair bow on left ear */}
            <ellipse cx="-21" cy="-21" rx="4.5" ry="3" transform="rotate(-24 -21 -21)" fill="#f472b6" />
            <ellipse cx="-14" cy="-23" rx="4.5" ry="3" transform="rotate(18 -14 -23)" fill="#f472b6" />
            <circle cx="-17.5" cy="-21.5" r="2.2" fill="#fde68a" />
            {/* Head */}
            <ellipse cx="0" cy="-2" rx="22" ry="19.5" fill="#fffaf5" />
            {/* Golden Queen Crown */}
            <g transform="translate(0, -24) rotate(-5)">
              <path
                d="M -11 6 L -13 -5 L -5 0 L 0 -8 L 5 0 L 13 -5 L 11 6 Z"
                fill="url(#crest-crown-grad)"
                stroke="#fef9c3"
                strokeWidth="0.9"
              />
              <circle cx="0" cy="-1" r="1.8" fill="#f43f5e" />
              <circle cx="-6" cy="2" r="1.3" fill="#fde68a" />
              <circle cx="6" cy="2" r="1.3" fill="#fde68a" />
            </g>
            {/* Eye patches */}
            <ellipse cx="-8.5" cy="-2" rx="6" ry="7.2" transform="rotate(-14 -8.5 -2)" fill="#1f1b24" />
            <ellipse cx="8.5" cy="-2" rx="6" ry="7.2" transform="rotate(14 8.5 -2)" fill="#1f1b24" />
            {/* Happy curved eyes */}
            <path d="M -11.5 -2 Q -8.5 -6 -5.5 -2" fill="none" stroke="#fffbeb" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M 5.5 -2 Q 8.5 -6 11.5 -2" fill="none" stroke="#fffbeb" strokeWidth="1.9" strokeLinecap="round" />
            {/* Sakura blush */}
            <ellipse cx="-14" cy="5" rx="4.2" ry="2.4" fill="#fb7185" opacity="0.58" />
            <ellipse cx="14" cy="5" rx="4.2" ry="2.4" fill="#fb7185" opacity="0.58" />
            {/* Nose & gentle smile */}
            <ellipse cx="0" cy="3.5" rx="3" ry="2" fill="#1f1b24" />
            <path d="M -3.2 6.8 Q 0 9.4 3.2 6.8" fill="none" stroke="#1f1b24" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* ── CHHOTA BHAI PANDA (Right, Leaning Affectionately) ── */}
          <g transform="translate(141, 126) rotate(-5)">
            {/* Body */}
            <ellipse cx="0" cy="20" rx="16.5" ry="16" fill="#fffaf5" />
            {/* Golden Chhota Bhai Scarf */}
            <path d="M -14 11 Q 0 18 14 11 Q 15 16 10 20 Q 0 23 -10 20 Q -15 16 -14 11 Z" fill="#fbbf24" />
            <ellipse cx="-5" cy="22" rx="3" ry="6" transform="rotate(12 -5 22)" fill="#f59e0b" />
            {/* Little feet */}
            <ellipse cx="-9.5" cy="33" rx="6" ry="4.4" fill="#1f1b24" />
            <ellipse cx="9.5" cy="33" rx="6" ry="4.4" fill="#1f1b24" />
            {/* Ears */}
            <circle cx="-13" cy="-14" r="7" fill="#1f1b24" />
            <circle cx="13" cy="-14" r="7" fill="#1f1b24" />
            {/* Head */}
            <ellipse cx="0" cy="-2" rx="18" ry="16" fill="#fffaf5" />
            {/* Eye patches */}
            <ellipse cx="-7" cy="-2" rx="5" ry="6" transform="rotate(-12 -7 -2)" fill="#1f1b24" />
            <ellipse cx="7" cy="-2" rx="5" ry="6" transform="rotate(12 7 -2)" fill="#1f1b24" />
            {/* Sparkling eyes looking fondly */}
            <circle cx="-7" cy="-2.2" r="2.2" fill="#fffbeb" />
            <circle cx="7" cy="-2.2" r="2.2" fill="#fffbeb" />
            <circle cx="-6.3" cy="-3" r="0.8" fill="#1f1b24" />
            <circle cx="7.7" cy="-3" r="0.8" fill="#1f1b24" />
            {/* Blush */}
            <ellipse cx="-11.5" cy="3.8" rx="3.5" ry="2" fill="#fda4af" opacity="0.6" />
            <ellipse cx="11.5" cy="3.8" rx="3.5" ry="2" fill="#fda4af" opacity="0.6" />
            {/* Nose & smile */}
            <ellipse cx="0" cy="2.6" rx="2.5" ry="1.6" fill="#1f1b24" />
            <path d="M -2.8 5.2 Q 0 7.6 2.8 5.2" fill="none" stroke="#1f1b24" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* Glowing little heart floating between Big Sis & Chhota Bhai */}
          <path
            d="M 114 97 C 110 92, 104 93, 104 98 C 104 103, 114 109, 114 109 C 114 109, 124 103, 124 98 C 124 93, 118 92, 114 97 Z"
            fill="#f472b6"
            stroke="#fef08a"
            strokeWidth="1"
          />
        </g>
      </svg>

      <div className="finale-crest-ribbon">
        <span>👑</span>
        <span>MY CUTIE GG 🐼🥰❤️</span>
      </div>
    </div>
  )
}

const FIREWORK_SOUNDS = {
  volley: '/sounds/firework-volley.mp3',
  whoosh: '/sounds/firework-whoosh.mp3',
  burst: '/sounds/firework-burst.mp3',
}

export default function CelebrationFinale({ onReplay }) {
  const sectionRef = useRef(null)
  const fireworksCanvasRef = useRef(null)
  const rocketsRef = useRef([])
  const sparksRef = useRef([])
  const rafRef = useRef(null)
  const timersRef = useRef([])
  const audioCtxRef = useRef(null)
  const rawSoundBytesRef = useRef({})
  const decodedSoundsRef = useRef({})
  const decodingRef = useRef({})
  const hasAutoWelcomedRef = useRef(false)

  const [loveTaps, setLoveTaps] = useState(0)
  const [heartPopped, setHeartPopped] = useState(false)
  const [heartBursts, setHeartBursts] = useState([])
  const [fireworkShows, setFireworkShows] = useState(0)

  const activeToast =
    loveTaps === 0
      ? 'Tap the heart for blessings 💖'
      : BLESSING_TOASTS[(loveTaps - 1) % BLESSING_TOASTS.length]

  const ensureAudioCtx = useCallback(() => {
    if (typeof window === 'undefined') return null
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx()
      }
      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {})
      }
      return ctx
    } catch {
      return null
    }
  }, [])

  const decodeClipIfNeeded = useCallback(async (key, ctx) => {
    if (!ctx || decodedSoundsRef.current[key] || decodingRef.current[key]) return
    decodingRef.current[key] = true
    try {
      let raw = rawSoundBytesRef.current[key]
      if (!raw) {
        const res = await fetch(FIREWORK_SOUNDS[key])
        if (!res.ok) return
        raw = await res.arrayBuffer()
        rawSoundBytesRef.current[key] = raw
      }
      // Clone slice because decodeAudioData detaches the transferred ArrayBuffer
      const decoded = await ctx.decodeAudioData(raw.slice(0))
      decodedSoundsRef.current[key] = decoded
    } catch {
      // Fallback to HTMLAudioElement handles un-decoded clips
    } finally {
      decodingRef.current[key] = false
    }
  }, [])

  const playFireworkClip = useCallback(
    (key, volume = 0.85) => {
      if (typeof window === 'undefined') return
      const ctx = ensureAudioCtx()
      const decoded = decodedSoundsRef.current[key]

      if (ctx && decoded) {
        try {
          const src = ctx.createBufferSource()
          src.buffer = decoded
          const gain = ctx.createGain()
          gain.gain.setValueAtTime(Math.max(0.05, Math.min(1, volume)), ctx.currentTime)
          src.connect(gain)
          gain.connect(ctx.destination)
          src.start(0)
          return
        } catch {
          // Fall through to HTMLAudioElement fallback
        }
      }

      if (ctx) {
        decodeClipIfNeeded(key, ctx)
      }

      try {
        const audio = new Audio(FIREWORK_SOUNDS[key])
        audio.volume = Math.max(0.05, Math.min(1, volume))
        audio.play().catch(() => {})
      } catch {
        // Optional audio
      }
    },
    [decodeClipIfNeeded, ensureAudioCtx]
  )

  const playSparkleChime = useCallback(() => {
    const ctx = ensureAudioCtx()
    if (!ctx) return
    try {
      const now = ctx.currentTime
      const notes = [523.25, 659.25, 783.99]
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, now + idx * 0.055)
        gain.gain.setValueAtTime(0.0001, now + idx * 0.055)
        gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.055 + 0.025)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.34)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now + idx * 0.055)
        osc.stop(now + idx * 0.055 + 0.36)
      })
    } catch {
      // Optional audio
    }
  }, [ensureAudioCtx])

  const explodeBurst = useCallback(
    (x, y, palette, withSound = false, soundIntensity = 0.8) => {
      const count = 42
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.22
        const speed = 1.6 + Math.random() * 4.1
        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.5 + Math.random() * 2.1,
          alpha: 1,
          decay: 0.013 + Math.random() * 0.012,
          color: palette[i % palette.length],
          trail: [],
        })
      }
      if (withSound) {
        playFireworkClip('burst', soundIntensity)
      }
    },
    [playFireworkClip]
  )

  const ensureFireworksLoop = useCallback(() => {
    if (rafRef.current) return
    const canvas = fireworksCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const tick = () => {
      const width = canvas.width
      const height = canvas.height
      ctx.clearRect(0, 0, width, height)

      // Update & draw rising firework rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i]
        r.trail.push({ x: r.x, y: r.y })
        if (r.trail.length > 7) r.trail.shift()

        r.x += r.vx
        r.y += r.vy
        r.vy += 0.065

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t]
          ctx.beginPath()
          ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2)
          ctx.fillStyle = r.color
          ctx.globalAlpha = ((t + 1) / r.trail.length) * 0.65
          ctx.fill()
        }

        ctx.globalAlpha = 1
        ctx.beginPath()
        ctx.arc(r.x, r.y, 2.7, 0, Math.PI * 2)
        ctx.fillStyle = '#fffbeb'
        ctx.fill()

        if (r.y <= r.targetY || r.vy >= -0.8) {
          explodeBurst(r.x, r.y, r.palette, r.sound, r.soundIntensity ?? 1)
          rocketsRef.current.splice(i, 1)
        }
      }

      // Update & draw glowing burst sparks
      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const s = sparksRef.current[i]
        s.trail.push({ x: s.x, y: s.y })
        if (s.trail.length > 5) s.trail.shift()

        s.x += s.vx
        s.y += s.vy
        s.vx *= 0.975
        s.vy = s.vy * 0.975 + 0.042
        s.alpha -= s.decay

        if (s.alpha <= 0.02) {
          sparksRef.current.splice(i, 1)
          continue
        }

        for (let t = 0; t < s.trail.length; t++) {
          const pt = s.trail[t]
          ctx.beginPath()
          ctx.arc(pt.x, pt.y, s.radius * 0.65, 0, Math.PI * 2)
          ctx.fillStyle = s.color
          ctx.globalAlpha = s.alpha * ((t + 1) / s.trail.length) * 0.42
          ctx.fill()
        }

        ctx.globalAlpha = s.alpha
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2)
        ctx.fillStyle = s.color
        ctx.fill()
      }

      ctx.globalAlpha = 1

      if (rocketsRef.current.length > 0 || sparksRef.current.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick)
      } else {
        rafRef.current = null
      }
    }

    rafRef.current = window.requestAnimationFrame(tick)
  }, [explodeBurst])

  const launchFireworkVolley = useCallback(
    (volleyCount = 4, withSound = true, soundIntensity = 1) => {
      const canvas = fireworksCanvasRef.current
      if (!canvas) return
      const width = canvas.width || 800
      const height = canvas.height || 600

      const palettes = [
        ['#fbbf24', '#fef08a', '#f9a8d4', '#fffbeb'],
        ['#f472b6', '#fda4af', '#fde68a', '#e9d5ff'],
        ['#38bdf8', '#fde68a', '#f472b6', '#ffffff'],
        ['#c084fc', '#fbbf24', '#f9a8d4', '#ffffff'],
      ]

      const scheduleRocket = (idx) => {
        const timer = window.setTimeout(() => {
          const palette = palettes[idx % palettes.length]
          const startX = width * (0.18 + Math.random() * 0.64)
          const targetY = height * (0.11 + Math.random() * 0.25)
          rocketsRef.current.push({
            x: startX,
            y: height * 0.62,
            vx: (Math.random() - 0.5) * 1.4,
            vy: -(6.8 + Math.random() * 2.4),
            targetY,
            color: palette[0],
            palette,
            trail: [],
            sound: withSound && idx % 2 === 1,
            soundIntensity,
          })
          if (withSound && idx === 0) {
            playFireworkClip('whoosh', soundIntensity * 0.8)
          }
          ensureFireworksLoop()
        }, idx * 240)
        timersRef.current.push(timer)
      }

      for (let i = 0; i < volleyCount; i++) {
        scheduleRocket(i)
      }
    },
    [ensureFireworksLoop, playFireworkClip]
  )

  useEffect(() => {
    // Preload real fireworks MP3 bytes into memory for zero-lag playback
    Object.entries(FIREWORK_SOUNDS).forEach(([key, url]) => {
      fetch(url)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => {
          if (buf) rawSoundBytesRef.current[key] = buf
        })
        .catch(() => {})
    })

    const sectionEl = sectionRef.current
    const canvas = fireworksCanvasRef.current
    if (!sectionEl || !canvas) return

    const syncSize = () => {
      canvas.width = sectionEl.clientWidth || window.innerWidth
      canvas.height = sectionEl.clientHeight || 680
    }
    syncSize()
    window.addEventListener('resize', syncSize)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoWelcomedRef.current) {
            hasAutoWelcomedRef.current = true
            launchFireworkVolley(2, false)
          }
        })
      },
      { threshold: 0.25 }
    )
    observer.observe(sectionEl)

    return () => {
      window.removeEventListener('resize', syncSize)
      observer.disconnect()
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      timersRef.current.forEach((t) => clearTimeout(t))
      timersRef.current = []
    }
  }, [launchFireworkVolley])

  const handleHeartBlessingTap = () => {
    setLoveTaps((prev) => prev + 1)
    setHeartPopped(true)
    playSparkleChime()

    const burstId = Date.now()
    const icons = ['💖', '✨', '🌸', '💛', '🐼', '🌟']
    const items = Array.from({ length: 12 }, (_, idx) => {
      const angle = (idx / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.25
      const dist = 48 + Math.random() * 44
      return {
        id: `${burstId}-${idx}`,
        icon: icons[idx % icons.length],
        bx: `${Math.round(Math.cos(angle) * dist)}px`,
        by: `${Math.round(Math.sin(angle) * dist - 8)}px`,
        br: `${Math.round((Math.random() - 0.5) * 90)}deg`,
      }
    })
    setHeartBursts(items)

    const popTimer = window.setTimeout(() => setHeartPopped(false), 420)
    const burstTimer = window.setTimeout(() => {
      setHeartBursts((current) => current.filter((item) => !item.id.startsWith(`${burstId}-`)))
    }, 1050)
    timersRef.current.push(popTimer, burstTimer)
  }

  const handleLaunchFireworks = () => {
    setFireworkShows((prev) => prev + 1)
    playFireworkClip('volley', 0.88)
    launchFireworkVolley(5, true, 0.65)
  }

  const handleBackToTop = () => {
    document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* ══════ CELEBRATION FINALE ══════ */}
      <section className="celebration-section" id="celebrate" ref={sectionRef}>
        {/* Starlit Constellations Backdrop */}
        <svg
          className="finale-constellations"
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMin slice"
          aria-hidden="true"
        >
          <path
            d="M 90 68 L 148 44 L 205 78 L 262 48 L 318 86"
            fill="none"
            stroke="rgba(251, 191, 36, 0.22)"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          <path
            d="M 882 76 L 940 42 L 998 68 L 1054 38 L 1110 74"
            fill="none"
            stroke="rgba(244, 114, 182, 0.22)"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          {CONSTELLATION_STARS.map((star, idx) => (
            <circle
              key={idx}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill={idx % 2 === 0 ? '#fde68a' : '#f9a8d4'}
              className="finale-twinkle-star"
              style={{ '--tw-delay': star.delay }}
            />
          ))}
        </svg>

        {/* Rising Paper Sky Lanterns */}
        <div className="finale-lanterns-layer" aria-hidden="true">
          {SKY_LANTERNS.map((lantern) => (
            <div
              key={lantern.id}
              className="finale-sky-lantern"
              style={{
                left: lantern.left,
                '--l-delay': lantern.delay,
                '--l-dur': lantern.duration,
                '--l-drift': lantern.drift,
              }}
            >
              <svg width={lantern.size} height={Math.round(lantern.size * 1.32)} viewBox="0 0 40 52">
                <defs>
                  <radialGradient id={`fl-${lantern.id}`} cx="50%" cy="62%" r="55%">
                    <stop offset="0%" stopColor="#fffbeb" />
                    <stop offset="45%" stopColor={lantern.hue} />
                    <stop offset="100%" stopColor="#7c2d12" stopOpacity="0.85" />
                  </radialGradient>
                </defs>
                <path
                  d="M 10 6 Q 20 2 30 6 L 34 32 Q 20 38 6 32 Z"
                  fill={`url(#fl-${lantern.id})`}
                  opacity="0.92"
                />
                <ellipse cx="20" cy="34" rx="10" ry="2.4" fill="none" stroke="#fde68a" strokeWidth="1" opacity="0.7" />
                <circle cx="20" cy="29" r="3" fill="#fffbeb" opacity="0.95" />
              </svg>
            </div>
          ))}
        </div>

        {/* Interactive Fireworks Canvas */}
        <canvas ref={fireworksCanvasRef} className="finale-fireworks-canvas" aria-hidden="true" />

        {/* Foreground Finale Content (Split Stage on Desktop, Clean Vertical on Mobile) */}
        <div className="celebration-inner">
          <div className="finale-split-stage">
            {/* Left Side: Royal Crest, Title, Wish & Action Buttons */}
            <div className="finale-story-col">
              <div className="finale-hero-head">
                <SiblingCrestSVG />
                <div className="finale-titles-block">
                  <h2 className="celebration-title">
                    <span className="celebration-title-glow">Here&apos;s To My Cutie </span>
                    <span className="celebration-title-nowrap">
                      <span className="celebration-title-glow">Gg</span>
                      <span className="celebration-title-emojis">🐼🥰❤️</span>
                      <span className="celebration-title-glow">!</span>
                    </span>
                  </h2>
                  <p className="celebration-sub">Ever Wonderful, Radiant &amp; Inspiring&nbsp;🌟</p>
                </div>
              </div>

              <p className="celebration-msg">
                &ldquo;Yeh aane wala saal aapke liye bohot saari khushiyan, sukoon, acchi health aur unche mukam leke aaye —
                Aap har achi cheez ki haqdaar hain is duniya mein, aur aapka bhai hamesha aapke liye dua karta hai.&rdquo; 💖✨
              </p>

              <div className="finale-actions">
                <button
                  type="button"
                  className="finale-btn finale-btn-primary"
                  onClick={handleLaunchFireworks}
                >
                  🎆 Launch Fireworks{fireworkShows > 0 ? ` (${fireworkShows})` : ''}
                </button>
                <button type="button" className="finale-btn finale-btn-ghost" onClick={onReplay}>
                  🎁 Replay Surprise
                </button>
                <button type="button" className="finale-btn finale-btn-ghost" onClick={handleBackToTop}>
                  ↑ Top
                </button>
              </div>
            </div>

            {/* Right Side: Non-Overlapping Interactive Blessing Heart Card */}
            <div className="finale-heart-col">
              <div className="finale-heart-stage">
                <div className="finale-heart-stage-head">
                  <span className="finale-stage-kicker">✨ Birthday Blessing Heart ✨</span>
                  {loveTaps > 0 && (
                    <span className="finale-tap-badge">💖 ×{loveTaps}</span>
                  )}
                </div>

                <div className="finale-heart-orbit-box">
                  <span className="finale-pulse-ring ring-a" aria-hidden="true" />
                  <span className="finale-pulse-ring ring-b" aria-hidden="true" />

                  {heartBursts.map((b) => (
                    <span
                      key={b.id}
                      className="finale-heart-burst-icon"
                      aria-hidden="true"
                      style={{ '--bx': b.bx, '--by': b.by, '--br': b.br }}
                    >
                      {b.icon}
                    </span>
                  ))}

                  <button
                    type="button"
                    className={`finale-heart-btn ${heartPopped ? 'is-popped' : ''}`}
                    onClick={handleHeartBlessingTap}
                    aria-label="Tap to reveal Bhai's birthday blessing toast"
                  >
                    <svg viewBox="0 0 200 180" className="finale-heart-svg" aria-hidden="true">
                      <defs>
                        <linearGradient id="finale-heart-3d" x1="15%" y1="10%" x2="90%" y2="95%">
                          <stop offset="0%" stopColor="#fde68a" />
                          <stop offset="38%" stopColor="#fbbf24" />
                          <stop offset="72%" stopColor="#f472b6" />
                          <stop offset="100%" stopColor="#e11d48" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 100 160 C 32 126, 8 86, 8 60 C 8 29, 31 12, 60 12 C 77 12, 90 21, 100 38 C 110 21, 123 12, 140 12 C 169 12, 192 29, 192 60 C 192 86, 168 126, 100 160 Z"
                        fill="url(#finale-heart-3d)"
                      />
                      <path
                        d="M 38 55 C 39 36, 55 28, 70 30"
                        fill="none"
                        stroke="rgba(255,255,255,0.58)"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>

                <p key={loveTaps} className="finale-toast-pill">
                  {activeToast}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ SIGNED KEEPSAKE DEDICATION PLAQUE FOOTER ══════ */}
      <footer className="footer">
        <div className="footer-plaque">
          <div className="footer-plaque-corner tl" aria-hidden="true">✿</div>
          <div className="footer-plaque-corner tr" aria-hidden="true">✿</div>

          <span className="footer-flowers" aria-hidden="true">
            🌸 · 🐼 · 👑 · 💛 · 🎂
          </span>

          <div className="footer-dedication-grid">
            <div className="footer-dedication-col">
              <span className="footer-dedication-label">Dedicated To</span>
              <strong className="footer-dedication-val">My Cutie Gg🐼🥰❤️</strong>
            </div>
            <div className="footer-dedication-divider" aria-hidden="true" />
            <div className="footer-dedication-col">
              <span className="footer-dedication-label">With Endless Love From</span>
              <strong className="footer-dedication-val">Aapka Chhota Bhai 💕</strong>
            </div>
          </div>

          <p className="footer-main">
            &ldquo;Crafted with pure respect, fondest memories, and endless love — for my dearest Gg🐼&rdquo;
          </p>
          <p className="footer-sub">Happy Birthday, My Cutie Gg🐼🥰❤️ &nbsp;·&nbsp; Forever &amp; Always</p>
        </div>
      </footer>
    </>
  )
}
