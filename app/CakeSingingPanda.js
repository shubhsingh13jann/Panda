'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

// Classic "Happy Birthday to You" notes (Hz & duration in ms)
const HAPPY_BIRTHDAY_NOTES = [
  { freq: 261.63, dur: 290, mouth: 'round', lyric: '🎶 Happy' },
  { freq: 261.63, dur: 210, mouth: 'wide', lyric: '🎶 Happy' },
  { freq: 293.66, dur: 460, mouth: 'open', lyric: '🎶 Birthday' },
  { freq: 261.63, dur: 460, mouth: 'smile', lyric: '🎶 to' },
  { freq: 349.23, dur: 460, mouth: 'round', lyric: '🎶 you~' },
  { freq: 329.63, dur: 820, mouth: 'wide', lyric: '🎶 Happy Birthday to you!' },

  { freq: 261.63, dur: 290, mouth: 'round', lyric: '🎶 Happy' },
  { freq: 261.63, dur: 210, mouth: 'wide', lyric: '🎶 Happy' },
  { freq: 293.66, dur: 460, mouth: 'open', lyric: '🎶 Birthday' },
  { freq: 261.63, dur: 460, mouth: 'smile', lyric: '🎶 to' },
  { freq: 392.0, dur: 460, mouth: 'round', lyric: '🎶 you~' },
  { freq: 349.23, dur: 820, mouth: 'wide', lyric: '🎶 Happy Birthday to you!' },

  { freq: 261.63, dur: 290, mouth: 'round', lyric: '🎶 Happy' },
  { freq: 261.63, dur: 210, mouth: 'wide', lyric: '🎶 Happy' },
  { freq: 523.25, dur: 480, mouth: 'open', lyric: '🎶 Birthday' },
  { freq: 440.0, dur: 460, mouth: 'smile', lyric: '🎶 dear' },
  { freq: 349.23, dur: 460, mouth: 'round', lyric: '🎶 My Cutie Gg🐼!' },
  { freq: 329.63, dur: 460, mouth: 'wide', lyric: '🎶 My Cutie Gg🐼!' },
  { freq: 293.66, dur: 760, mouth: 'open', lyric: '🎶 My Cutie Gg🐼!' },

  { freq: 466.16, dur: 290, mouth: 'round', lyric: '🎶 Happy' },
  { freq: 466.16, dur: 210, mouth: 'wide', lyric: '🎶 Happy' },
  { freq: 440.0, dur: 460, mouth: 'open', lyric: '🎶 Birthday' },
  { freq: 349.23, dur: 460, mouth: 'smile', lyric: '🎶 to' },
  { freq: 392.0, dur: 460, mouth: 'round', lyric: '🎶 you~' },
  { freq: 349.23, dur: 980, mouth: 'wide', lyric: '🎶 Forever Happy Birthday! 🎉' },
]

/**
 * Cute animated Panda singing Happy Birthday with Web Audio music-box synthesis,
 * synced mouth movement, floating notes, and cheer animation when candles blow.
 */
export default function CakeSingingPanda({ started = false, candleBlown = false }) {
  const [soundOn, setSoundOn] = useState(true)
  const [mouthShape, setMouthShape] = useState('smile')
  const [notePulse, setNotePulse] = useState(0)
  const [activeLyric, setActiveLyric] = useState('🎵 Singing for My Cutie Gg🐼...')

  const audioCtxRef = useRef(null)
  const noteIdxRef = useRef(0)
  const timerRef = useRef(null)
  const soundOnRef = useRef(soundOn)

  useEffect(() => {
    soundOnRef.current = soundOn
  }, [soundOn])

  const playMusicBoxNote = useCallback((freq, durationMs) => {
    if (!soundOnRef.current || typeof window === 'undefined') return
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx()
      }
      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {})
      }

      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const overtone = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)
      overtone.type = 'triangle'
      overtone.frequency.setValueAtTime(freq * 2, now)

      const overtoneGain = ctx.createGain()
      overtoneGain.gain.setValueAtTime(0.18, now)

      const sec = Math.max(0.18, durationMs / 1000)
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.025)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + sec * 0.95)

      osc.connect(gain)
      overtone.connect(overtoneGain)
      overtoneGain.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      overtone.start(now)
      osc.stop(now + sec)
      overtone.stop(now + sec)
    } catch {
      // Optional audio if browser blocks autoplay before gesture
    }
  }, [])

  // Play Happy Birthday fanfare & cheer when candle is blown
  useEffect(() => {
    if (!candleBlown) return
    if (timerRef.current) clearTimeout(timerRef.current)
    setMouthShape('cheer')
    setActiveLyric('🎉 Yayyy! Wish Granted, Gg🐼! 💖')

    if (soundOnRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current
      try {
        const now = ctx.currentTime
        ;[523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          const osc = ctx.createOscillator()
          const g = ctx.createGain()
          osc.type = 'triangle'
          osc.frequency.setValueAtTime(freq, now + idx * 0.075)
          g.gain.setValueAtTime(0.0001, now + idx * 0.075)
          g.gain.exponentialRampToValueAtTime(0.07, now + idx * 0.075 + 0.03)
          g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.075 + 0.55)
          osc.connect(g)
          g.connect(ctx.destination)
          osc.start(now + idx * 0.075)
          osc.stop(now + idx * 0.075 + 0.58)
        })
      } catch {
        // Optional chime
      }
    }
  }, [candleBlown])

  // Continuous singing mouth animation + melody loop once curtain opens
  useEffect(() => {
    if (!started || candleBlown) return

    let active = true

    const stepNote = () => {
      if (!active) return
      const note = HAPPY_BIRTHDAY_NOTES[noteIdxRef.current % HAPPY_BIRTHDAY_NOTES.length]
      setMouthShape(note.mouth)
      setActiveLyric(note.lyric)
      setNotePulse((p) => p + 1)
      playMusicBoxNote(note.freq, note.dur)

      noteIdxRef.current = (noteIdxRef.current + 1) % HAPPY_BIRTHDAY_NOTES.length

      // Brief lip closure between syllables for natural mouth movement
      const closeDelay = Math.max(90, note.dur - 75)
      const closeTimer = window.setTimeout(() => {
        if (active) setMouthShape('closed')
      }, closeDelay)

      timerRef.current = window.setTimeout(() => {
        clearTimeout(closeTimer)
        stepNote()
      }, note.dur + 25)
    }

    const introDelay = window.setTimeout(stepNote, 420)

    return () => {
      active = false
      clearTimeout(introDelay)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [started, candleBlown, playMusicBoxNote])

  const handleToggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    if (next && audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {})
    }
  }

  return (
    <div className={`singing-panda-card ${candleBlown ? 'is-cheering' : ''}`}>
      {/* Lyric Speech Pill */}
      <div className="singing-lyric-pill" key={activeLyric}>
        {activeLyric}
      </div>

      {/* Cute Singing Panda Stage */}
      <div className="singing-panda-stage">
        {/* Floating Rhythm Music Notes */}
        <span className={`sing-note n1 ${notePulse % 2 === 0 ? 'a' : 'b'}`} aria-hidden="true">🎵</span>
        <span className={`sing-note n2 ${notePulse % 2 === 1 ? 'a' : 'b'}`} aria-hidden="true">🎶</span>
        <span className="sing-note n3" aria-hidden="true">{candleBlown ? '🎉' : '🎼'}</span>

        <svg
          className={`singing-panda-svg ${candleBlown ? 'is-cheering' : 'is-singing'}`}
          viewBox="0 0 220 220"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Cute Panda singing Happy Birthday"
        >
          <defs>
            <radialGradient id="sing-stage-glow" cx="50%" cy="85%" r="55%">
              <stop offset="0%" stopColor="rgba(251, 191, 36, 0.35)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <linearGradient id="sing-hat-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="50%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#fb7185" />
            </linearGradient>
          </defs>

          {/* Soft floor shadow & warm glow */}
          <ellipse cx="110" cy="200" rx="68" ry="14" fill="rgba(4, 12, 34, 0.55)" />
          <ellipse cx="110" cy="196" rx="76" ry="18" fill="url(#sing-stage-glow)" />

          {/* Legs / Feet */}
          <g className="sing-panda-feet">
            <ellipse cx="80" cy="187" rx="18" ry="13" fill="#1e293b" />
            <ellipse cx="80" cy="189" rx="9" ry="6" fill="#fbcfe8" opacity="0.65" />
            <ellipse cx="140" cy="187" rx="18" ry="13" fill="#1e293b" />
            <ellipse cx="140" cy="189" rx="9" ry="6" fill="#fbcfe8" opacity="0.65" />
          </g>

          {/* Swaying Panda Torso */}
          <g className="sing-panda-body">
            {/* Torso */}
            <ellipse cx="110" cy="152" rx="45" ry="42" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
            {/* Shoulder Charcoal Scarf Band */}
            <path d="M 70 132 Q 110 148 150 132 Q 152 146 142 152 Q 110 164 78 152 Q 68 146 70 132 Z" fill="#1e293b" />
            {/* Cute Rose Gold Bowtie */}
            <polygon points="97,140 110,146 97,152" fill="#f472b6" />
            <polygon points="123,140 110,146 123,152" fill="#f472b6" />
            <circle cx="110" cy="146" r="3.8" fill="#fbbf24" />

            {/* Left Arm (Holding Cute Rose-Gold Mic) */}
            <g className="sing-arm-left">
              <ellipse cx="64" cy="142" rx="14" ry="24" transform="rotate(28 64 142)" fill="#1e293b" />
              <circle cx="52" cy="126" r="9" fill="#1e293b" />
              {/* Mini Sparkling Mic */}
              <g transform="translate(46, 108) rotate(-22)">
                <rect x="-2.2" y="6" width="4.4" height="18" rx="2" fill="#fbbf24" />
                <circle cx="0" cy="3" r="6.5" fill="#e2e8f0" stroke="#f472b6" strokeWidth="1.4" />
                <line x1="-5" y1="3" x2="5" y2="3" stroke="#94a3b8" strokeWidth="1" />
              </g>
            </g>

            {/* Right Arm (Waving Cheerfully) */}
            <g className={`sing-arm-right ${candleBlown ? 'is-raised' : ''}`}>
              <ellipse cx="156" cy="140" rx="14" ry="24" transform="rotate(-32 156 140)" fill="#1e293b" />
              <circle cx="168" cy="124" r="9" fill="#1e293b" />
              <circle cx="168" cy="124" r="4" fill="#fbcfe8" opacity="0.6" />
            </g>

            {/* Head Group */}
            <g className="sing-panda-head">
              {/* Ears */}
              <circle cx="68" cy="58" r="18" fill="#1e293b" />
              <circle cx="152" cy="58" r="18" fill="#1e293b" />
              <circle cx="68" cy="58" r="8" fill="#f9a8d4" opacity="0.55" />
              <circle cx="152" cy="58" r="8" fill="#f9a8d4" opacity="0.55" />

              {/* Cute Tilted Birthday Party Hat */}
              <g transform="translate(116, 36) rotate(12)">
                <polygon points="0,-28 -16,8 16,8" fill="url(#sing-hat-grad)" stroke="#fde68a" strokeWidth="1.4" />
                <circle cx="0" cy="-30" r="5" fill="#fef08a" />
                <circle cx="-5" cy="-7" r="2.2" fill="#fff" opacity="0.85" />
                <circle cx="6" cy="-1" r="2.4" fill="#fde047" opacity="0.9" />
              </g>

              {/* Head Base */}
              <ellipse cx="110" cy="88" rx="48" ry="42" fill="#fffdfd" stroke="#e2e8f0" strokeWidth="1.5" />

              {/* Eye Patches */}
              <ellipse cx="88" cy="84" rx="13" ry="15" transform="rotate(-14 88 84)" fill="#1e293b" />
              <ellipse cx="132" cy="84" rx="13" ry="15" transform="rotate(14 132 84)" fill="#1e293b" />

              {/* Happy Sparkling Eyes (or Crescent Joy Eyes when cheering) */}
              {candleBlown ? (
                <>
                  <path d="M 81 84 Q 88 76 95 84" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 125 84 Q 132 76 139 84" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="89" cy="81" r="4.8" fill="#ffffff" />
                  <circle cx="86" cy="87" r="2" fill="#ffffff" />
                  <circle cx="131" cy="81" r="4.8" fill="#ffffff" />
                  <circle cx="134" cy="87" r="2" fill="#ffffff" />
                </>
              )}

              {/* Sakura Blush Cheeks */}
              <ellipse cx="72" cy="98" rx="9" ry="5.5" fill="#fb7185" opacity="0.62" />
              <ellipse cx="148" cy="98" rx="9" ry="5.5" fill="#fb7185" opacity="0.62" />

              {/* Nose */}
              <ellipse cx="110" cy="95" rx="6.5" ry="4.4" fill="#0f172a" />

              {/* Dynamic Singing Mouth (Changes every note!) */}
              {mouthShape === 'round' && (
                <ellipse cx="110" cy="109" rx="6.8" ry="8" fill="#be123c" stroke="#0f172a" strokeWidth="1.6" />
              )}
              {mouthShape === 'open' && (
                <g>
                  <path d="M 99 103 Q 110 101 121 103 Q 120 119 110 119 Q 100 119 99 103 Z" fill="#9f1239" stroke="#0f172a" strokeWidth="1.6" />
                  <ellipse cx="110" cy="115" rx="6.5" ry="3.4" fill="#fb7185" />
                </g>
              )}
              {mouthShape === 'wide' && (
                <g>
                  <path d="M 96 104 Q 110 102 124 104 Q 122 117 110 117 Q 98 117 96 104 Z" fill="#be123c" stroke="#0f172a" strokeWidth="1.6" />
                  <ellipse cx="110" cy="113" rx="7" ry="2.8" fill="#fda4af" />
                </g>
              )}
              {mouthShape === 'smile' && (
                <path d="M 100 105 Q 110 115 120 105" fill="none" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
              )}
              {mouthShape === 'closed' && (
                <path d="M 103 106 Q 110 110 117 106" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
              )}
              {mouthShape === 'cheer' && (
                <g>
                  <path d="M 96 103 Q 110 101 124 103 Q 122 121 110 121 Q 98 121 96 103 Z" fill="#9f1239" stroke="#0f172a" strokeWidth="1.6" />
                  <ellipse cx="110" cy="116" rx="7.5" ry="3.8" fill="#fb7185" />
                </g>
              )}
            </g>
          </g>
        </svg>
      </div>

      {/* Sound Toggle Pill */}
      <button
        type="button"
        className={`sing-sound-toggle ${soundOn ? 'is-on' : ''}`}
        onClick={handleToggleSound}
        aria-pressed={soundOn}
        aria-label={soundOn ? 'Mute Happy Birthday song' : 'Play Happy Birthday song'}
      >
        {soundOn ? '🔊 Birthday Song On' : '🔇 Song Muted'}
      </button>
    </div>
  )
}
