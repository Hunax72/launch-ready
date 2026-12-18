import { useEffect, useRef, useState } from 'react'
import portraitBig from '../assets/picsection3-full.webp'
import portraitKnowMe from '../assets/picsection3.5-full.webp'
import portraitCard from '../assets/picsection4-card.webp'
import yoga from '../assets/cards section 3.5/pic1.webp'
import biggestWhy from '../assets/cards section 3.5/pic2.webp'
import pets from '../assets/cards section 3.5/pic3.webp'
import travel from '../assets/cards section 3.5/pic4.webp'
import yogaBack from '../assets/cards section 3.5/back-yoga.webp'
import whyBack from '../assets/cards section 3.5/back-inspiration-card.webp'
import cityBack from '../assets/cards section 3.5/back-city-of-love-card.webp'
import petsBack from '../assets/cards section 3.5/back-lexy-card.webp'
import useInView from '../hooks/useInView'
import { m } from './units'

/*
 * Phone version of "Funnels Creatives" → "Know me Personally..." → "Let's be
 * honest...". On desktop this is one long pinned scroll animation on a 1920
 * artboard; here it is three stacked scenes in the same order:
 *   1. the light panel with the two intro cards,
 *   2. the "click the cards" scene (tap a card for its story),
 *   3. the dark "Let's be honest..." scene with the photo card and quotes.
 * The copy matches HonestSection.jsx (keep the two in step when editing it).
 */

const RED = '#d72638'

const MOTHERHOOD_STORY =
  "One of my biggest roles and greatest blessings is being a mom to my amazing son, JM, who is autistic. He inspires me to keep growing, work harder, and build a future filled with more opportunities for us. He's a big part of why I show up, keep pushing, and give my best every day."

const PERSONAL_CARDS = [
  {
    image: yoga,
    title: 'Yoga',
    detailTitle: 'Yoga Is My Happy Place',
    description: 'A little movement, a little me-time.',
    story: "I absolutely love yoga! It's one of my favorite ways to slow down, move my body, clear my mind, and reconnect with myself. Between work, motherhood, and everything in between, yoga is my little reminder to pause, breathe, and find my balance.",
    back: yogaBack,
    icon: 'M12 2a2.6 2.6 0 1 0 0 5.2A2.6 2.6 0 0 0 12 2ZM9 9h6l2.5 5 3 2-1.5 2-4-2.5-1.5-3v4l3.5 2a1.5 1.5 0 0 1-.7 2.8h-3.4l2-1.5h-5.8l2 1.5H7.7a1.5 1.5 0 0 1-.7-2.8l3.5-2v-4l-1.5 3-4 2.5-1.5-2 3-2L9 9Z',
    pos: { left: 10, topPct: '56%', width: 112, rotate: -11, front: false },
  },
  {
    image: biggestWhy,
    title: 'My Biggest Why',
    description: 'Mom first, dreamer always.',
    story: MOTHERHOOD_STORY,
    back: whyBack,
    icon: 'M12 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 9c-4.2 0-7 3.6-7 7.1C5 21 8.1 22 12 22s7-1 7-3.9c0-3.5-2.8-7.1-7-7.1Zm0 4c1.9-2 5 .3 2.8 2.7L12 20l-2.8-2.3C7 15.3 10.1 13 12 15Z',
    pos: { left: 14, topPct: '27%', width: 106, rotate: -8, front: false },
  },
  {
    image: travel,
    title: 'City of Love',
    description: 'A local with a love for good food.',
    story:
      "I'm from Iloilo City, the City of Love! But did you know it's also recognized as a UNESCO Creative City of Gastronomy? From La Paz Batchoy to Pancit Molo, this city has a food culture worth celebrating. If you're a foodie or planning to visit, I already have a few local favorites to share!",
    back: cityBack,
    icon: 'M22 4.5c-.6-.9-2-.9-3-.5l-3.6 1.7-7.1-3.1-2.1 1 5.3 4-5.2 2.5-3.7-1.3L1 9.6l4 4.2 1.2.3 7-2.7-.8 7.8 2.2-1 2.9-8.5 3.3-1.8c1.5-.8 1.8-2.4 1.2-3.4Z',
    pos: { right: 8, topPct: '24%', width: 146, rotate: -5, front: true },
  },
  {
    image: pets,
    title: 'Lexy & Katana',
    description: 'My furry little sidekicks.',
    story:
      "Meet Lexy, my half-Persian, half-British Shorthair kitty, and Katana, my adorable Shih Tzu! They're my little bundles of joy, professional attention-seekers, and sometimes the biggest distractions during work hours. Fellow fur parents, you get it!",
    back: petsBack,
    icon: 'M12 11c-2.9 0-3 2.7-5.1 4.3-2.6 2-.8 5.2 1.6 5.2 1.4 0 2.1-.8 3.5-.8s2.1.8 3.5.8c2.4 0 4.2-3.2 1.6-5.2C15 13.7 14.9 11 12 11ZM3 7c1.2-.6 2.7.3 3.4 1.8.8 1.6.5 3.2-.7 3.8s-2.7-.2-3.5-1.8C1.5 9.2 1.8 7.6 3 7Zm5.7-4c1.3-.2 2.5 1.1 2.8 2.9.3 1.8-.4 3.4-1.7 3.6C8.5 9.7 7.2 8.4 7 6.6 6.7 4.8 7.4 3.2 8.7 3Zm6.6 0c1.3.2 2 1.8 1.7 3.6-.2 1.8-1.5 3.1-2.8 2.9-1.3-.2-2-1.8-1.7-3.6.3-1.8 1.5-3.1 2.8-2.9ZM21 7c1.2.6 1.5 2.2.8 3.8-.8 1.6-2.3 2.4-3.5 1.8s-1.5-2.2-.7-3.8C18.3 7.3 19.8 6.4 21 7Z',
    pos: { right: 10, topPct: '57%', width: 110, rotate: 12, front: false },
  },
]

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const lerp = (a, b, t) => a + (b - a) * t
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const easeOut = (t) => 1 - (1 - t) ** 2.2

const INTRO_CARDS = [
  'Hey, I’m Jenesia Red! Your creative partner in making your next big launch a whole lot easier. I work with coaches, course creators, and digital entrepreneurs who have something valuable to share but aren’t always sure how to bring it all together and get it out into the world.',
  'If you’re sitting on an offer but don’t know where to start… If the thought of putting everything together feels like a project of its own… If you just want someone who knows what they’re doing to take one big piece of the process off your plate… You’re in the right place. Let’s turn that offer you’ve been working on into something you’re ready to launch.',
]

// Sharpens (blur-in) once, when it scrolls into view. See `.blur-reveal`.
function Reveal({ as: Tag = 'div', rise = false, delay = 0, className = '', style, children }) {
  const [ref, inView] = useInView({ threshold: 0.35, once: true })
  return (
    <Tag
      ref={ref}
      className={`blur-reveal ${className}`}
      data-shown={inView || undefined}
      data-rise={rise || undefined}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  )
}

export default function MobileHonest() {
  return (
    <div className="mobile-root" style={{ '--u': 'var(--m)' }}>
      {/* Intro fills natural height with extra bottom clearance so HIRE ME stays above Know me Personally */}
      <section style={{ marginTop: '-2px' }}>
        <div
          className="intro-panel relative overflow-hidden"
          style={{ padding: `${m(54)} ${m(20)} ${m(76)}` }}
        >
          <IntroScene />
        </div>
      </section>
      <KnowAndHonest />
    </div>
  )
}

/* 1 ─ "Funnels Creatives" on the light panel */
function IntroScene() {
  return (
    <div>
      <Reveal rise className="relative" style={{ height: m(252) }}>
        <img
          src={portraitBig}
          alt="Portrait of Jenesia Red"
          className="pointer-events-none absolute max-w-none select-none"
          style={{
            width: m(430),
            left: m(98),
            top: m(-10),
            maskImage: 'linear-gradient(to bottom, #000 84%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 84%, transparent 100%)',
          }}
        />
        {/* "Funnels Creatives": the red script leans in over her sleeve */}
        <div
          aria-hidden="true"
          className="font-smooth pointer-events-none absolute select-none"
          style={{
            left: m(14),
            top: m(76),
            padding: `${m(8)} ${m(12)}`,
            lineHeight: 0.98,
            rotate: '-10deg',
            backgroundImage: `linear-gradient(90deg, ${RED}, #f0506a)`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            mixBlendMode: 'multiply',
          }}
        >
          <span className="block" style={{ fontSize: m(40) }}>Funnels</span>
          <span className="block" style={{ fontSize: m(30), marginLeft: m(22), marginTop: m(-2) }}>Creatives</span>
        </div>
        <h2 className="sr-only">Funnels Creatives</h2>
      </Reveal>

      <div className="relative z-10" style={{ marginTop: m(-14) }}>
        {INTRO_CARDS.map((text, i) => (
          <Reveal
            key={i}
            rise
            delay={i * 120}
            className="text-white"
            style={{
              marginTop: i ? m(12) : 0,
              marginLeft: i ? m(18) : 0,
              marginRight: i ? 0 : m(18),
              padding: `${m(16)} ${m(18)}`,
              borderRadius: m(16),
              backgroundColor: '#595959',
              fontSize: m(11.5),
              lineHeight: 1.44,
              letterSpacing: '-0.02em',
              rotate: i ? '1.3deg' : '-1.3deg',
              boxShadow: `0 ${m(10)} ${m(24)} rgb(0 0 0 / 20%)`,
            }}
          >
            <p>{text}</p>
          </Reveal>
        ))}
      </div>

      <div className="flex justify-center" style={{ marginTop: m(28) }}>
        <a
          href="#contact"
          className="cta-ring inline-flex items-center justify-center bg-brand-red font-extrabold whitespace-nowrap text-white uppercase"
          style={{
            '--u': m(1.15),
            height: m(40),
            paddingInline: m(22),
            borderRadius: m(11),
            gap: m(8),
            fontSize: m(12),
            letterSpacing: '-0.02em',
            boxShadow: `0 ${m(8)} ${m(24)} rgba(0,0,0,0.14)`,
          }}
        >
          HIRE ME. LET&apos;S TALK
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" style={{ width: m(16), height: m(16) }}>
            <path d="M3 12h16m-6-7 7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  )
}

/* 2 & 3 ─ "Know me Personally..." morphing into "Let's be honest..." */
function KnowAndHonest() {
  const [open, setOpen] = useState(null)
  const card = PERSONAL_CARDS.find((c) => c.title === open)
  const closeRef = useRef(null)
  const wrapRef = useRef(null)
  const stageRef = useRef(null)
  const glowRef = useRef(null)
  const boxRef = useRef(null)
  const panelRef = useRef(null)
  const portraitRef = useRef(null)
  const knowLayerRef = useRef(null)
  const honestHeadRef = useRef(null)
  const honestQuote1Ref = useRef(null)
  const honestQuote2Ref = useRef(null)
  const honestQuote3Ref = useRef(null)
  const honestSignRef = useRef(null)
  const cardPhotoRef = useRef(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // Drive the desktop-style panel shrink morph directly on DOM refs for 60fps scroll.
  // The original girl (portraitKnowMe) stays in the shrinking white box as its
  // sides/top draw in, then hands over cleanly to picsection4-card.webp at swap.
  useEffect(() => {
    const wrap = wrapRef.current
    const stage = stageRef.current
    if (!wrap || !stage) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0

    const apply = () => {
      frame = 0
      const rect = wrap.getBoundingClientRect()
      const stageRect = stage.getBoundingClientRect()
      const travel = rect.height - stageRect.height
      const p = reduced ? 1 : travel > 0 ? clamp01(-rect.top / travel) : 0
      const shrinkP = clamp01((p - 0.12) / 0.78)
      const e = easeInOut(shrinkP)
      const eTop = easeOut(shrinkP)
      const mPx = stageRect.width / 390
      // Fit the settled "Let's be honest..." composition cleanly within any phone height.
      const hu = Math.min(mPx, stageRect.height / 790)
      const swapped = shrinkP >= 0.92

      // Start panel with a rounded bottom edge well above the music player (~18% from bottom),
      // then shrink into the 1:1 white card positioned like desktop's HonestSection.
      const startBottom = Math.round(stageRect.height * 0.18)
      const cardSize = Math.round(202 * hu)
      const targetInsetX = Math.round((stageRect.width - cardSize) / 2)
      const targetTop = Math.round(142 * hu)
      const targetBottom = Math.round(stageRect.height - (targetTop + cardSize))

      const insetX = Math.round(targetInsetX * e)
      const panelTop = Math.round(targetTop * eTop)
      const boxBottom = Math.round(lerp(startBottom, targetBottom, e))
      const rTop = Math.round(18 * hu * eTop)
      const rBottom = Math.round(lerp(28, 18, e) * (1 - e) + 18 * hu * e)

      // Clip box keeps sides and bottom crisp while allowing her head to rise above panelRef.
      Object.assign(boxRef.current.style, {
        left: `${insetX}px`,
        right: `${insetX}px`,
        top: '0px',
        bottom: `${boxBottom}px`,
        borderRadius: `0 0 ${rBottom}px ${rBottom}px`,
      })

      Object.assign(panelRef.current.style, {
        top: `${panelTop}px`,
        borderRadius: `${rTop}px ${rTop}px ${rBottom}px ${rBottom}px`,
        visibility: swapped ? 'hidden' : 'visible',
        backgroundColor: `color-mix(in srgb, var(--intro-panel-bg), white ${e * 100}%)`,
        // Recess the center bottom behind her opaque suit so Skia subpixel AA never leaks a light hairline.
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 84% 100%, 84% calc(100% - 6px), 16% calc(100% - 6px), 16% 100%, 0 100%)',
      })

      // Anchor the original girl 8px past the bottom clip edge so zero light sliver shows under her.
      // Keep minimum width >= 1.98x stage width so short viewports still cover the recessed clip bounds.
      const initW = Math.max(stageRect.height * 0.92, stageRect.width * 1.98)
      const endW = cardSize * 2.25
      Object.assign(portraitRef.current.style, {
        width: `${Math.round(lerp(initW, endW, e))}px`,
        bottom: '-8px',
        opacity: swapped ? '0' : '1',
      })

      // Crisp 100% opaque hand-over to picsection4-card.webp (clipped 3px at bottom to trim shadow fringe).
      Object.assign(cardPhotoRef.current.style, {
        left: `${targetInsetX}px`,
        top: `${Math.round(targetTop - cardSize * (206 / 518))}px`,
        width: `${cardSize}px`,
        opacity: swapped ? '1' : '0',
        clipPath: `inset(0 0 3px 0 round 0 0 ${Math.round(18 * hu)}px ${Math.round(18 * hu)}px)`,
      })

      if (glowRef.current) glowRef.current.style.opacity = String(e)

      const knowOpacity = clamp01(1 - p / 0.38)
      Object.assign(knowLayerRef.current.style, {
        opacity: String(knowOpacity),
        transform: `translateY(${-16 * mPx * (1 - knowOpacity)}px)`,
        pointerEvents: p > 0.25 ? 'none' : 'auto',
      })

      // Staggered desktop-matched copy reveal: heading, Q1 (left), Q2 (right), Q3 (center), xoxo,jen.
      const headFade = clamp01((p - 0.68) / 0.22)
      const q1Fade = clamp01((p - 0.72) / 0.22)
      const q2Fade = clamp01((p - 0.78) / 0.2)
      const q3Fade = clamp01((p - 0.84) / 0.16)

      if (honestHeadRef.current) {
        honestHeadRef.current.style.top = `${Math.round(52 * hu)}px`
        honestHeadRef.current.style.fontSize = `${38 * hu}px`
        honestHeadRef.current.style.opacity = String(headFade)
        honestHeadRef.current.style.transform = `translateY(${10 * hu * (1 - headFade)}px)`
      }

      if (honestQuote1Ref.current) {
        Object.assign(honestQuote1Ref.current.style, {
          top: `${Math.round(targetTop + cardSize - 10 * hu)}px`,
          left: `${Math.round(14 * mPx)}px`,
          fontSize: `${11.2 * hu}px`,
          opacity: String(q1Fade),
          transform: `translateY(${12 * hu * (1 - q1Fade)}px)`,
        })
      }

      if (honestQuote2Ref.current) {
        Object.assign(honestQuote2Ref.current.style, {
          top: `${Math.round(targetTop + cardSize + 72 * hu)}px`,
          right: `${Math.round(14 * mPx)}px`,
          fontSize: `${11.2 * hu}px`,
          opacity: String(q2Fade),
          transform: `translateY(${12 * hu * (1 - q2Fade)}px)`,
        })
      }

      if (honestQuote3Ref.current) {
        Object.assign(honestQuote3Ref.current.style, {
          top: `${Math.round(targetTop + cardSize + 184 * hu)}px`,
          fontSize: `${12.2 * hu}px`,
          opacity: String(q3Fade),
          transform: `translateY(${12 * hu * (1 - q3Fade)}px)`,
        })
      }

      if (honestSignRef.current) {
        Object.assign(honestSignRef.current.style, {
          top: `${Math.round(targetTop + cardSize + 258 * hu)}px`,
          left: '60%',
          fontSize: `${40 * hu}px`,
          opacity: String(q3Fade),
          transform: `translate(-50%, 0) rotate(-13deg) translateY(${10 * hu * (1 - q3Fade)}px)`,
        })
      }
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply)
    }

    apply()
    window.addEventListener('scroll', onScroll, { capture: true, passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll, { capture: true })
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div id="honest" style={{ marginTop: '-2px' }}>
      {/* Full-viewport sticky morph zone: Know me Personally -> Let's be honest (all desktop copy positions retained) */}
      <div ref={wrapRef} className="relative" style={{ height: `calc(100dvh + ${m(420)})` }}>
        <div ref={stageRef} className="sticky top-0 h-dvh overflow-x-clip">
          {/* Ambient plum/rose glow behind the shrinking panel */}
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: 0,
              backgroundImage:
                'radial-gradient(ellipse 90% 280px at 77% 28%, #88445b, transparent 100%), radial-gradient(ellipse 110% 280px at 23% 24%, #9b5051, transparent 100%)',
              maskImage: 'linear-gradient(to bottom, transparent 0%, #000 18%, #000 84%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 18%, #000 84%, transparent 100%)',
            }}
          />

          {/* "Let's be honest..." heading above the shrunk card */}
          <h2
            ref={honestHeadRef}
            className="font-bestie pointer-events-none absolute inset-x-0 z-20 text-center leading-none font-normal text-white"
            style={{ letterSpacing: '-0.01em', opacity: 0 }}
          >
            Let&rsquo;s be honest...
          </h2>

          {/* Shrinking box: panelRef turns white and shrinks while portraitKnowMe stays inside it */}
          <div
            ref={boxRef}
            className="pointer-events-none absolute z-10 overflow-hidden"
            style={{ left: 0, right: 0, top: 0, bottom: 0 }}
          >
            <div ref={panelRef} className="intro-panel absolute inset-x-0 bottom-0 top-0" />
            <img
              ref={portraitRef}
              src={portraitKnowMe}
              alt="Jenesia Red smiling, hand at her chin"
              className="absolute left-1/2 max-w-none -translate-x-1/2 select-none"
            />
          </div>

          {/* Crisp opaque card photo (white card + rising head baked in), shown at hand-over */}
          <img
            ref={cardPhotoRef}
            src={portraitCard}
            alt="Jenesia Red"
            className="pointer-events-none absolute z-10 max-w-none select-none"
            style={{ opacity: 0 }}
          />

          {/* Staggered quotes retaining desktop line breaks & positions */}
          <blockquote
            ref={honestQuote1Ref}
            className="font-poppins pointer-events-none absolute z-20 text-center whitespace-nowrap text-white"
            style={{
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.7), 0 1px 3px rgba(0, 0, 0, 0.85)',
              opacity: 0,
            }}
          >
            &ldquo;You have the idea. You&rsquo;ve put in
            <br />
            the work to create your offer. But
            <br />
            turning everything into
            <br />
            something you&rsquo;re actually ready
            <br />
            to launch? That&rsquo;s where things
            <br />
            get overwhelming.&rdquo;
          </blockquote>

          <blockquote
            ref={honestQuote2Ref}
            className="font-poppins pointer-events-none absolute z-20 text-center whitespace-nowrap text-white"
            style={{ lineHeight: 1.16, letterSpacing: '-0.03em', opacity: 0 }}
          >
            &ldquo;You have a million things to figure out,
            <br />
            decisions to make, and details to pull
            <br />
            together. And somewhere in between,
            <br />
            you&rsquo;re expected to write, design, and build
            <br />
            a sales page, too.&rdquo;
          </blockquote>

          <blockquote
            ref={honestQuote3Ref}
            className="font-poppins pointer-events-none absolute inset-x-0 z-20 text-center whitespace-nowrap text-white"
            style={{ lineHeight: 1.18, letterSpacing: '-0.03em', opacity: 0 }}
          >
            &ldquo;You don&rsquo;t have to do
            <br />
            it all yourself.
            <br />
            <br />
            That&rsquo;s what Launch Ready
            <br />
            and Me is here for.&rdquo;
          </blockquote>

          <span
            ref={honestSignRef}
            className="font-smooth pointer-events-none absolute z-20 leading-none whitespace-nowrap text-brand-red"
            style={{ opacity: 0 }}
          >
            xoxo,jen
          </span>

          {/* "Know me Personally..." heading + 4 cards layered around the original portrait */}
          <div
            ref={knowLayerRef}
            className="absolute inset-0 z-20 overflow-hidden"
          >
            <Reveal
              rise
              className="relative z-30"
              style={{ marginTop: `clamp(${m(62)}, 8.2dvh, ${m(76)})`, paddingLeft: m(22) }}
            >
              <h2
                className="font-bestie leading-none font-normal whitespace-nowrap"
                style={{ color: '#b3182f', fontSize: m(32), rotate: '-3deg', transformOrigin: 'left center' }}
              >
                Know me Personally...
              </h2>
              <p className="font-bold text-[#202020]" style={{ marginTop: m(6), marginLeft: m(34), fontSize: m(12), rotate: '-1deg' }}>
                Tap the cards
              </p>
            </Reveal>

            {/* 4 personal cards positioned around her just like desktop */}
            {PERSONAL_CARDS.map((c, i) => {
              const { left, right, topPct, width, rotate, front } = c.pos
              return (
                <div
                  key={c.title}
                  className="absolute"
                  style={{
                    left: left != null ? m(left) : undefined,
                    right: right != null ? m(right) : undefined,
                    top: topPct,
                    width: m(width),
                    zIndex: front ? 30 : 15,
                  }}
                >
                  <Reveal rise delay={i * 75}>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`${c.title}: tap to read the story`}
                      onClick={() => setOpen(c.title)}
                      className="m-card block w-full cursor-pointer"
                      style={{ rotate: `${rotate}deg` }}
                    >
                      <img src={c.image} alt="" draggable="false" className="block w-full select-none" />
                    </button>
                  </Reveal>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {card && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={card.detailTitle ?? card.title}
          className="m-story-backdrop fixed inset-0 z-[60] flex items-center justify-center"
          style={{ padding: m(24) }}
          onClick={() => setOpen(null)}
        >
          {card.back ? (
            // A finished design: the picture, with the close button under it
            <div className="w-full" style={{ maxWidth: m(360) }} onClick={(e) => e.stopPropagation()}>
              <img
                src={card.back}
                alt={`${card.detailTitle ?? card.title}: ${card.story}`}
                className="block w-full"
                style={{ filter: 'drop-shadow(0 4px 10px #30101840)' }}
              />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(null)}
                className="block w-full cursor-pointer font-bold text-white"
                style={{ marginTop: m(14), height: m(40), borderRadius: m(11), backgroundColor: '#b3182f', fontSize: 'var(--fs-button)' }}
              >
                Close
              </button>
            </div>
          ) : (
            <article className="m-story w-full" style={{ maxWidth: m(340), padding: `${m(26)} ${m(26)} ${m(22)}`, borderRadius: m(20) }} onClick={(e) => e.stopPropagation()}>
              <header className="flex items-center" style={{ gap: m(14) }}>
                <span className="m-story-icon grid shrink-0 place-items-center rounded-full" style={{ width: m(44), height: m(37) }} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: m(25), height: m(25) }}><path d={card.icon} /></svg>
                </span>
                <div>
                  <h3 className="font-bold" style={{ color: '#b3182f', fontSize: m(15), lineHeight: 1.25 }}>{card.detailTitle ?? card.title}</h3>
                  <p style={{ marginTop: m(3), color: '#717171', fontSize: 'var(--fs-caption)', lineHeight: 1.3 }}>{card.description}</p>
                </div>
              </header>
              <p style={{ marginTop: m(20), fontSize: 'var(--fs-body)', lineHeight: 1.5, color: '#3b3d3e' }}>{card.story}</p>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(null)}
                className="block w-full cursor-pointer font-bold text-white"
                style={{ marginTop: m(22), height: m(40), borderRadius: m(11), backgroundColor: '#b3182f', fontSize: 'var(--fs-button)' }}
              >
                Close
              </button>
            </article>
          )}
        </div>
      )}
    </div>
  )
}
