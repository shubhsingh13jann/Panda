'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const MOOD_DEFAULT_LINES = {
  idle: 'Gg🥰🐼❤️! Meri tummy pe tap ya rub karo na 🐼✨',
  blush: 'Hehe! Pet pe touch mat karo Gg🥰🐼❤️, sharm aati hai! 🙈💕',
  cheek: 'Aww! Itne pyaar se gaal mat kheencho Gg🐼🥰❤️! 😘🌸',
  laugh: 'AHAHAHA Gg🐼🥰❤️!! Bahut gudgudi ho rahi hai!! 😂🐼',
  pat: 'Sabse best My Cutie Gg🐼🥰❤️ award! 👑💛',
  nose: 'Areyyy! Ye kya kar rahi ho Gg🐼🥰❤️? Gudgudi ho rahi hai! Hehehe! 🤭',
  munch: 'Yummy!! Sabse pyari Badi Behen ka special treat! 😋🧁',
}

const LAUGH_LINES = [
  'AHAHAHA Gg🐼🥰❤️!! Bahut gudgudi ho rahi hai!! 😂🐼',
  'Hihihihi ruk jaooo! Pet me gudgudi ho rahi hai!! 🤣💖',
  'AHAHAHA Gg🐼🥰❤️!! 😂✨',
]

/**
 * Interactive Hero Panda companion with eye tracking, belly-rub giggle reactions,
 * multi-bite pastry/cake munching, and optional Web Audio sound effects.
 */
export default function HeroPandaCompanion({ soundEnabled = true, treatSignal = null }) {
  const [mood, setMood] = useState('idle')
  const [speech, setSpeech] = useState(MOOD_DEFAULT_LINES.idle)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [squishKey, setSquishKey] = useState(0)
  const [reactions, setReactions] = useState([])
  const [treatType, setTreatType] = useState(null)
  const [eatBite, setEatBite] = useState(0)

  const stageRef = useRef(null)
  const bellyPadRef = useRef(null)
  const leftPupilRef = useRef(null)
  const rightPupilRef = useRef(null)
  const resetTimerRef = useRef(null)
  const eatTimersRef = useRef([])
  const audioCtxRef = useRef(null)
  const lastGiggleSfxRef = useRef(0)
  const lastRubParticleRef = useRef(0)

  const rubStateRef = useRef({
    active: false,
    mode: null,
    id: null,
    lastX: 0,
    lastY: 0,
    distance: 0,
    laughing: false,
  })

  const playSfx = useCallback(
    (kind) => {
      if (!soundEnabled || typeof window === 'undefined') return
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext
        if (!AudioCtx) return
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx()
        }
        const ctx = audioCtxRef.current
        if (ctx.state === 'suspended') {
          ctx.resume()
        }

        const now = ctx.currentTime
        const playTone = (freqStart, freqEnd, startOffset, duration, type = 'sine', peak = 0.08) => {
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          osc.type = type
          osc.frequency.setValueAtTime(freqStart, now + startOffset)
          if (freqEnd !== freqStart) {
            osc.frequency.exponentialRampToValueAtTime(freqEnd, now + startOffset + duration)
          }
          gain.gain.setValueAtTime(0.0001, now + startOffset)
          gain.gain.linearRampToValueAtTime(peak, now + startOffset + 0.018)
          gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration)
          osc.connect(gain)
          gain.connect(ctx.destination)
          osc.start(now + startOffset)
          osc.stop(now + startOffset + duration + 0.02)
        }

        if (kind === 'boop') {
          playTone(340, 580, 0, 0.13, 'sine', 0.09)
        } else if (kind === 'giggle') {
          const t = Date.now()
          if (t - lastGiggleSfxRef.current < 380) return
          lastGiggleSfxRef.current = t
          playTone(520, 680, 0, 0.09, 'triangle', 0.07)
          playTone(620, 780, 0.09, 0.09, 'triangle', 0.075)
          playTone(580, 860, 0.18, 0.11, 'triangle', 0.07)
        } else if (kind === 'pat') {
          playTone(523.25, 523.25, 0, 0.25, 'sine', 0.065)
          playTone(659.25, 659.25, 0.06, 0.28, 'sine', 0.06)
        } else if (kind === 'nose') {
          playTone(420, 880, 0, 0.08, 'sine', 0.08)
          playTone(760, 320, 0.08, 0.12, 'sine', 0.07)
        } else if (kind === 'munch') {
          playTone(280, 390, 0, 0.08, 'triangle', 0.08)
          playTone(320, 440, 0.11, 0.09, 'triangle', 0.08)
        }
      } catch {
        // Ignore audio errors on restricted devices
      }
    },
    [soundEnabled]
  )

  const spawnReactions = useCallback((icons) => {
    const base = Date.now() + Math.random()
    const items = icons.map((icon, idx) => ({
      id: `${base}-${idx}`,
      icon,
      x: 20 + Math.random() * 60,
      y: 25 + Math.random() * 48,
      dx: `${Math.round((Math.random() - 0.5) * 76)}px`,
      dy: `${-45 - Math.round(Math.random() * 65)}px`,
    }))
    setReactions((prev) => [...prev.slice(-14), ...items])
  }, [])

  const clearEatSequence = useCallback(() => {
    eatTimersRef.current.forEach((timerId) => clearTimeout(timerId))
    eatTimersRef.current = []
  }, [])

  const scheduleIdleReset = useCallback((delayMs = 2300) => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    resetTimerRef.current = setTimeout(() => {
      setMood('idle')
      setTreatType(null)
      setEatBite(0)
      setSpeech(MOOD_DEFAULT_LINES.idle)
    }, delayMs)
  }, [])

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
      clearEatSequence()
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [clearEatSequence])

  // Handle multi-bite eating animation when Pastry or Cake button is clicked
  useEffect(() => {
    if (!treatSignal?.key) return
    clearEatSequence()
    setHasInteracted(true)
    setTreatType(treatSignal.type)
    setEatBite(0)
    setMood('munch')
    setSquishKey((k) => k + 1)

    const isCake = treatSignal.type === 'cake'
    setSpeech(
      isCake
        ? 'Mmm birthday cake!! Khane ja rahi hu Gg didi! 🍰😋'
        : 'Mmm strawberry pastry!! Thank you Gg didi! 🧁💕'
    )
    spawnReactions(isCake ? ['🍰', '✨', '😋'] : ['🧁', '🍓', '✨'])
    playSfx('munch')

    const t1 = setTimeout(() => {
      setEatBite(1)
      playSfx('munch')
      spawnReactions(isCake ? ['🍰', '💖', '😋'] : ['🧁', '✨', '😋'])
    }, 680)

    const t2 = setTimeout(() => {
      setEatBite(2)
      playSfx('munch')
      spawnReactions(['😋', '💖', '✨'])
    }, 1400)

    const t3 = setTimeout(() => {
      setEatBite(3)
      setSpeech(
        isCake
          ? 'Yum yum! Itna tasty cake — pet bhar gaya! 😋💖'
          : 'Yum yum!! Cream pastry bahut tasty thi didi! 🧁🥰'
      )
      playSfx('pat')
      spawnReactions(['💖', '💕', '😋', '✨'])
    }, 2150)

    eatTimersRef.current = [t1, t2, t3]
    scheduleIdleReset(3500)
  }, [clearEatSequence, playSfx, scheduleIdleReset, spawnReactions, treatSignal])

  // Cursor & finger eye tracking without React re-renders
  useEffect(() => {
    const onPointerMove = (e) => {
      const box = stageRef.current?.getBoundingClientRect()
      if (!box || !box.width || !box.height) return
      const cx = box.left + box.width * 0.5
      const cy = box.top + box.height * 0.42
      const normX = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)))
      const normY = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)))
      const tx = (normX * 3.6).toFixed(2)
      const ty = (normY * 2.8).toFixed(2)
      if (leftPupilRef.current) {
        leftPupilRef.current.style.transform = `translate(${tx}px, ${ty}px)`
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.style.transform = `translate(${tx}px, ${ty}px)`
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  const triggerZone = useCallback(
    (zone) => {
      clearEatSequence()
      setHasInteracted(true)
      setTreatType(null)
      setEatBite(0)
      setSquishKey((k) => k + 1)

      if (zone === 'blush') {
        setMood('blush')
        setSpeech(MOOD_DEFAULT_LINES.blush)
        spawnReactions(['💕', '😳', '✨', '🌸'])
        playSfx('boop')
        scheduleIdleReset(2300)
      } else if (zone === 'cheek') {
        setMood('cheek')
        setSpeech(MOOD_DEFAULT_LINES.cheek)
        spawnReactions(['😘', '🌸', '💖'])
        playSfx('boop')
        scheduleIdleReset(2200)
      } else if (zone === 'pat') {
        setMood('pat')
        setSpeech(MOOD_DEFAULT_LINES.pat)
        spawnReactions(['👑', '💛', '⭐', '✨'])
        playSfx('pat')
        scheduleIdleReset(2400)
      } else if (zone === 'nose') {
        setMood('nose')
        setSpeech(MOOD_DEFAULT_LINES.nose)
        spawnReactions(['🤧', '✨', '💫'])
        playSfx('nose')
        scheduleIdleReset(2000)
      }
    },
    [playSfx, scheduleIdleReset, spawnReactions]
  )

  const startBellyGesture = useCallback((mode, id, x, y) => {
    rubStateRef.current = {
      active: true,
      mode,
      id,
      lastX: x,
      lastY: y,
      distance: 0,
      laughing: false,
    }
  }, [])

  const moveBellyGesture = useCallback(
    (mode, id, x, y) => {
      const state = rubStateRef.current
      if (!state.active || state.mode !== mode || state.id !== id) return
      const dx = x - state.lastX
      const dy = y - state.lastY
      const step = Math.hypot(dx, dy)
      state.lastX = x
      state.lastY = y
      state.distance += step

      if (state.distance > 16) {
        if (!state.laughing) {
          state.laughing = true
          clearEatSequence()
          setHasInteracted(true)
          setTreatType(null)
          setEatBite(0)
          setMood('laugh')
          setSpeech(LAUGH_LINES[Math.floor(Math.random() * LAUGH_LINES.length)])
        }
        playSfx('giggle')
        const now = Date.now()
        if (now - lastRubParticleRef.current > 240) {
          lastRubParticleRef.current = now
          spawnReactions(['😂', '🤣', '✨', '💕'])
        }
        scheduleIdleReset(1850)
      }
    },
    [clearEatSequence, playSfx, scheduleIdleReset, spawnReactions]
  )

  const endBellyGesture = useCallback(
    (mode, id) => {
      const state = rubStateRef.current
      if (!state.active || state.mode !== mode || state.id !== id) return
      const wasLaughing = state.laughing
      state.active = false
      state.mode = null
      state.id = null
      if (!wasLaughing) {
        triggerZone('blush')
      }
    },
    [triggerZone]
  )

  // Non-passive mobile touch listeners on HTML belly overlay so rubbing never triggers page scroll
  useEffect(() => {
    const pad = bellyPadRef.current
    if (!pad) return

    const onTouchStart = (e) => {
      const touch = e.changedTouches[0]
      if (!touch) return
      e.preventDefault()
      e.stopPropagation()
      startBellyGesture('touch', touch.identifier, touch.clientX, touch.clientY)
    }

    const onTouchMove = (e) => {
      const state = rubStateRef.current
      if (!state.active || state.mode !== 'touch') return
      const touch = Array.from(e.touches).find((t) => t.identifier === state.id) || e.changedTouches[0]
      if (!touch) return
      e.preventDefault()
      e.stopPropagation()
      moveBellyGesture('touch', touch.identifier, touch.clientX, touch.clientY)
    }

    const onTouchEnd = (e) => {
      const touch = e.changedTouches[0]
      if (!touch) return
      if (e.cancelable) e.preventDefault()
      endBellyGesture('touch', touch.identifier)
    }

    pad.addEventListener('touchstart', onTouchStart, { passive: false })
    pad.addEventListener('touchmove', onTouchMove, { passive: false })
    pad.addEventListener('touchend', onTouchEnd, { passive: false })
    pad.addEventListener('touchcancel', onTouchEnd, { passive: false })
    return () => {
      pad.removeEventListener('touchstart', onTouchStart)
      pad.removeEventListener('touchmove', onTouchMove)
      pad.removeEventListener('touchend', onTouchEnd)
      pad.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [endBellyGesture, moveBellyGesture, startBellyGesture])

  const handleBellyPointerDown = (e) => {
    if (e.pointerType === 'touch') return
    e.stopPropagation()
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Ignore if synthetic event
    }
    startBellyGesture('pointer', e.pointerId, e.clientX, e.clientY)
  }

  const handleBellyPointerMove = (e) => {
    if (e.pointerType === 'touch') return
    moveBellyGesture('pointer', e.pointerId, e.clientX, e.clientY)
  }

  const handleBellyPointerUp = (e) => {
    if (e.pointerType === 'touch') return
    endBellyGesture('pointer', e.pointerId)
  }

  const isBlushing = mood === 'blush' || mood === 'cheek' || mood === 'laugh' || mood === 'munch'
  const isLaughing = mood === 'laugh'
  const isPatting = mood === 'pat'
  const isNose = mood === 'nose'
  const isMunching = mood === 'munch'
  const treatBiteScale = eatBite === 0 ? 1 : eatBite === 1 ? 0.72 : 0.44

  return (
    <div ref={stageRef} className={`panda-companion-stage mood-${mood}`}>
      {/* Dynamic spotlight aura under Panda */}
      <div className="panda-spotlight-aura" aria-hidden="true" />

      {/* Live Speech Bubble */}
      <div className="panda-speech-bubble" role="status" aria-live="polite">
        <span>{speech}</span>
      </div>

      {/* Floating reaction emoji bursts */}
      <div className="panda-reactions-layer" aria-hidden="true">
        {reactions.map((item) => (
          <span
            key={item.id}
            className="panda-reaction-pop"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              '--rx': item.dx,
              '--ry': item.dy,
            }}
          >
            {item.icon}
          </span>
        ))}
      </div>

      {/* Interactive Plush Panda SVG */}
      <div className="panda-rig-wrap">
        <div
          key={`squish-${squishKey}`}
          className={`panda-squish-inner ${squishKey > 0 ? 'do-squish' : ''}`}
        >
          <svg
            viewBox="0 0 400 410"
            className="hero-panda-svg"
            role="img"
            aria-label="Interactive Talking Panda companion — tap or rub her belly for cute reactions"
          >
          <defs>
            <radialGradient id="heroPandaFurWhite" cx="48%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="56%" stopColor="#fdfbf7" />
              <stop offset="85%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </radialGradient>

            <radialGradient id="heroPandaBodyWhite" cx="50%" cy="35%" r="68%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </radialGradient>

            <radialGradient id="heroPandaFurBlack" cx="42%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#3f3f46" />
              <stop offset="48%" stopColor="#27272a" />
              <stop offset="84%" stopColor="#18181b" />
              <stop offset="100%" stopColor="#09090b" />
            </radialGradient>

            <radialGradient id="heroPandaEarInner" cx="50%" cy="55%" r="60%">
              <stop offset="0%" stopColor="#52525b" />
              <stop offset="60%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#09090b" />
            </radialGradient>

            <radialGradient id="heroPandaBlush" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fb7185" stopOpacity={isBlushing ? '0.88' : '0.46'} />
              <stop offset="56%" stopColor="#f472b6" stopOpacity={isBlushing ? '0.52' : '0.2'} />
              <stop offset="100%" stopColor="#f472b6" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="heroPandaBellyBlush" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f472b6" stopOpacity="0.48" />
              <stop offset="60%" stopColor="#fda4af" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#fda4af" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="heroPandaEyeIris" cx="45%" cy="40%" r="58%">
              <stop offset="0%" stopColor="#292524" />
              <stop offset="55%" stopColor="#18181b" />
              <stop offset="100%" stopColor="#050507" />
            </radialGradient>

            <radialGradient id="heroPandaMuzzle" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="72%" stopColor="#fefcf8" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </radialGradient>

            <radialGradient id="heroPandaPawPad" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#f5b7c2" />
              <stop offset="58%" stopColor="#a17982" />
              <stop offset="100%" stopColor="#52464d" />
            </radialGradient>

            <radialGradient id="heroCushionGrad" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="rgba(244, 114, 182, 0.36)" />
              <stop offset="55%" stopColor="rgba(192, 132, 252, 0.2)" />
              <stop offset="100%" stopColor="rgba(18, 13, 29, 0)" />
            </radialGradient>
          </defs>

          {/* Cozy Moonlight Cushion Glow */}
          <ellipse cx="200" cy="376" rx="146" ry="26" fill="url(#heroCushionGrad)" />
          <ellipse cx="200" cy="374" rx="108" ry="13" fill="rgba(0,0,0,0.38)" />

          {/* Main Breathing & Laughing Body Rig */}
          <g className={`panda-body-rig ${isLaughing ? 'is-laughing' : ''} ${isPatting ? 'is-patting' : ''}`}>
            {/* ── Hind Sitting Paws & Toe Beans ── */}
            <ellipse cx="112" cy="354" rx="52" ry="34" transform="rotate(-14 112 354)" fill="url(#heroPandaFurBlack)" />
            <ellipse cx="111" cy="358" rx="15" ry="12" transform="rotate(-14 111 358)" fill="url(#heroPandaPawPad)" opacity="0.9" />
            <circle cx="94" cy="342" r="5.2" fill="url(#heroPandaPawPad)" opacity="0.9" />
            <circle cx="107" cy="335" r="5.5" fill="url(#heroPandaPawPad)" opacity="0.9" />
            <circle cx="121" cy="336" r="5.2" fill="url(#heroPandaPawPad)" opacity="0.9" />
            <circle cx="132" cy="344" r="4.8" fill="url(#heroPandaPawPad)" opacity="0.9" />

            <ellipse cx="288" cy="354" rx="52" ry="34" transform="rotate(14 288 354)" fill="url(#heroPandaFurBlack)" />
            <ellipse cx="289" cy="358" rx="15" ry="12" transform="rotate(14 289 358)" fill="url(#heroPandaPawPad)" opacity="0.9" />
            <circle cx="306" cy="342" r="5.2" fill="url(#heroPandaPawPad)" opacity="0.9" />
            <circle cx="293" cy="335" r="5.5" fill="url(#heroPandaPawPad)" opacity="0.9" />
            <circle cx="279" cy="336" r="5.2" fill="url(#heroPandaPawPad)" opacity="0.9" />
            <circle cx="268" cy="344" r="4.8" fill="url(#heroPandaPawPad)" opacity="0.9" />

            {/* ── Chubby Torso & Shoulder Vest ── */}
            <path
              d="M 82 284 C 78 232, 128 202, 200 202 C 272 202, 322 232, 318 284 C 314 346, 268 374, 200 374 C 132 374, 86 346, 82 284 Z"
              fill="url(#heroPandaBodyWhite)"
            />
            <path
              d="M 88 260 C 97 212, 140 198, 200 198 C 260 198, 303 212, 312 260 C 278 278, 240 274, 200 272 C 160 274, 122 278, 88 260 Z"
              fill="url(#heroPandaFurBlack)"
            />
            <ellipse cx="200" cy="312" rx="70" ry="44" fill="#ffffff" opacity="0.62" />

            {/* Soft Rosy Belly Blush Glow when poked or tickled */}
            {(isBlushing || isLaughing) && (
              <ellipse cx="200" cy="314" rx="64" ry="38" fill="url(#heroPandaBellyBlush)" />
            )}

            {/* Cute Little Belly Button / Tummy Crease */}
            <path
              d="M 192 328 Q 200 334 208 328"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.7"
            />

            {/* ── Animated Waving & Flapping Front Arms ── */}
            <g className={`panda-arm-left ${isLaughing ? 'is-flapping' : ''}`}>
              <path
                d="M 114 218 C 72 224, 56 268, 76 302 C 90 322, 122 318, 132 296 C 141 272, 132 234, 114 218 Z"
                fill="url(#heroPandaFurBlack)"
              />
              <ellipse cx="92" cy="272" rx="12" ry="23" transform="rotate(-12 92 272)" fill="#ffffff" opacity="0.07" />
              <ellipse cx="102" cy="298" rx="11" ry="9" fill="url(#heroPandaPawPad)" opacity="0.88" />
            </g>

            {!(isMunching && eatBite < 3) && (
              <g className={`panda-arm-right ${isLaughing ? 'is-flapping' : ''}`}>
                <path
                  d="M 286 218 C 328 224, 344 268, 324 302 C 310 322, 278 318, 268 296 C 259 272, 268 234, 286 218 Z"
                  fill="url(#heroPandaFurBlack)"
                />
                <ellipse cx="308" cy="272" rx="12" ry="23" transform="rotate(12 308 272)" fill="#ffffff" opacity="0.07" />
                <ellipse cx="298" cy="298" rx="11" ry="9" fill="url(#heroPandaPawPad)" opacity="0.88" />
              </g>
            )}

            {/* Chin shadow */}
            <ellipse cx="200" cy="242" rx="66" ry="14" fill="#020617" opacity="0.34" />

            {/* ── Head Rig (Sways, Tilts on Pat, Jiggles on Laugh, Chews on Munch) ── */}
            <g className={`panda-head-rig ${isLaughing ? 'is-laughing' : ''} ${isPatting ? 'is-patting' : ''} ${isNose ? 'is-nose' : ''} ${isMunching ? 'is-munching' : ''}`}>
              {/* Fluffy Wiggling Ears */}
              <g className={`panda-ear-left ${isPatting || isNose ? 'is-perked' : ''}`}>
                <ellipse cx="104" cy="92" rx="38" ry="35" transform="rotate(-25 104 92)" fill="url(#heroPandaFurBlack)" />
                <ellipse cx="108" cy="97" rx="18" ry="15" transform="rotate(-25 108 97)" fill="url(#heroPandaEarInner)" />
              </g>
              <g className={`panda-ear-right ${isPatting || isNose ? 'is-perked' : ''}`}>
                <ellipse cx="296" cy="92" rx="38" ry="35" transform="rotate(25 296 92)" fill="url(#heroPandaFurBlack)" />
                <ellipse cx="292" cy="97" rx="18" ry="15" transform="rotate(25 292 97)" fill="url(#heroPandaEarInner)" />
              </g>

              {/* Plush Head Silhouette */}
              <path
                d="M 200 54 C 242 54, 285 70, 303 108 C 322 142, 328 186, 304 218 C 280 244, 243 254, 200 254 C 157 254, 120 244, 96 218 C 72 186, 78 142, 97 108 C 115 70, 158 54, 200 54 Z"
                fill="url(#heroPandaFurWhite)"
              />
              {/* Crown & Cheek Fluff Tufts */}
              <path d="M 186 56 Q 194 44 200 54 Q 207 43 213 55 Q 220 47 222 57" fill="url(#heroPandaFurWhite)" />
              <path d="M 84 168 Q 72 175 82 182 Q 73 189 85 196" fill="url(#heroPandaFurWhite)" />
              <path d="M 316 168 Q 328 175 318 182 Q 327 189 315 196" fill="url(#heroPandaFurWhite)" />

              {/* Forehead Highlight */}
              <ellipse cx="200" cy="100" rx="56" ry="26" fill="#ffffff" opacity="0.65" />

              {/* Eye Patches */}
              <path
                d="M 116 142 C 109 118, 136 100, 164 112 C 185 122, 187 160, 167 180 C 147 198, 121 182, 116 142 Z"
                fill="url(#heroPandaFurBlack)"
              />
              <path
                d="M 284 142 C 291 118, 264 100, 236 112 C 215 122, 213 160, 233 180 C 253 198, 279 182, 284 142 Z"
                fill="url(#heroPandaFurBlack)"
              />

              {/* ── Dynamic Eyes (Idle Blinking + Tracking, Laugh Crescents, Shy/Pat Arcs) ── */}
              {isLaughing ? (
                <g stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <path d="M 135 138 L 160 148 L 135 158" />
                  <path d="M 265 138 L 240 148 L 265 158" />
                </g>
              ) : mood === 'blush' || mood === 'pat' || mood === 'cheek' || mood === 'munch' ? (
                <g stroke="#ffffff" strokeWidth="3.8" strokeLinecap="round" fill="none">
                  <path d="M 135 150 Q 150 132 166 150" />
                  <path d="M 234 150 Q 250 132 265 150" />
                </g>
              ) : (
                <>
                  <g className="panda-eye-blink">
                    <circle cx="151" cy="145" r="15.5" fill="url(#heroPandaEyeIris)" />
                    <g ref={leftPupilRef} className="panda-pupil-track">
                      <circle cx="151" cy="145" r="8.2" fill="#020203" />
                      <path d="M 142 151 A 10 10 0 0 0 159 152" fill="none" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
                      <ellipse cx="146" cy="139" rx="5.2" ry="4.1" transform="rotate(-24 146 139)" fill="#ffffff" />
                      <circle cx="156" cy="151" r="2.2" fill="#ffffff" opacity="0.94" />
                    </g>
                  </g>
                  <g className="panda-eye-blink">
                    <circle cx="249" cy="145" r="15.5" fill="url(#heroPandaEyeIris)" />
                    <g ref={rightPupilRef} className="panda-pupil-track">
                      <circle cx="249" cy="145" r="8.2" fill="#020203" />
                      <path d="M 241 151 A 10 10 0 0 0 258 152" fill="none" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
                      <ellipse cx="244" cy="139" rx="5.2" ry="4.1" transform="rotate(-24 244 139)" fill="#ffffff" />
                      <circle cx="254" cy="151" r="2.2" fill="#ffffff" opacity="0.94" />
                    </g>
                  </g>
                </>
              )}

              {/* ── Rosy Cheeks (Intensify when blushing / laughing) ── */}
              <ellipse cx="116" cy="188" rx={isBlushing ? 30 : 24} ry={isBlushing ? 19 : 15} fill="url(#heroPandaBlush)" />
              <ellipse cx="284" cy="188" rx={isBlushing ? 30 : 24} ry={isBlushing ? 19 : 15} fill="url(#heroPandaBlush)" />

              {/* ── Plush Muzzle Pad ── */}
              <ellipse cx="200" cy="196" rx="42" ry="25" fill="#cbd5e1" opacity="0.35" />
              <ellipse cx="200" cy="191" rx="40" ry="24" fill="url(#heroPandaMuzzle)" />

              {/* ── Dynamic Mouths (Idle :3, Wide Talking-Tom Laugh, Shy Smile, Kissy, Surprise, Chewing & Finished Yum) ── */}
              {isLaughing ? (
                <g>
                  <path d="M 178 197 Q 200 232 222 197 Z" fill="#881337" stroke="#18181b" strokeWidth="2.2" />
                  <ellipse cx="200" cy="212" rx="11" ry="6.5" fill="#fb7185" />
                </g>
              ) : mood === 'cheek' ? (
                <path
                  d="M 193 200 Q 204 196 196 204 Q 204 209 193 209"
                  fill="none"
                  stroke="#be123c"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              ) : isNose ? (
                <ellipse cx="200" cy="204" rx="7" ry="8" fill="#be123c" stroke="#18181b" strokeWidth="2" />
              ) : isMunching ? (
                eatBite < 3 ? (
                  <g className="panda-chew-mouth">
                    <path d="M 178 198 Q 200 228 222 198 Z" fill="#881337" stroke="#18181b" strokeWidth="2.4" />
                    <ellipse cx="200" cy="211" rx="10" ry="6" fill="#fb7185" />
                  </g>
                ) : (
                  <g>
                    <path d="M 180 198 Q 200 218 220 198" fill="none" stroke="#18181b" strokeWidth="2.6" strokeLinecap="round" />
                    <path d="M 205 205 Q 214 218 220 203 Z" fill="#fb7185" />
                  </g>
                )
              ) : (
                <g>
                  <path d="M 192 203 Q 200 217 208 203 Z" fill="#fb7185" opacity="0.92" />
                  <path d="M 200 191 L 200 199" stroke="#18181b" strokeWidth="2.3" strokeLinecap="round" />
                  <path
                    d="M 183 200 Q 192 209 200 199 Q 208 209 217 200"
                    fill="none"
                    stroke="#18181b"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {/* Cute Shiny Bear Nose */}
              <path
                d="M 188 181 C 188 175, 212 175, 212 181 C 212 187, 204 191, 200 191 C 196 191, 188 187, 188 181 Z"
                fill="#18181b"
              />
              <ellipse cx="195" cy="179" rx="4" ry="1.8" fill="#ffffff" opacity="0.45" />
            </g>

            {/* ── Foreground Lifted Feeding Arm & Paw holding Pastry/Cake (always painted ABOVE face!) ── */}
            {isMunching && eatBite < 3 && (
              <g className="panda-feeding-fg">
                {/* Cute Furry Right Arm & Paw curving cleanly up in front of cheek/chin */}
                <path
                  d="M 292 222 C 330 230, 334 274, 296 284 C 264 292, 232 268, 210 242 C 198 228, 212 208, 232 218 C 252 228, 272 246, 286 244 C 296 242, 284 226, 292 222 Z"
                  fill="url(#heroPandaFurBlack)"
                />
                <ellipse cx="292" cy="266" rx="20" ry="11" transform="rotate(-24 292 266)" fill="#ffffff" opacity="0.06" />
                <ellipse cx="220" cy="228" rx="11" ry="8.5" transform="rotate(-28 220 228)" fill="url(#heroPandaPawPad)" opacity="0.92" />

                {/* Pastry / Cake sitting cleanly in her raised paw */}
                <g transform="translate(212, 202)">
                  <g transform={`scale(${treatBiteScale})`}>
                    {treatType === 'pastry' ? (
                      <g transform="translate(-24, -26)">
                        <path d="M 10 26 L 38 26 L 34 46 L 14 46 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
                        <line x1="18" y1="27" x2="19" y2="45" stroke="#fde68a" strokeWidth="1.2" opacity="0.7" />
                        <line x1="24" y1="27" x2="24" y2="45" stroke="#fde68a" strokeWidth="1.2" opacity="0.7" />
                        <line x1="30" y1="27" x2="29" y2="45" stroke="#fde68a" strokeWidth="1.2" opacity="0.7" />
                        <path d="M 6 27 C 4 17, 18 12, 24 12 C 30 12, 44 17, 42 27 Z" fill="#f472b6" />
                        <path d="M 10 18 C 12 9, 20 6, 24 6 C 28 6, 36 9, 38 18 Z" fill="#fbcfe8" />
                        <path d="M 18 9 C 20 2, 28 2, 30 9 Z" fill="#fdf2f8" />
                        <circle cx="24" cy="3" r="4.8" fill="#e11d48" />
                        <circle cx="22.5" cy="1.8" r="1.5" fill="#ffffff" opacity="0.85" />
                        <circle cx="15" cy="21" r="1.6" fill="#fde047" />
                        <circle cx="29" cy="20" r="1.6" fill="#38bdf8" />
                        <circle cx="22" cy="15" r="1.5" fill="#fef08a" />
                      </g>
                    ) : (
                      <g transform="translate(-26, -24)">
                        <path d="M 4 22 L 48 22 L 44 42 L 8 42 Z" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
                        <rect x="6" y="29" width="40" height="4.5" rx="2" fill="#fb7185" />
                        <path d="M 2 22 C 6 11, 20 8, 26 8 C 34 8, 46 12, 50 22 Z" fill="#f472b6" />
                        <path d="M 8 22 Q 14 29 19 22 Q 26 30 32 22 Q 39 29 44 22" fill="#fbcfe8" />
                        <circle cx="26" cy="6" r="5" fill="#e11d48" />
                        <circle cx="24" cy="4.5" r="1.6" fill="#ffffff" opacity="0.85" />
                        <circle cx="16" cy="16" r="1.6" fill="#fde047" />
                        <circle cx="36" cy="17" r="1.6" fill="#ffffff" />
                      </g>
                    )}
                  </g>
                </g>
              </g>
            )}

            {/* ══ INVISIBLE INTERACTIVE HIT ZONES (Talking-Tom Touch & Rub Targets) ══ */}
            {/* 1. Head Pat Zone */}
            <ellipse
              cx="200"
              cy="94"
              rx="88"
              ry="42"
              fill="transparent"
              className="panda-hit-zone"
              onClick={() => triggerZone('pat')}
            />
            {/* 2. Cheek Pinch Zones */}
            <circle cx="116" cy="188" r="28" fill="transparent" className="panda-hit-zone" onClick={() => triggerZone('cheek')} />
            <circle cx="284" cy="188" r="28" fill="transparent" className="panda-hit-zone" onClick={() => triggerZone('cheek')} />
            {/* 3. Nose Boop Zone */}
            <circle cx="200" cy="183" r="18" fill="transparent" className="panda-hit-zone" onClick={() => triggerZone('nose')} />
          </g>
          </svg>
        </div>

        {/* Dedicated HTML Touch Overlay for Belly Tap & Rub (prevents mobile scroll hijack cleanly!) */}
        <div
          ref={bellyPadRef}
          className="panda-belly-touch-pad"
          role="button"
          tabIndex={0}
          aria-label="Tap Panda's belly to make her blush or rub back and forth to make her laugh"
          onPointerDown={handleBellyPointerDown}
          onPointerMove={handleBellyPointerMove}
          onPointerUp={handleBellyPointerUp}
          onPointerCancel={handleBellyPointerUp}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              triggerZone('blush')
            }
          }}
        />
      </div>

      {/* Discovery Prompt */}
      <div className={`panda-hint-pill ${hasInteracted ? 'is-subtle' : ''}`}>
        <span>
          {hasInteracted
            ? 'Tap belly to blush · Rub belly to laugh · Pat head & nose! 🐾'
            : 'Psst… tap or rub Panda’s belly! 👆🐼'}
        </span>
      </div>
    </div>
  )
}
