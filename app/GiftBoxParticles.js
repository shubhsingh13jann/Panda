'use client'

import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 1500
const HEART_WIDTH = 32
const HEART_HEIGHT = 28.6
const EMOJI_BORDER_COUNT = 28
const CUTE_EMOJIS = ['💕', '🌸', '🎋', '✨', '💖']

const HEART_VERTEX_SHADER = `
  varying vec3 vColor;
  uniform float uPointSize;
  uniform float uPixelRatio;
  void main() {
    vColor = color;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = uPointSize * uPixelRatio;
    gl_Position = projectionMatrix * mvPosition;
  }
`

const HEART_FRAGMENT_SHADER = `
  varying vec3 vColor;
  uniform float uOpacity;
  uniform float uSoftness;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, uSoftness, d) * uOpacity;
    gl_FragColor = vec4(vColor, alpha);
  }
`

function createEmojiTexture(emoji) {
  if (typeof document === 'undefined') return null
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  ctx.clearRect(0, 0, 128, 128)
  ctx.font = '82px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.shadowColor = 'rgba(251, 191, 36, 0.5)'
  ctx.shadowBlur = 10
  ctx.fillText(emoji, 64, 68)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

function getHeartPoint(t, scale, yOffset = 1.75) {
  const x = 16 * Math.pow(Math.sin(t), 3)
  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t)
  return {
    x: x * scale,
    y: (y + yOffset) * scale,
  }
}

function DualLayerHeartParticles({ heartScale }) {
  const { viewport, size, gl } = useThree()
  const mesh = useRef()
  const glow = useRef()
  const emojiGroup = useRef()
  const emojiSpritesRef = useRef([])
  const [emojiTextures, setEmojiTextures] = useState([])

  useEffect(() => {
    const textures = CUTE_EMOJIS.map((em) => createEmojiTexture(em))
    setEmojiTextures(textures)
    return () => {
      textures.forEach((tex) => tex?.dispose())
    }
  }, [])

  const pixelRatio = useMemo(() => gl.getPixelRatio() || 1, [gl])

  const glowUniforms = useMemo(
    () => ({
      uPointSize: { value: 22.0 },
      uPixelRatio: { value: pixelRatio },
      uOpacity: { value: 0.085 },
      uSoftness: { value: 0.0 },
    }),
    [pixelRatio]
  )

  const coreUniforms = useMemo(
    () => ({
      uPointSize: { value: 7.2 },
      uPixelRatio: { value: pixelRatio },
      uOpacity: { value: 0.92 },
      uSoftness: { value: 0.12 },
    }),
    [pixelRatio]
  )

  const { positions, glowPositions, colors, glowColors } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3)
    const col = new Float32Array(PARTICLE_COUNT * 3)
    const gCol = new Float32Array(PARTICLE_COUNT * 3)

    const spreadX = viewport.width / 2
    const spreadY = viewport.height / 2

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const edge = Math.floor(Math.random() * 4)
      let x
      let y

      if (edge === 0) {
        x = -spreadX
        y = (Math.random() - 0.5) * spreadY
      } else if (edge === 1) {
        x = spreadX
        y = (Math.random() - 0.5) * spreadY
      } else if (edge === 2) {
        x = (Math.random() - 0.5) * spreadX
        y = spreadY
      } else {
        x = (Math.random() - 0.5) * spreadX
        y = -spreadY
      }

      pos[i * 3] = x
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2

      // Initial Gold -> Sakura Pink gradient
      const blend = i / PARTICLE_COUNT
      col[i * 3] = 0.99 - blend * 0.03
      col[i * 3 + 1] = 0.76 - blend * 0.44
      col[i * 3 + 2] = 0.16 + blend * 0.48

      gCol[i * 3] = 0.96
      gCol[i * 3 + 1] = 0.64 - blend * 0.36
      gCol[i * 3 + 2] = 0.12 + blend * 0.46
    }

    return {
      positions: pos,
      glowPositions: new Float32Array(pos),
      colors: col,
      glowColors: gCol,
    }
  }, [viewport.height, viewport.width])

  const outerEmojiSeeds = useMemo(
    () =>
      Array.from({ length: EMOJI_BORDER_COUNT }, (_, idx) => ({
        idx,
        t: (idx / EMOJI_BORDER_COUNT) * Math.PI * 2,
        emojiIdx: idx % CUTE_EMOJIS.length,
        radialScale: 1.1 + (idx % 3) * 0.025,
        driftSpeed: 0.8 + (idx % 4) * 0.2,
        phase: idx * 0.72,
        baseScale: idx % 5 === 3 ? 0.95 : 1.05,
      })),
    []
  )

  const { emojiPositions, emojiSettled, emojiAppear } = useMemo(() => {
    const ePos = new Float32Array(EMOJI_BORDER_COUNT * 2)
    const eSettled = new Uint8Array(EMOJI_BORDER_COUNT)
    const eAppear = new Float32Array(EMOJI_BORDER_COUNT)
    const spreadX = viewport.width / 2
    const spreadY = viewport.height / 2

    for (let j = 0; j < EMOJI_BORDER_COUNT; j++) {
      const edge = j % 4
      if (edge === 0) {
        ePos[j * 2] = -spreadX
        ePos[j * 2 + 1] = (Math.random() - 0.5) * spreadY * 2
      } else if (edge === 1) {
        ePos[j * 2] = spreadX
        ePos[j * 2 + 1] = (Math.random() - 0.5) * spreadY * 2
      } else if (edge === 2) {
        ePos[j * 2] = (Math.random() - 0.5) * spreadX * 2
        ePos[j * 2 + 1] = spreadY
      } else {
        ePos[j * 2] = (Math.random() - 0.5) * spreadX * 2
        ePos[j * 2 + 1] = -spreadY
      }
    }

    return {
      emojiPositions: ePos,
      emojiSettled: eSettled,
      emojiAppear: eAppear,
    }
  }, [viewport.height, viewport.width])

  useFrame((state) => {
    if (!mesh.current || !glow.current) return

    const time = state.clock.getElapsedTime()
    const geometry = mesh.current.geometry
    const glowGeometry = glow.current.geometry
    const pos = geometry.attributes.position.array
    const glowPos = glowGeometry.attributes.position.array
    const col = geometry.attributes.color.array
    const gCol = glowGeometry.attributes.color.array

    const duration = 8.5
    const delay = 0.3
    const raw = (time - delay) / duration
    const clamped = Math.min(Math.max(raw, 0), 1)
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
    const progress = easeOutCubic(clamped)
    const visibleCount = Math.floor(progress * PARTICLE_COUNT)

    const ar = viewport.width / Math.max(0.01, viewport.height)
    const isPortraitMobile = ar < 0.85
    const isShortLandscape = size.height <= 540 || ar >= 1.9

    // Screen-specific sizing matching Panda stage proportions across desktop, tablet, mobile portrait & landscape
    const widthFill = isPortraitMobile ? 0.95 : isShortLandscape ? 0.86 : 0.88
    const heightFill = isPortraitMobile ? 0.72 : isShortLandscape ? 0.78 : 0.79
    const yOffset = isPortraitMobile ? 1.6 : isShortLandscape ? 1.75 : 1.8

    const maxW = (viewport.width * widthFill) / HEART_WIDTH
    const maxH = (viewport.height * heightFill) / HEART_HEIGHT
    const effectiveScale = Math.min(heartScale, maxW, maxH)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const index = i * 3

      if (i > visibleCount) {
        pos[index + 2] = 5
        glowPos[index + 2] = 5
        continue
      }

      const t = (i / PARTICLE_COUNT) * Math.PI * 2
      const pt = getHeartPoint(t, effectiveScale, yOffset)
      const factor = 0.1

      pos[index] += (pt.x - pos[index]) * factor
      pos[index + 1] += (pt.y - pos[index + 1]) * factor
      pos[index + 2] = 0

      glowPos[index] += (pt.x - glowPos[index]) * (factor * 0.85)
      glowPos[index + 1] += (pt.y - glowPos[index + 1]) * (factor * 0.85)
      glowPos[index + 2] = 0

      if (progress === 1) {
        pos[index] = pt.x
        pos[index + 1] = pt.y
        glowPos[index] = pt.x
        glowPos[index + 1] = pt.y
      }

      // Smooth flowing Gold (#fbbf24) <-> Sakura Rose-Pink (#f43f8e) wave
      const wave = 0.5 + 0.5 * Math.sin(t * 2.0 - time * 1.6)
      const pearlSparkle = i % 13 === 0 && Math.sin(time * 4.5 + i) > 0.82

      // Warm Gold: (0.99, 0.76, 0.16) <-> Sakura Pink: (0.96, 0.32, 0.62)
      let r = 0.99 * (1 - wave) + 0.96 * wave
      let g = 0.76 * (1 - wave) + 0.32 * wave
      let b = 0.16 * (1 - wave) + 0.62 * wave

      if (pearlSparkle) {
        r = 1.0
        g = 0.94
        b = 0.82
      }

      col[index] = r
      col[index + 1] = g
      col[index + 2] = b

      gCol[index] = 0.98 * (1 - wave) + 0.95 * wave
      gCol[index + 1] = 0.68 * (1 - wave) + 0.28 * wave
      gCol[index + 2] = 0.12 * (1 - wave) + 0.56 * wave
    }

    geometry.attributes.position.needsUpdate = true
    glowGeometry.attributes.position.needsUpdate = true
    geometry.attributes.color.needsUpdate = true
    glowGeometry.attributes.color.needsUpdate = true

    const pulse = progress === 1 ? 1 + Math.sin(time * 2.0) * 0.032 : 1
    if (progress === 1) {
      mesh.current.scale.setScalar(pulse)
      glow.current.scale.setScalar(pulse)
    }

    if (emojiGroup.current) {
      emojiGroup.current.scale.setScalar(pulse)
    }

    // Animate crisp floating outer border emojis (💕 🌸 🎋 ✨ 💖) in sync with heart reveal
    for (let j = 0; j < outerEmojiSeeds.length; j++) {
      const sprite = emojiSpritesRef.current[j]
      if (!sprite) continue
      const seed = outerEmojiSeeds[j]

      const tNorm = seed.t / (Math.PI * 2)
      if (tNorm > progress) {
        emojiAppear[j] = 0
        sprite.position.set(emojiPositions[j * 2], emojiPositions[j * 2 + 1], 0.15)
        sprite.scale.set(0.0001, 0.0001, 1)
        if (sprite.material) {
          sprite.material.opacity = 0
        }
        continue
      }

      const driftX = Math.sin(time * seed.driftSpeed + seed.phase) * effectiveScale * 0.28
      const driftY = Math.cos(time * (seed.driftSpeed * 0.85) + seed.phase) * effectiveScale * 0.32
      const borderFit = isPortraitMobile ? seed.radialScale * 0.96 : seed.radialScale
      const bobScale = borderFit + Math.sin(time * 1.4 + seed.phase) * 0.016

      const outerPt = getHeartPoint(seed.t, effectiveScale * bobScale, yOffset)
      const targetX = outerPt.x + driftX
      const targetY = outerPt.y + driftY

      if (!emojiSettled[j]) {
        emojiPositions[j * 2] += (targetX - emojiPositions[j * 2]) * 0.095
        emojiPositions[j * 2 + 1] += (targetY - emojiPositions[j * 2 + 1]) * 0.095
        if (progress >= 1) {
          const dx = targetX - emojiPositions[j * 2]
          const dy = targetY - emojiPositions[j * 2 + 1]
          if (dx * dx + dy * dy < 0.0004) {
            emojiSettled[j] = 1
          }
        }
      } else {
        emojiPositions[j * 2] = targetX
        emojiPositions[j * 2 + 1] = targetY
      }

      sprite.position.set(emojiPositions[j * 2], emojiPositions[j * 2 + 1], 0.15)

      emojiAppear[j] = Math.min(1, emojiAppear[j] + 0.08)
      const flyEase = 1 - Math.pow(1 - emojiAppear[j], 3)

      const twinkle = 0.88 + 0.12 * Math.sin(time * 2.4 + seed.phase)
      const baseEmojiSize = isPortraitMobile ? Math.max(0.22, effectiveScale * 2.15) : Math.max(0.26, effectiveScale * 1.48)
      const size = baseEmojiSize * seed.baseScale * flyEase * (0.95 + 0.08 * twinkle)
      sprite.scale.set(size, size, 1)
      if (sprite.material) {
        sprite.material.opacity = flyEase * twinkle
        sprite.material.rotation = Math.sin(time * 1.2 + seed.phase) * 0.15
      }
    }
  })

  return (
    <>
      {/* Layer 1a: Soft Golden & Sakura-Pink Outer Neon Halo */}
      <points ref={glow}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={glowPositions.length / 3}
            array={glowPositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={glowColors.length / 3}
            array={glowColors}
            itemSize={3}
          />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={HEART_VERTEX_SHADER}
          fragmentShader={HEART_FRAGMENT_SHADER}
          uniforms={glowUniforms}
          vertexColors
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>

      {/* Layer 1b: Silky Razor-Smooth Glowing Gold <-> Sakura-Pink Heart Line */}
      <points ref={mesh}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={HEART_VERTEX_SHADER}
          fragmentShader={HEART_FRAGMENT_SHADER}
          uniforms={coreUniforms}
          vertexColors
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>

      {/* Layer 2: Outer Floating Cute Panda & Love Emoji Border (💕 🌸 🎋 ✨ 💖) */}
      <group ref={emojiGroup}>
        {outerEmojiSeeds.map((seed, idx) => {
          const tex = emojiTextures[seed.emojiIdx]
          if (!tex) return null
          return (
            <sprite
              key={`outer-emoji-${seed.idx}`}
              ref={(el) => {
                emojiSpritesRef.current[idx] = el
              }}
              scale={[0.001, 0.001, 1]}
            >
              <spriteMaterial
                map={tex}
                transparent
                opacity={0}
                depthWrite={false}
              />
            </sprite>
          )
        })}
      </group>
    </>
  )
}

export default function GiftBoxParticles({ heartScale = 0.1, style = {} }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        ...style,
      }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5] }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <DualLayerHeartParticles heartScale={heartScale} />
        </Suspense>
      </Canvas>
    </div>
  )
}
