'use client'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import BearGiftStage from './BearGiftStage'
import BalloonRoseStage from './BalloonRoseStage'
import PandaCakeScene from './PandaCakeScene'
import SanctuaryPond from './SanctuaryPond'
import MemoriesGallery from './MemoriesGallery'
import HeroPandaCompanion from './HeroPandaCompanion'
import { CAKE_SPARKLES } from './cakeSparkles'

const EnvelopePromise = dynamic(() => import('./EnvelopePromise'), { ssr: false })
const HeartParticles = dynamic(() => import('./HeartParticles'), { ssr: false })
const CakeHeartAnimation = dynamic(() => import('./CakeHeartAnimation'), { ssr: false })
import RealisticCurtainStage from './RealisticCurtainStage'

import photo1 from '../Images/1775886681934.png'
import photo2 from '../Images/1775886682054.png'
import photo3 from '../Images/1775886682123.png'
import photo4 from '../Images/1775886682174.png'
import photo5 from '../Images/1775886682265.png'
import photo6 from '../Images/1775886682297.png'
import photo7 from '../Images/1775886682396.png'
import photo8 from '../Images/1775886682498.png'
import photo9 from '../Images/1775886682638.png'
import photo10 from '../Images/1775886682736.png'
import photo11 from '../Images/1775886682803.png'
import photo12 from '../Images/LS20260403164527.png'
import photo13 from '../Images/LS20260403164533.png'
import photo14 from '../Images/LS20260403164542.png'

/* ══════════════════════════════════════════════
   SVG BOTANICAL & LOTUS COMPONENTS
══════════════════════════════════════════════ */

function LotusSVG({ width = 120, color = '#10b981', centerColor = '#ffd700', className = '', style = {} }) {
  const petals = [0, 45, 90, 135, 180, 225, 270, 315]
  return (
    <svg
      width={width} height={width}
      viewBox="0 0 200 200"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`rg-${color.replace('#', '')}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0.45" />
        </radialGradient>
        <filter id="lotus-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {petals.map((angle, i) => (
        <ellipse
          key={i}
          cx="100" cy="58" rx="22" ry="46"
          transform={`rotate(${angle} 100 100)`}
          fill={`url(#rg-${color.replace('#', '')})`}
          filter="url(#lotus-glow)"
          opacity={0.78 + i * 0.02}
        />
      ))}
      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle, i) => (
        <ellipse
          key={`inner-${i}`}
          cx="100" cy="72" rx="14" ry="28"
          transform={`rotate(${angle} 100 100)`}
          fill={color}
          opacity={0.55}
        />
      ))}
      <circle cx="100" cy="100" r="26" fill={centerColor} opacity="0.95" filter="url(#lotus-glow)" />
      <circle cx="100" cy="100" r="18" fill={centerColor === '#ffd700' ? '#fff8a0' : '#fff'} opacity="0.75" />
      <circle cx="100" cy="100" r="10" fill={centerColor} opacity="0.95" />
    </svg>
  )
}

function SmallFlower({ width = 50, color = '#34d399', style = {} }) {
  const petals = [0, 60, 120, 180, 240, 300]
  return (
    <svg width={width} height={width} viewBox="0 0 100 100" aria-hidden="true" style={style}>
      <defs>
        <radialGradient id={`sg-${width}-${color.replace('#', '')}`} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor={color} stopOpacity="1" />
          <stop offset="100%" stopColor={color} stopOpacity="0.45" />
        </radialGradient>
      </defs>
      {petals.map((angle, i) => (
        <ellipse
          key={i}
          cx="50" cy="28" rx="11" ry="24"
          transform={`rotate(${angle} 50 50)`}
          fill={`url(#sg-${width}-${color.replace('#', '')})`}
          opacity={0.85 + i * 0.02}
        />
      ))}
      <circle cx="50" cy="50" r="14" fill="#fbbf24" />
      <circle cx="50" cy="50" r="9" fill="#fef08a" opacity="0.8" />
    </svg>
  )
}

function TinyFlower({ color = '#10b981', size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((angle, i) => (
        <ellipse
          key={i}
          cx="30" cy="16" rx="7" ry="14"
          transform={`rotate(${angle} 30 30)`}
          fill={color}
          opacity={0.8 + i * 0.03}
        />
      ))}
      <circle cx="30" cy="30" r="9" fill="#fbbf24" />
    </svg>
  )
}

function AmbientFloatingHearts({ count = 12, zIndex = 1, fixed = false }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        bottom: -10 - Math.random() * 10,
        size: 13 + Math.random() * 16,
        delay: Math.random() * 8,
        duration: 8 + Math.random() * 6,
        opacity: 0.28 + Math.random() * 0.3,
        icon: index % 4 === 0 ? '✨' : index % 4 === 1 ? '🌸' : index % 4 === 2 ? '💛' : '💖',
      })),
    [count]
  )

  return (
    <div
      aria-hidden="true"
      style={{
        position: fixed ? 'fixed' : 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex,
      }}
    >
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="bear-gift-ambient-heart"
          style={{
            left: `${heart.left}%`,
            bottom: `${heart.bottom}%`,
            fontSize: `${heart.size}px`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            opacity: heart.opacity,
          }}
        >
          {heart.icon}
        </span>
      ))}
    </div>
  )
}

/* ══════════════════════════════════════════════
   DATA (CUSTOMIZED FOR BADI SISTER / Gg🐼)
══════════════════════════════════════════════ */

const CHAPTERS = [
  { id: 'top', label: 'Intro' },
  { id: 'garden', label: 'Pond' },
  { id: 'wishes', label: 'Wishes' },
  { id: 'memories', label: 'Gallery' },
  { id: 'letter', label: 'Letter' },
  { id: 'celebrate', label: 'Finale' },
]

const WISHES = [
  {
    num: '01',
    badge: 'Peace',
    icon: '🌸',
    accent: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.26)',
    title: 'Sukoon & Endless Joy',
    text: 'Aapka har din utni hi shanti aur khushi se bhara rahe jitna sukoon aapke paas baith ke baat karne me milta hai... Hamesha aise hi muskurati rehna Gg🐼.',
  },
  {
    num: '02',
    badge: 'Future',
    icon: '✨',
    accent: '#fbbf24',
    glow: 'rgba(251, 191, 36, 0.28)',
    title: 'A Fearless & Golden Future',
    text: 'Aapki mehnat, aapki samajh aur aapka hosla sabse alag hai. Zindagi ka sabse khoobsurat safar abhi samne hai — aur aapka chhota bhai hamesha aapke saath khada hai.',
  },
  {
    num: '03',
    badge: 'Warmth',
    icon: '🐼',
    accent: '#fde68a',
    glow: 'rgba(253, 230, 138, 0.24)',
    title: 'Panda Comfort & Love',
    text: 'Hamari pyari Gg🐼 ji — chahe kitni bhi badi ho jao, hamari sabse caring aur pyari badi behen aap hi ho. Bas apna khayal rakha karo aur bilkul stress mat liya karo.',
  },
  {
    num: '04',
    badge: 'Bond',
    icon: '💖',
    accent: '#f472b6',
    glow: 'rgba(244, 114, 182, 0.28)',
    title: 'Unbreakable Bond',
    text: 'Kitni bhi ladayi ho jaye, kitni bhi baatein ho jayein, par jab bhai ko koi baat share karni hoti hai toh sabse pehle aapka hi naam aata hai dimaag me. Love you so much Badi Sis.',
  },
  {
    num: '05',
    badge: 'Dreams',
    icon: '🌟',
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.25)',
    title: 'Dream Without Limits',
    text: 'Aapne jo bhi sapne dekhe hain, woh sab poore honge. Bhai ko aapki qabiliyat pe poora bharosa hai — aap jo chahein woh haasil kar sakti hain!',
  },
  {
    num: '06',
    badge: 'Blessing',
    icon: '🎂',
    accent: '#fb923c',
    glow: 'rgba(251, 146, 60, 0.26)',
    title: 'Sweet & Beautiful Life',
    text: 'Zindagi itni meethi aur sukoon bhari ho aapki, jitna pyara aapka dil hai. May this year bring you all the respect, happiness and success in the world!',
  },
]

const PHOTO_MEMORIES = [
  { src: photo1, title: 'Sukoon Bhara Pal', note: 'Jab bhi yeh dekhta hu, bachpan aur ghar ka sukoon yaad aata hai.', category: 'Sukoon & Bachpan' },
  { src: photo2, title: 'Golden Memory', note: 'Kaash vo waqt fir se ruk jaye, jab sab itna simple aur pyara tha.', category: 'Sukoon & Bachpan' },
  { src: photo3, title: 'The Pillar of Support', note: 'Ghar ki sabse samajhdaar aur sabse pyaari Gg🐼.', category: 'Bhai-Behen Bond' },
  { src: photo4, title: 'Festival Cheer', note: 'Har tyohaar pe aapke bina ghar me vo raunak hi nahi aati.', category: 'Festive & Grace' },
  { src: photo5, title: 'Smile Queen', note: 'Yeh smile hi toh sabse badi taakat hai hum sabki.', category: 'Sukoon & Bachpan' },
  { src: photo6, title: 'Big Sis Vibes', note: 'Hamesha sabka dhyan rakhna, sabko guide karna — koi aap jaisa nahi ho sakta.', category: 'Festive & Grace' },
  { src: photo7, title: 'Pure Grace', note: 'So beautiful, graceful and inspiring hamesha.', category: 'Festive & Grace' },
  { src: photo8, title: 'Unconditional Bond', note: 'Door ho ya paas, humara rishta hamesha sabse khaas aur mazboot hai.', category: 'Bhai-Behen Bond' },
  { src: photo9, title: 'Rakhi Moments', note: 'Har saal ki rakhi aur aapka diya hua aashirwaad hamesha mere saath hai.', category: 'Festive & Grace' },
  { src: photo10, title: 'A Little Message', note: 'Aap sabka dhyan rakhti ho, par apna bhi khayal rakha karo Gg🐼.', category: 'Bhai-Behen Bond' },
  { src: photo11, title: 'Brother’s Promise', note: 'Chahe zindagi me kuch bhi ho jaye, bhai hamesha aapke ek call pe haazir hai.', category: 'Bhai-Behen Bond' },
  { src: photo12, title: 'Laughter Unlimited', note: 'Jo hasi-mazak aur teasing humari hoti hai, vo kisi aur ke saath ho hi nahi sakti!', category: 'Sukoon & Bachpan' },
  { src: photo13, title: 'Timeless Cuteness', note: 'Aise hi hamesha khush raho aur apni cute photos bhejti raha karo.', category: 'Sukoon & Bachpan' },
  { src: photo14, title: 'Priceless Blessing', note: 'Life me aapka hona mere liye sabse bada blessing hai.', category: 'Bhai-Behen Bond' },
]

/* ══════════════════════════════════════════════
   MAIN PAGE ORCHESTRATION
══════════════════════════════════════════════ */

export default function BirthdayPage() {
  const canvasRef  = useRef(null)
  const petalsRef  = useRef(null)
  const rafRef     = useRef(null)
  const openTimerRef = useRef(null)
  const stageTimerRef = useRef(null)
  const stageRef = useRef('promise')
  const pendingScrollIdRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [stage, setStage] = useState('promise')
  const [openingEnvelope, setOpeningEnvelope] = useState(false)
  const [heartsActive, setHeartsActive] = useState(false)
  const [heartPieces, setHeartPieces] = useState([])
  const [candleBlown, setCandleBlown] = useState(false)
  const [giftOpening, setGiftOpening] = useState(false)
  const [giftBurstKey, setGiftBurstKey] = useState(0)
  const [curtainDismissed, setCurtainDismissed] = useState(false)
  const [curtainStarted, setCurtainStarted] = useState(false)
  const [activeChapter, setActiveChapter] = useState('top')
  const [sparkleShower, setSparkleShower] = useState([])
  const [pandaSoundOn, setPandaSoundOn] = useState(true)
  const [pandaTreatSignal, setPandaTreatSignal] = useState(null)

  /* ── Canvas sparkles ── */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const colors = ['#fbbf24', '#f9a8d4', '#e9d5ff', '#ffffff', '#fde68a', '#bae6fd', '#f472b6']
    const particles = Array.from({ length: 80 }, () => ({
      x:    Math.random() * canvas.width,
      y:    Math.random() * canvas.height,
      sz:   Math.random() * 2.4 + 0.4,
      vx:   (Math.random() - 0.5) * 0.24,
      vy:   (Math.random() - 0.5) * 0.24,
      op:   Math.random(),
      opS:  (Math.random() * 0.014 + 0.004) * (Math.random() > 0.5 ? 1 : -1),
      twk:  Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))

    const drawStar = (x, y, size) => {
      ctx.beginPath()
      for (let i = 0; i < 5; i++) {
        const outerA = (i * 4 * Math.PI) / 5 - Math.PI / 2
        const innerA = outerA + Math.PI / 5
        if (i === 0) ctx.moveTo(x + Math.cos(outerA) * size, y + Math.sin(outerA) * size)
        else         ctx.lineTo(x + Math.cos(outerA) * size, y + Math.sin(outerA) * size)
        ctx.lineTo(x + Math.cos(innerA) * size * 0.38, y + Math.sin(innerA) * size * 0.38)
      }
      ctx.closePath()
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const p of particles) {
        p.x += p.vx; p.y += p.vy
        p.op += p.opS; p.twk += 0.04

        if (p.op <= 0) { p.op = 0; p.opS = Math.abs(p.opS) }
        if (p.op >= 1) { p.op = 1; p.opS = -Math.abs(p.opS) }
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        const alpha = p.op * (0.45 + 0.55 * Math.abs(Math.sin(p.twk)))
        ctx.save()
        ctx.globalAlpha = alpha
        ctx.fillStyle = p.color
        ctx.shadowColor = p.color
        ctx.shadowBlur = 10
        drawStar(p.x, p.y, p.sz * 2.5)
        ctx.fill()
        ctx.restore()
      }

      rafRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  /* ── Falling blossoms & golden dust ── */
  useEffect(() => {
    const container = petalsRef.current
    if (!container) return

    const shapeColors = [
      '#f9a8d4', '#fbbf24', '#f472b6', '#fde68a',
      '#e9d5ff', '#bae6fd', '#fda4af',
    ]

    for (let i = 0; i < 28; i++) {
      const el   = document.createElement('div')
      const size = Math.random() * 22 + 9
      const col  = shapeColors[Math.floor(Math.random() * shapeColors.length)]
      const left = Math.random() * 100
      const delay    = Math.random() * 18
      const duration = Math.random() * 12 + 9
      const drift    = (Math.random() - 0.5) * 360
      const rot      = (Math.floor(Math.random() * 3 + 2)) * 360

      const shape = Math.random() > 0.5
        ? '150% 0 150% 0'
        : '50% 50% 50% 50%'

      el.style.cssText = `
        position: absolute;
        left: ${left}%;
        top: -${size + 20}px;
        width: ${size}px;
        height: ${size * (Math.random() * 0.5 + 0.8)}px;
        background: radial-gradient(ellipse, ${col}ee 0%, ${col}44 100%);
        border-radius: ${shape};
        animation: petalFall ${duration}s ${delay}s linear infinite;
        --rot: ${rot}deg;
        --drift: ${drift}px;
        pointer-events: none;
        box-shadow: 0 0 ${size / 2}px ${col}55;
        transform-style: preserve-3d;
      `
      container.appendChild(el)
    }

    return () => { container.innerHTML = '' }
  }, [])

  /* ── Scroll reveal & active chapter tracking ── */
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el))

    const chapterObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveChapter(entry.target.id)
          }
        })
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.01 }
    )
    CHAPTERS.forEach(ch => {
      const node = document.getElementById(ch.id)
      if (node) chapterObserver.observe(node)
    })

    return () => {
      revealObserver.disconnect()
      chapterObserver.disconnect()
    }
  }, [stage])

  /* ── Mount fade-in ── */
  useEffect(() => { const t = setTimeout(() => setReady(true), 80); return () => clearTimeout(t) }, [])

  const clearStageTimers = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
    if (stageTimerRef.current) {
      clearTimeout(stageTimerRef.current)
      stageTimerRef.current = null
    }
  }, [])

  const navigateStage = useCallback((nextStage, hashName) => {
    if (nextStage === 'website') {
      pendingScrollIdRef.current = hashName || 'top'
    }
    stageRef.current = nextStage
    setStage(nextStage)
    if (typeof window !== 'undefined' && hashName) {
      const targetHash = `#${hashName}`
      if (window.location.hash.toLowerCase() !== targetHash.toLowerCase()) {
        window.history.pushState(null, '', targetHash)
      }
    }
  }, [])

  const applyHashNavigation = useCallback((rawHash) => {
    const clean = (rawHash || '').replace(/^#/, '').trim().toLowerCase()
    if (!clean) return false

    const websiteSections = new Set(['top', 'garden', 'wishes', 'memories', 'letter', 'celebrate'])
    const websiteAliases = new Set(['website', 'home', 'story', ...websiteSections])

    if (clean === 'envelope' || clean === 'promise') {
      clearStageTimers()
      setOpeningEnvelope(false)
      setHeartsActive(false)
      stageRef.current = 'promise'
      setStage('promise')
      return true
    }
    if (clean === 'cake') {
      clearStageTimers()
      setCandleBlown(false)
      setCurtainDismissed(false)
      setCurtainStarted(false)
      stageRef.current = 'cake'
      setStage('cake')
      return true
    }
    if (clean === 'cake-open' || clean === 'cake-direct') {
      clearStageTimers()
      setCandleBlown(false)
      setCurtainDismissed(true)
      setCurtainStarted(true)
      stageRef.current = 'cake'
      setStage('cake')
      return true
    }
    if (clean === 'balloon' || clean === 'meadow') {
      clearStageTimers()
      stageRef.current = 'balloon'
      setStage('balloon')
      return true
    }
    if (clean === 'gift' || clean === 'panda' || clean === 'panda-box') {
      clearStageTimers()
      setGiftOpening(false)
      stageRef.current = 'gift'
      setStage('gift')
      return true
    }
    if (websiteAliases.has(clean)) {
      clearStageTimers()
      const sectionTarget = websiteSections.has(clean) ? clean : 'top'
      if (stageRef.current !== 'website') {
        pendingScrollIdRef.current = sectionTarget
        stageRef.current = 'website'
        setStage('website')
      }
      return true
    }
    return false
  }, [clearStageTimers])

  /* ── Keep URL hash & stage synchronized (initial load, address bar edits, back/forward) ── */
  useEffect(() => {
    stageRef.current = stage
  }, [stage])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const initialMatched = applyHashNavigation(window.location.hash)
    if (!initialMatched && !window.location.hash) {
      window.history.replaceState(null, '', '#envelope')
    }

    const onRouteChange = () => {
      applyHashNavigation(window.location.hash)
    }

    window.addEventListener('hashchange', onRouteChange)
    window.addEventListener('popstate', onRouteChange)
    return () => {
      window.removeEventListener('hashchange', onRouteChange)
      window.removeEventListener('popstate', onRouteChange)
    }
  }, [applyHashNavigation])

  /* ── Lock scroll until website stage & scroll to hashed section when entering website ── */
  useEffect(() => {
    document.body.style.overflow = stage === 'website' ? '' : 'hidden'
    if (stage === 'website') {
      const targetId = pendingScrollIdRef.current
      pendingScrollIdRef.current = null
      if (targetId && targetId !== 'top') {
        stageTimerRef.current = setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
        }, 70)
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }
    return () => { document.body.style.overflow = '' }
  }, [stage])

  useEffect(() => {
    return () => clearStageTimers()
  }, [clearStageTimers])

  const handlePromise = () => {
    if (openingEnvelope) return
    setOpeningEnvelope(true)

    openTimerRef.current = setTimeout(() => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const palette = ['#10b981','#34d399','#fbbf24','#a7f3d0','#059669','#f472b6','#fff','#6ee7b7']
      const pieces = Array.from({ length: 72 }, (_, i) => {
        const baseAngle = (i / 72) * Math.PI * 2
        const jitter    = (Math.random() - 0.5) * 0.4
        const angle     = baseAngle + jitter
        const dist      = vw * 0.35 + Math.random() * Math.max(vw, vh) * 0.9
        return {
          id:       i,
          hx:       `${Math.cos(angle) * dist}px`,
          hy:       `${Math.sin(angle) * dist}px`,
          hr:       `${Math.random() * 720 - 360}deg`,
          hs:       Math.random() * 0.7 + 0.2,
          size:     Math.random() * 32 + 14,
          delay:    Math.random() * 0.35,
          duration: Math.random() * 0.6 + 1.1,
          color:    palette[i % palette.length],
          char:     i % 4 === 0 ? '🎋' : i % 4 === 1 ? '💚' : i % 4 === 2 ? '✨' : '🌸',
        }
      })
      setHeartPieces(pieces)
      setHeartsActive(true)

      openTimerRef.current = setTimeout(() => {
        setHeartsActive(false)
        navigateStage('cake', 'cake')
      }, 2200)
    }, 850)
  }

  const handleBlow = () => {
    setCandleBlown(true)
    stageTimerRef.current = setTimeout(() => navigateStage('balloon', 'balloon'), 2600)
  }

  const handleGiftOpen = () => {
    if (giftOpening) return
    setGiftOpening(true)
    setGiftBurstKey((value) => value + 1)
    stageTimerRef.current = setTimeout(() => navigateStage('website', 'top'), 2600)
  }

  const handleSparkleShower = () => {
    const palette = ['#fbbf24', '#f472b6', '#fde68a', '#e9d5ff', '#38bdf8', '#ffffff']
    const icons = ['✨', '🌸', '💖', '🌟', '🎉']
    const burst = Array.from({ length: 34 }, (_, idx) => {
      const angle = (idx / 34) * Math.PI * 2 + (Math.random() - 0.5) * 0.25
      const dist = 90 + Math.random() * 190
      return {
        id: `${Date.now()}-${idx}`,
        cx: `${Math.cos(angle) * dist}px`,
        cy: `${Math.sin(angle) * dist - 30}px`,
        cr: `${Math.round((Math.random() - 0.5) * 420)}deg`,
        color: palette[idx % palette.length],
        icon: icons[idx % icons.length],
        size: `${14 + Math.random() * 14}px`,
      }
    })
    setSparkleShower(burst)
  }

  const handleReplaySurprise = () => {
    clearStageTimers()
    setOpeningEnvelope(false)
    setHeartsActive(false)
    setCandleBlown(false)
    setGiftOpening(false)
    setCurtainDismissed(false)
    setCurtainStarted(false)
    navigateStage('promise', 'envelope')
  }

  const confetti = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const group      = Math.floor(i / 8)
        const posInGroup = i % 8
        const angle      = (posInGroup / 8) * Math.PI * 2 + group * (Math.PI / 12)
        const dist       = 100 + Math.random() * 120
        const palette    = ['#fbbf24', '#f472b6', '#e9d5ff', '#fde68a', '#38bdf8', '#ffffff']
        return {
          cx:    `${Math.cos(angle) * dist}px`,
          cy:    `${Math.sin(angle) * dist}px`,
          cr:    `${Math.random() * 360 - 180}deg`,
          cd:    `${group * 0.8}s`,
          color: palette[i % palette.length],
          size:  `${14 + Math.random() * 10}px`,
          char:  i % 3 === 0 ? '✨' : i % 3 === 1 ? '🌸' : '💖',
        }
      }),
    []
  )

  const orbitFlowers = [
    '#fbbf24', '#f472b6', '#e9d5ff', '#fde68a',
    '#38bdf8', '#fda4af', '#c084fc', '#fb923c',
  ]

  return (
    <>
      {/* ══ STAGE: PROMISE ══ */}
      {stage === 'promise' && (
        <section className={`promise-screen ${openingEnvelope ? 'opened' : ''} ${heartsActive ? 'shattering' : ''}`}>
          <AmbientFloatingHearts />
          <HeartParticles />
          <div className="promise-stars" aria-hidden="true" />
          <div className="promise-aura promise-aura-left" aria-hidden="true" />
          <div className="promise-aura promise-aura-right" aria-hidden="true" />
          <div className={heartsActive ? 'shattering' : ''} style={{ width: '100%', display: 'flex', justifyContent: 'center', zIndex: 10 }}>
            <EnvelopePromise
              openingEnvelope={openingEnvelope}
              onPromise={handlePromise}
            />
          </div>
        </section>
      )}

      {/* Explosion overlay */}
      {heartsActive && stage === 'promise' && (
        <div className="hearts-overlay" aria-hidden="true">
          {heartPieces.map(p => (
            <span key={p.id} className="heart-piece" style={{
              fontSize: `${p.size}px`, color: p.color,
              animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`,
              '--hx': p.hx, '--hy': p.hy, '--hr': p.hr, '--hs': p.hs,
            }}>{p.char}</span>
          ))}
        </div>
      )}

      {/* ══ STAGE: CAKE ══ */}
      {stage === 'cake' && (
        <section className="cake-screen">
          {!curtainDismissed && (
            <RealisticCurtainStage
              onStart={() => setCurtainStarted(true)}
              onFinish={() => setCurtainDismissed(true)}
            />
          )}
          {(curtainStarted || curtainDismissed) && <AmbientFloatingHearts />}
          {(curtainStarted || curtainDismissed) && (
            <div className="cake-stars" aria-hidden="true">
              {CAKE_SPARKLES.map((sparkle) => (
                <span
                  key={`${sparkle.left}-${sparkle.top}`}
                  className="cake-star"
                  style={{
                    left: `${sparkle.left}%`,
                    top: `${sparkle.top}%`,
                    width: `${sparkle.size}px`,
                    height: `${sparkle.size}px`,
                    animationDelay: `${sparkle.delay}s`,
                  }}
                />
              ))}
            </div>
          )}

          <div
            className="cake-stage-shell"
            style={{
              opacity: (curtainStarted || curtainDismissed) ? 1 : 0,
              visibility: (curtainStarted || curtainDismissed) ? 'visible' : 'hidden',
              pointerEvents: (curtainStarted || curtainDismissed) ? 'auto' : 'none',
              transition: 'opacity 0.6s ease',
            }}
          >
            <CakeHeartAnimation
              started={curtainStarted || curtainDismissed}
              scaleMultiplier={1}
              style={{ zIndex: -1 }}
            />
            <div className="cake-header">
              <p className="cake-eyebrow">✨ A Very Special Birthday Celebration ✨</p>
              <h2 className="cake-title">Make a Wish, Gg!</h2>
              <p className="cake-sub">Phoonk maar ke apni wish maango Gg🐼 🌟🎋</p>
            </div>

            <div className="cake-heart-stage">
              <div className="cake-scene-wrap">
                <PandaCakeScene candleBlown={candleBlown} name="Gg🐼🥰" />
              </div>
            </div>

            {!candleBlown ? (
              <button className="blow-btn" onClick={handleBlow}>
                <span>Phoonk Maro Badi Sis 🥰!</span>
              </button>
            ) : (
              <div className="wish-granted">
                <p className="wish-granted-text">🌟 Gg🐼 ki har dua aur wish zaroor poori hogi! 🌟</p>
                <p className="wish-granted-sub">Ek khaas Panda surprise aapke liye aage hai…</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ══ STAGE: BALLOON TO LOTUS ══ */}
      {stage === 'balloon' && (
        <BalloonRoseStage onComplete={() => navigateStage('gift', 'gift')} />
      )}

      {/* ══ STAGE: GIFT BOX ══ */}
      {stage === 'gift' && (
        <BearGiftStage
          open={giftOpening}
          burstKey={giftBurstKey}
          onOpen={handleGiftOpen}
        />
      )}

      {/* Fixed sparkle layer */}
      <canvas ref={canvasRef} className="sparkle-canvas" />
      <div ref={petalsRef} className="petals-layer" />
      {stage === 'website' && <AmbientFloatingHearts fixed zIndex={2} />}

      {stage === 'website' && (
        <nav className="chapter-nav" aria-label="Birthday story sections">
          {CHAPTERS.map((chapter) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={`chapter-pill ${activeChapter === chapter.id ? 'is-active' : ''}`}
            >
              {chapter.label}
            </a>
          ))}
        </nav>
      )}

      <main
        className="page-wrapper"
        style={{ opacity: ready && stage === 'website' ? 1 : 0, transition: 'opacity 1.2s ease' }}
      >
        {/* ══════ HERO: SPLIT GREETING + INTERACTIVE TALKING PANDA ══════ */}
        <section className="hero" id="top">
          <div className="hero-split">
            {/* Left Side: Warm Birthday Greetings & Treat Controls */}
            <div className="hero-greetings">
              <p className="hero-eyebrow">✨ Interactive Storybook Edition for Big Sis ✨</p>

              <h1 className="hero-title">Happy Birthday!</h1>

              <div className="hero-name-row">
                <span className="name-emoji">🌸</span>
                <h2 className="hero-name">My Forever Cutie Panda Gg🐼🥰❤️</h2>
                <span className="name-emoji">✨</span>  
              </div>

              <p className="age-label">
                Ghar ki sabse pyari, sabse strong aur sabse supportive Badi Behen ke liye 💛
              </p>

              <p className="hero-tagline">
                &ldquo;Aapka hona hi hum sabke chehre pe muskaan la deta hai — Happy Birthday Gg!&rdquo;
              </p>

              <div className="hero-toy-bar" role="group" aria-label="Play with Panda">
                <button
                  type="button"
                  className="hero-toy-btn"
                  onClick={() => setPandaTreatSignal({ type: 'pastry', key: Date.now() })}
                >
                  🧁 Feed Pastry
                </button>
                <button
                  type="button"
                  className="hero-toy-btn"
                  onClick={() => setPandaTreatSignal({ type: 'cake', key: Date.now() })}
                >
                  🍰 Give Cake
                </button>
                <button
                  type="button"
                  className={`hero-toy-btn hero-sound-btn ${pandaSoundOn ? 'is-on' : ''}`}
                  onClick={() => setPandaSoundOn((prev) => !prev)}
                  aria-pressed={pandaSoundOn}
                >
                  {pandaSoundOn ? '🔊 Sound On' : '🔇 Muted'}
                </button>
              </div>

              <a href="#garden" className="scroll-btn">
                <span>Scroll the Story</span>
                <span className="scroll-circle">↓</span>
              </a>
            </div>

            {/* Right Side: Full Responsive Interactive Talking Panda */}
            <div className="hero-panda-stage">
              <HeroPandaCompanion
                soundEnabled={pandaSoundOn}
                treatSignal={pandaTreatSignal}
              />
            </div>
          </div>
        </section>

        {/* ══════ SANCTUARY POND ══════ */}
        <SanctuaryPond />

        {/* ══════ WISHES ══════ */}
        <section className="wishes-section" id="wishes">
          <div className="wishes-header reveal">
            <p className="section-tag">💝 Dil Se Nikli Duaayein Badi Sis Ke Liye</p>
            <h2 className="section-heading wishes-heading">
              Jo dil ne maanga, woh sab aapke liye ✨
            </h2>
            <p className="section-sub">
              Har wish ek alag chapter hai jo bhai ne dil se aapke liye likha hai.
            </p>
          </div>

          <div className="wishes-grid">
            {WISHES.map((w, i) => (
              <article
                key={w.num}
                className="wish-card reveal"
                style={{
                  transitionDelay: `${i * 0.08}s`,
                  '--wish-accent': w.accent,
                  '--wish-glow': w.glow,
                }}
              >
                <div className="wish-card-top">
                  <div className="wish-medallion">
                    <span className="wish-icon" aria-hidden="true">{w.icon}</span>
                  </div>
                  <div className="wish-meta">
                    <span className="wish-num">{w.num}</span>
                    <span className="wish-badge">{w.badge}</span>
                  </div>
                </div>
                <h3 className="wish-title">{w.title}</h3>
                <p className="wish-text">{w.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ══════ MEMORIES GALLERY ══════ */}
        <MemoriesGallery photos={PHOTO_MEMORIES} />

        {/* ══════ LETTER ══════ */}
        <section className="letter-section" id="letter">
          <div className="letter-outer reveal">
            <div className="letter-flowers-row">
              {['#f472b6', '#fbbf24', '#c084fc', '#fbbf24', '#f472b6'].map((c, i) => (
                <SmallFlower
                  key={i}
                  width={36}
                  color={c}
                  style={{ animation: `float ${3.5 + i * 0.4}s ease-in-out ${i * 0.3}s infinite` }}
                />
              ))}
            </div>

            <article className="letter-box parchment-sheet">
              <div className="parchment-corner tl" aria-hidden="true">✿</div>
              <div className="parchment-corner tr" aria-hidden="true">✿</div>

              <p className="letter-tag">💌 A Keepsake Message From The Heart</p>
              <h2 className="letter-heading">For My Dearest Badi Sister / Gg🐼 💕</h2>

              <div className="letter-body">
                <p className="letter-dropcap">
                  Aap sirf meri badi behen nahi ho Gg🐼 — aap woh ho jinhone hamesha ek protective
                  shield ki tarah mera khayal rakha hai... Bachpan se leke aaj tak, har mushkil
                  me aapne hamesha sahi raasta dikhaya hai.
                </p>
                <p>
                  Maine hamesha dekha hai ki aap sabka kitna khayal rakhti ho... Ghar ki har ek baat,
                  har ek zaroorat ko bina kahe samajh lena — yeh sirf aap hi kar sakti ho.
                  Aapka patience, aapka pyaar aur aapka care hum sabke liye ek sukoon hai 🐼💛.
                </p>

                <blockquote className="letter-pullquote">
                  &ldquo;Chahe hum kitni bhi nok-jhok karein, kitni bhi taang-khinchayi ho jaye 😅 —
                  par dil me jo izzat aur pyaar aapke liye hai, woh shabdon me bayaan nahi ho sakta.
                  Jab aap kehti ho ki <strong>&lsquo;chinta mat kar, sab theek ho jayega&rsquo;</strong>, toh sach me lagta hai
                  ki koi tension hi nahi hai.&rdquo; ✨
                </blockquote>

                <p>
                  Aur ek baat bolni hai Gg🐼 ji... jaise maine Bhalu ke aane par realize kiya tha ki
                  chhoti behen kitni pyari hoti hai, waise hi har pal yeh ehsaas hota hai ki
                  ek <strong>Badi Behen</strong> ka hona kitna bada ashirwaad hai.
                  Aapke bina humara bachpan aur yeh ghar bilkul adhoora hota.
                </p>
                <p>
                  Aapki har khwahish, har sapna poora ho — bhai hamesha aapke saath hai,
                  har kadam pe aapko support karne ke liye taiyaar 🔥✨.
                </p>
                <p>
                  Bas hamesha aise hi muskurati rehna, tension kam liya karo aur apne chote bhai ko
                  aise hi daantte aur pyaar karte rehna ❤️.
                </p>
                <p className="letter-closing">
                  Happy Birthday to the most amazing Big Sister in the whole universe! 🐼💖
                </p>
              </div>

              <div className="letter-footer-sign">
                <div className="wax-seal" aria-hidden="true">
                  <span className="wax-seal-inner">Gg</span>
                </div>
                <div className="letter-sig">
                  <p>Special day ko khoob enjoy kariyega aur hamesha smile karte rahiye 😊</p>
                  <p className="letter-sig-name">Aapka Chhota Bhai 💕</p>
                </div>
              </div>
            </article>

            <div className="letter-flowers-row">
              {['#fbbf24', '#f472b6', '#fde68a', '#f472b6', '#fbbf24'].map((c, i) => (
                <SmallFlower
                  key={i}
                  width={36}
                  color={c}
                  style={{ animation: `float ${3.5 + i * 0.4}s ease-in-out ${i * 0.4 + 1}s infinite` }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ══════ CELEBRATION FINALE ══════ */}
        <section className="celebration-section" id="celebrate">
          {/* Orbiting champagne & blush floral ring */}
          <div className="celebration-orbit reveal">
            <div className="orbit-center-flower">
              <LotusSVG
                width={106}
                color="#fbbf24"
                centerColor="#fffbeb"
                style={{
                  animation: 'rotateSlowly 22s linear infinite, scaleBreath 4s ease-in-out infinite',
                  filter: 'drop-shadow(0 0 28px rgba(251,191,36,0.55))',
                }}
              />
            </div>
            {orbitFlowers.map((color, i) => (
              <div
                key={i}
                className="orbit-flower"
                style={{ '--od': `${-(i / orbitFlowers.length) * 14}s` }}
              >
                <TinyFlower color={color} size={34} />
              </div>
            ))}
          </div>

          <div className="reveal" style={{ transitionDelay: '0.15s' }}>
            <span className="celebration-crown">👑</span>
            <h2 className="celebration-title">Here&apos;s To Big Sis!</h2>
            <p className="celebration-sub">Ever Wonderful, Radiant &amp; Inspiring 🌟</p>
          </div>

          <p className="celebration-msg reveal" style={{ transitionDelay: '0.3s' }}>
            &ldquo;Yeh aane wala saal aapke liye bohot saari khushiyan, sukoon, acchi health aur unche mukam leke aaye —
            Aap har achi cheez ki haqdaar hain is duniya mein, aur aapka bhai hamesha aapke liye dua karta hai.&rdquo; 💖✨
          </p>

          {/* Interactive finale controls */}
          <div className="finale-actions reveal" style={{ transitionDelay: '0.35s' }}>
            <button type="button" className="finale-btn finale-btn-primary" onClick={handleSparkleShower}>
              ✨ Shower Birthday Sparkles
            </button>
            <button type="button" className="finale-btn finale-btn-ghost" onClick={handleReplaySurprise}>
              🎁 Replay Surprise
            </button>
          </div>

          {/* Warm Champagne & Sakura Rose Ripple Rings */}
          <div className="ripple-rings" style={{ marginTop: '2.5rem' }}>
            <svg className="ripple-center-heart" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="finale-heart-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="55%" stopColor="#f472b6" />
                  <stop offset="100%" stopColor="#e11d48" />
                </linearGradient>
              </defs>
              <path
                d="M 100 158 C 30 125,5 85,5 62 C 5 30,28 12,58 12 C 75 12,88 20,100 38 C 112 20,125 12,142 12 C 172 12,195 30,195 62 C 195 85,170 125,100 158 Z"
                fill="url(#finale-heart-grad)"
              />
            </svg>

            {['#fbbf24', '#f472b6', '#c084fc'].map((color, i) => (
              <svg
                key={i}
                className="ripple-ring"
                style={{ '--rd': `${i * 0.8}s`, '--rc': color }}
                viewBox="0 0 200 180"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 100 158 C 30 125,5 85,5 62 C 5 30,28 12,58 12 C 75 12,88 20,100 38 C 112 20,125 12,142 12 C 172 12,195 30,195 62 C 195 85,170 125,100 158 Z"
                  fill="none"
                  stroke="var(--rc)"
                  strokeWidth="3"
                />
              </svg>
            ))}

            {confetti.map((c, i) => (
              <span
                key={i}
                className="confetti-piece"
                aria-hidden="true"
                style={{
                  '--cx': c.cx, '--cy': c.cy, '--cr': c.cr, '--cd': c.cd,
                  color: c.color,
                  fontSize: c.size,
                }}
              >{c.char}</span>
            ))}

            {sparkleShower.map((item) => (
              <span
                key={item.id}
                className="confetti-piece confetti-piece-burst"
                aria-hidden="true"
                style={{
                  '--cx': item.cx, '--cy': item.cy, '--cr': item.cr,
                  color: item.color,
                  fontSize: item.size,
                }}
              >{item.icon}</span>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1.5rem',
              marginTop: '3rem',
              flexWrap: 'wrap',
            }}
            className="reveal"
          >
            {['#fbbf24', '#f472b6', '#c084fc', '#fde68a', '#38bdf8'].map((c, i) => (
              <LotusSVG
                key={i}
                width={66}
                color={c}
                centerColor="#fffbeb"
                style={{
                  animation: `bloom 1s ease ${i * 0.2}s both,
                             float ${4 + i * 0.5}s ease-in-out ${i * 0.3}s infinite`,
                  filter: `drop-shadow(0 0 14px ${c}88)`,
                }}
              />
            ))}
          </div>
        </section>

        {/* ══════ FOOTER ══════ */}
        <footer className="footer">
          <span className="footer-flowers">🌸 🐼 ✨ 💛 🎂</span>
          <p className="footer-main">&ldquo;Crafted with pure respect, fondest memories, and endless love — for my dearest Gg🐼&rdquo;</p>
          <p className="footer-sub">Happy Birthday, Big Sis (Panda Ji) &nbsp;·&nbsp; Forever &amp; Always</p>
        </footer>
      </main>
    </>
  )
}
