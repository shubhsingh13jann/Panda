'use client'

import { useEffect, useRef, useState } from 'react'

const LINE_1 = 'Happy Birthday to'
const LINE_2 = 'my cutest Gg'

/**
 * Progressive pixel-guided canvas laser writer that traces glowing cursive
 * "Happy Birthday to my cutest Gg🐼🥰❤️" strokes without hands or pens.
 */
export default function LaserCursiveWriter({ started = false }) {
  const canvasRef = useRef(null)
  const fontProbeRef = useRef(null)
  const [replayCount, setReplayCount] = useState(0)
  const [emojisReady, setEmojisReady] = useState(false)
  const [emojiAnchor, setEmojiAnchor] = useState({ left: '72%', top: '72%' })

  useEffect(() => {
    if (!started) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let running = true
    setEmojisReady(false)

    const sparks = []
    let emojiTriggered = false

    let cssW = 460
    let cssH = 152
    let dpr = 1

    // Offscreen bitmap layers for smooth column-by-column laser reveal
    let line1Canvas = null
    let line2Canvas = null
    let line1Cols = []
    let line2Cols = []
    let line1Bounds = { startX: 0, endX: 1, defaultY: 48 }
    let line2Bounds = { startX: 0, endX: 1, defaultY: 108 }

    const buildTextLayers = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      cssW = Math.max(280, Math.round(rect.width || 440))
      cssH = Math.max(132, Math.round(rect.height || 152))
      canvas.width = cssW * dpr
      canvas.height = cssH * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const probedFont = fontProbeRef.current
        ? window.getComputedStyle(fontProbeRef.current).fontFamily
        : ''
      const fontFamily = probedFont || "'Dancing Script', cursive"
      const fontSize = Math.max(27, Math.min(41, Math.round(cssW * 0.088)))
      const fontStr = `700 ${fontSize}px ${fontFamily}`

      const renderLineBitmap = (text, centerY, isSecondLine) => {
        const off = document.createElement('canvas')
        off.width = cssW
        off.height = cssH
        const octx = off.getContext('2d')
        octx.font = fontStr
        octx.textBaseline = 'middle'
        octx.textAlign = 'center'

        const textX = isSecondLine ? cssW * 0.43 : cssW * 0.5
        const grad = octx.createLinearGradient(cssW * 0.12, centerY - 22, cssW * 0.88, centerY + 22)
        grad.addColorStop(0, '#fffbeb')
        grad.addColorStop(0.28, '#fde047')
        grad.addColorStop(0.64, '#f9a8d4')
        grad.addColorStop(1, '#f472b6')

        // Outer neon laser glow
        octx.shadowColor = 'rgba(244, 114, 182, 0.92)'
        octx.shadowBlur = 16
        octx.fillStyle = grad
        octx.fillText(text, textX, centerY)

        // Crisp bright laser-etched hot core
        octx.shadowColor = 'rgba(254, 240, 138, 0.95)'
        octx.shadowBlur = 6
        octx.fillText(text, textX, centerY)

        // Sample vertical stroke centroids per X column so the laser tip locks onto real ink
        const img = octx.getImageData(0, 0, cssW, cssH).data
        const cols = new Array(cssW).fill(null)
        let firstInkX = cssW - 1
        let lastInkX = 0
        let lastCoreInkX = 0

        for (let x = 0; x < cssW; x++) {
          let sumY = 0
          let hits = 0
          let coreHits = 0
          const yMin = Math.max(0, Math.round(centerY - fontSize * 0.85))
          const yMax = Math.min(cssH - 1, Math.round(centerY + fontSize * 0.85))
          for (let y = yMin; y <= yMax; y++) {
            const alpha = img[(y * cssW + x) * 4 + 3]
            if (alpha > 95) {
              sumY += y
              hits++
              if (alpha > 205) coreHits++
            }
          }
          if (hits > 0) {
            cols[x] = sumY / hits
            if (x < firstInkX) firstInkX = x
            if (x > lastInkX) lastInkX = x
          }
          if (coreHits > 0 && x > lastCoreInkX) {
            lastCoreInkX = x
          }
        }

        return {
          off,
          cols,
          bounds: {
            startX: Math.max(8, firstInkX - 4),
            endX: Math.min(cssW - 8, lastInkX + 6),
            coreEndX: lastCoreInkX || lastInkX,
            defaultY: centerY,
          },
        }
      }

      const y1 = cssH * 0.33
      const y2 = cssH * 0.72
      const l1 = renderLineBitmap(LINE_1, y1, false)
      const l2 = renderLineBitmap(LINE_2, y2, true)

      line1Canvas = l1.off
      line1Cols = l1.cols
      line1Bounds = l1.bounds

      line2Canvas = l2.off
      line2Cols = l2.cols
      line2Bounds = l2.bounds

      const leftPct = Math.min(82, Math.max(50, ((l2.bounds.coreEndX + 2) / cssW) * 100))
      setEmojiAnchor({ left: `${leftPct.toFixed(1)}%`, top: '72%' })
    }

    const spawnSparks = (lx, ly, count = 3) => {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2
        const spd = 0.8 + Math.random() * 2.5
        sparks.push({
          x: lx,
          y: ly,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.55,
          r: 1 + Math.random() * 2.1,
          life: 1,
          decay: 0.032 + Math.random() * 0.025,
          color: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#fde047' : '#f472b6',
        })
      }
    }

    let startTs = null
    const DELAY_MS = replayCount === 0 ? 2700 : 120
    const L1_MS = 2100
    const GAP_MS = 140
    const L2_MS = 2000

    const getInkY = (cols, xFloat, fallbackY) => {
      const xi = Math.max(0, Math.min(cssW - 1, Math.round(xFloat)))
      for (let offset = 0; offset <= 10; offset++) {
        if (xi + offset < cssW && cols[xi + offset] !== null) return cols[xi + offset]
        if (xi - offset >= 0 && cols[xi - offset] !== null) return cols[xi - offset]
      }
      return fallbackY
    }

    const drawLaserHead = (lx, ly) => {
      ctx.save()

      // Subtle translucent laser beam ray coming from above-left (zero hands/pens!)
      const rayGrad = ctx.createLinearGradient(lx - 42, -8, lx, ly)
      rayGrad.addColorStop(0, 'rgba(254, 240, 138, 0)')
      rayGrad.addColorStop(0.55, 'rgba(244, 114, 182, 0.22)')
      rayGrad.addColorStop(1, 'rgba(255, 255, 255, 0.72)')
      ctx.strokeStyle = rayGrad
      ctx.lineWidth = 1.6
      ctx.beginPath()
      ctx.moveTo(lx - 42, -8)
      ctx.lineTo(lx, ly)
      ctx.stroke()

      // Intense pinpoint laser flare bloom
      const bloom = ctx.createRadialGradient(lx, ly, 0, lx, ly, 20)
      bloom.addColorStop(0, '#ffffff')
      bloom.addColorStop(0.28, 'rgba(254, 240, 138, 0.92)')
      bloom.addColorStop(0.62, 'rgba(244, 114, 182, 0.45)')
      bloom.addColorStop(1, 'transparent')
      ctx.fillStyle = bloom
      ctx.beginPath()
      ctx.arc(lx, ly, 20, 0, Math.PI * 2)
      ctx.fill()

      // Sharp 4-point laser glint cross
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)'
      ctx.lineWidth = 1.4
      ctx.beginPath()
      ctx.moveTo(lx - 11, ly)
      ctx.lineTo(lx + 11, ly)
      ctx.moveTo(lx, ly - 11)
      ctx.lineTo(lx, ly + 11)
      ctx.stroke()

      ctx.restore()
    }

    const startAnimation = () => {
      if (!running) return
      buildTextLayers()
      startTs = performance.now()

      const tick = (now) => {
        if (!running) return
        const elapsed = Math.max(0, now - startTs - DELAY_MS)

        ctx.clearRect(0, 0, cssW, cssH)

        const l1Prog = Math.min(1, elapsed / L1_MS)
        const l2Elapsed = Math.max(0, elapsed - L1_MS - GAP_MS)
        const l2Prog = Math.min(1, l2Elapsed / L2_MS)

        // Draw revealed portion of Line 1
        if (l1Prog > 0 && line1Canvas) {
          const revealX1 = line1Bounds.startX + (line1Bounds.endX - line1Bounds.startX) * l1Prog
          ctx.save()
          ctx.beginPath()
          ctx.rect(0, 0, revealX1, cssH)
          ctx.clip()
          ctx.drawImage(line1Canvas, 0, 0, cssW, cssH)
          ctx.restore()

          if (l1Prog < 1) {
            const ly = getInkY(line1Cols, revealX1, line1Bounds.defaultY)
            spawnSparks(revealX1, ly, 2)
            drawLaserHead(revealX1, ly)
          }
        }

        // Draw revealed portion of Line 2
        if (l2Prog > 0 && line2Canvas) {
          const revealX2 = line2Bounds.startX + (line2Bounds.endX - line2Bounds.startX) * l2Prog
          ctx.save()
          ctx.beginPath()
          ctx.rect(0, 0, revealX2, cssH)
          ctx.clip()
          ctx.drawImage(line2Canvas, 0, 0, cssW, cssH)
          ctx.restore()

          if (l2Prog < 1) {
            const ly = getInkY(line2Cols, revealX2, line2Bounds.defaultY)
            spawnSparks(revealX2, ly, 2)
            drawLaserHead(revealX2, ly)
          } else if (!emojiTriggered) {
            emojiTriggered = true
            setEmojisReady(true)
            spawnSparks(line2Bounds.endX + 18, line2Bounds.defaultY, 16)
          }
        }

        // Render active laser ember sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i]
          s.x += s.vx
          s.y += s.vy
          s.vy += 0.045
          s.life -= s.decay
          if (s.life <= 0) {
            sparks.splice(i, 1)
            continue
          }
          ctx.save()
          ctx.globalAlpha = s.life
          ctx.fillStyle = s.color
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }

        if (l2Prog < 1 || sparks.length > 0) {
          raf = window.requestAnimationFrame(tick)
        }
      }

      raf = window.requestAnimationFrame(tick)
    }

    const onResize = () => {
      buildTextLayers()
      if (emojiTriggered && line1Canvas && line2Canvas) {
        ctx.clearRect(0, 0, cssW, cssH)
        ctx.drawImage(line1Canvas, 0, 0, cssW, cssH)
        ctx.drawImage(line2Canvas, 0, 0, cssW, cssH)
      }
    }
    window.addEventListener('resize', onResize)

    if (document.fonts?.ready) {
      document.fonts.ready.then(startAnimation)
    } else {
      startAnimation()
    }

    return () => {
      running = false
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [started, replayCount])

  return (
    <div className="laser-writer-card">
      {/* Hidden probe to resolve Next/Google Dancing Script font family */}
      <span
        ref={fontProbeRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          opacity: 0,
          pointerEvents: 'none',
          fontFamily: 'var(--font-dancing), cursive',
        }}
      >
        Happy Birthday
      </span>

      <div className="laser-canvas-shell">
        <canvas
          ref={canvasRef}
          className="laser-canvas"
          aria-label="Happy Birthday to my cutest Gg🐼🥰❤️ written in laser cursive"
        />
        <span
          className={`laser-end-emojis ${emojisReady ? 'is-visible' : ''}`}
          style={{ left: emojiAnchor.left, top: emojiAnchor.top }}
          aria-hidden="true"
        >
          🐼🥰❤️
        </span>
      </div>

      <button
        type="button"
        className="laser-replay-btn"
        onClick={() => setReplayCount((c) => c + 1)}
        aria-label="Replay laser cursive birthday message"
      >
        ✍️ Replay Laser
      </button>
    </div>
  )
}
