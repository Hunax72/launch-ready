import { useCallback, useEffect, useRef, useState } from 'react'
import introVideo from '../assets/Jenesia Red - Rebranding(1) Red Bg Intro-2.mp4'
import loopVideo from '../assets/loop-light-seamless.mp4'
import Signature from '../components/Signature'
import { m } from './units'

/*
 * Phone version of the first screen after the hero: the same video (the intro
 * plays once, then the seamless loop clip takes over) with the copy over it.
 *
 * The video is 16:9 and she sits in its right third, so on a portrait screen
 * it's drawn large and shifted so she fills the top, centred; the copy sits
 * along the bottom over a shade, with the desktop's signature running off the
 * edge. The playback logic is the same as PortfolioSection's (see there for why
 * the loop is two clips swapped).
 */

const REVEAL_AT = 0.4 // second of the intro at which the copy fades in
const SIGN_AT = 2.6 // second at which the signature writes itself in
const BLEND = 0.2 // seconds of blend from the intro into the loop

// The loop clip is the intro with its left 296 of 3840 px cropped off.
const LOOP_LEFT = (296 / 3840) * 100
const LOOP_WIDTH = (3544 / 3840) * 100
const LOOP_FEATHER = (420 / 3544) * 100

const RED = '#e3293d'

// She moves across the video during the intro, so the crop follows her:
// [second, where her middle is across the frame]. It ends where the loop is.
const PAN = [[0, 0.52], [2, 0.53], [2.2, 0.65], [2.4, 0.73], [2.6, 0.752]]
const panAt = (t) => {
  const next = PAN.findIndex(([second]) => second > t)
  if (next < 1) return PAN[PAN.length - 1][1]
  const [t0, x0] = PAN[next - 1]
  const [t1, x1] = PAN[next]
  return x0 + ((x1 - x0) * (t - t0)) / (t1 - t0)
}
const TIGHT = '-0.065em'

export default function MobilePortfolio({ active }) {
  const videos = useRef([])
  const switching = useRef(false)
  const current = useRef(0)
  const started = useRef(false)
  const onScreen = useRef(false)
  const resumeWatch = useRef(() => {})
  const sectionRef = useRef(null)
  const frameRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const [signed, setSigned] = useState(false)

  const handoff = useCallback((nextIdx) => {
    if (switching.current) return
    switching.current = true
    const prev = videos.current[current.current]
    const next = videos.current[nextIdx]
    if (next.currentTime !== 0) next.currentTime = 0
    const shown = () =>
      new Promise((resolve) =>
        next.requestVideoFrameCallback ? next.requestVideoFrameCallback(() => resolve()) : resolve(),
      )
    next
      .play()
      .then(shown)
      .then(() => {
        const blend = prev === videos.current[0] ? BLEND : 0
        next.style.transition = `opacity ${blend}s linear`
        next.style.zIndex = '3'
        if (prev !== videos.current[0]) prev.style.zIndex = '2'
        next.style.opacity = '1'
        current.current = nextIdx
        frameRef.current.style.setProperty('--cx', panAt(Infinity))
        setRevealed(true)
        setSigned(true)
        setTimeout(() => {
          prev.pause()
          if (prev !== videos.current[0]) {
            prev.style.transition = 'none'
            prev.style.opacity = '0'
            prev.currentTime = 0
          }
          switching.current = false
        }, blend * 1000 + 30)
      })
      .catch(() => {
        switching.current = false
      })
  }, [])

  useEffect(() => {
    const first = videos.current[0]
    if (!active || !first) return
    started.current = true
    current.current = 0
    first.currentTime = 0
    // If this runs again (e.g. a live reload), take the loop clips off the top
    for (const v of videos.current.slice(1)) {
      v.pause()
      v.style.opacity = '0'
      v.style.zIndex = '0'
    }
    frameRef.current.style.setProperty('--cx', panAt(0))
    first.play().catch(() => {
      setRevealed(true)
      setSigned(true)
    })

    let raf = 0
    const watch = () => {
      if (!onScreen.current) {
        raf = 0
        return
      }
      const v = videos.current[current.current]
      // Set for every clip, so the crop can't be left at an intro position
      frameRef.current.style.setProperty('--cx', panAt(current.current === 0 ? v.currentTime : Infinity))
      if (current.current === 0) {
        if (v.currentTime >= REVEAL_AT) setRevealed(true)
        if (v.currentTime >= SIGN_AT) setSigned(true)
      }
      const lead = current.current === 0 ? BLEND : 1 / 60
      if (v && v.duration && v.currentTime >= v.duration - lead) {
        handoff(current.current === 1 ? 2 : 1)
      }
      raf = requestAnimationFrame(watch)
    }
    raf = requestAnimationFrame(watch)
    resumeWatch.current = () => {
      if (!raf) raf = requestAnimationFrame(watch)
    }
    return () => {
      cancelAnimationFrame(raf)
      resumeWatch.current = () => {}
    }
  }, [active, handoff])

  // The videos only play while the section is on screen and the tab is visible.
  useEffect(() => {
    const section = sectionRef.current
    let intersecting = false
    const apply = () => {
      const on = intersecting && !document.hidden
      if (on === onScreen.current) return
      onScreen.current = on
      if (!started.current) return
      if (on) {
        videos.current[current.current]?.play().catch(() => {})
        resumeWatch.current()
      } else {
        for (const v of videos.current) v?.pause()
      }
    }
    const io = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting
      apply()
    })
    io.observe(section)
    document.addEventListener('visibilitychange', apply)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', apply)
    }
  }, [])

  const handleEnded = (i) => {
    setRevealed(true)
    if (i === current.current) handoff(i === 1 ? 2 : 1)
  }

  const reveal = (step) => ({
    opacity: revealed ? 1 : 0,
    transform: revealed ? 'translateY(0)' : `translateY(${m(16)})`,
    transition: 'opacity 600ms ease-out, transform 650ms cubic-bezier(0.2, 0.8, 0.2, 1)',
    transitionDelay: revealed ? `${step * 75}ms` : '0ms',
  })

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="mobile-root mobile-hero relative h-full w-full overflow-hidden text-white"
      style={{
        backgroundColor: '#8c1b1f',
        // The video frame: big enough to cover the width with her in the middle
        '--fh': 'max(80dvh, 115vw)',
        '--fw': 'calc(var(--fh) * 16 / 9)',
      }}
    >
      {/* The video frame. In it, the top of her head is 16% down and her middle
          75% across (`--cx`, less during the intro): that puts her head near
          the top, centred. */}
      <div
        ref={frameRef}
        className="absolute"
        style={{
          width: 'var(--fw)',
          height: 'var(--fh)',
          left: 'calc(50% - var(--cx, 0.752) * var(--fw))',
          top: 'calc(7% - 0.162 * var(--fh))',
          maskImage: 'linear-gradient(to bottom, #000 78%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent)',
        }}
      >
        {[introVideo, loopVideo, loopVideo].map((src, i) => (
          <video
            key={i}
            ref={(el) => {
              videos.current[i] = el
            }}
            src={src}
            muted
            playsInline
            preload={active || i === 0 ? 'auto' : 'none'}
            onEnded={() => handleEnded(i)}
            onError={() => setRevealed(true)}
            className="absolute max-w-none object-fill"
            style={
              i === 0
                ? { inset: 0, width: '100%', height: '100%', opacity: 1, zIndex: 1 }
                : {
                    top: 0,
                    height: '100%',
                    left: `${LOOP_LEFT}%`,
                    width: `${LOOP_WIDTH}%`,
                    opacity: 0,
                    zIndex: 0,
                    maskImage: `linear-gradient(to right, transparent, #000 ${LOOP_FEATHER}%)`,
                    WebkitMaskImage: `linear-gradient(to right, transparent, #000 ${LOOP_FEATHER}%)`,
                  }
            }
          />
        ))}
      </div>
      {/* Shade behind the copy, lifting back to red under the signature */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4]"
        style={{
          height: m(480),
          background:
            'linear-gradient(to bottom, transparent, rgb(44 6 9 / 0.72) 28%, rgb(44 6 9 / 0.93) 48%, rgb(58 8 12 / 0.95) 76%, #8c1b1f 97%)',
        }}
      />

      <div
        className="absolute inset-x-0 z-10"
        style={{
          bottom: `calc(${m(82)} + env(safe-area-inset-bottom, 0px))`,
          paddingInline: m(22),
          textShadow: '0 2px 16px rgba(18, 3, 5, 0.55)',
        }}
      >
        <h2 className="leading-none font-normal whitespace-nowrap" style={{ fontSize: m(22), letterSpacing: TIGHT }}>
          <span className="block" style={reveal(1)}>
            I make getting your offer
          </span>
          <span className="block" style={{ marginTop: m(5), ...reveal(2) }}>
            <Bold size={m(37)}>Launch-Ready</Bold> a whole
          </span>
          <span className="block" style={{ marginTop: m(1), ...reveal(3) }}>
            <Bold size={m(33)}>lot easier</Bold> and the
          </span>
          <span className="block" style={{ marginTop: m(3), ...reveal(4) }}>
            <Bold size={m(37)}>Spotlight it Deserves</Bold>
          </span>
        </h2>

        <p style={{ marginTop: m(14), fontSize: m(14.5), lineHeight: 1.15, letterSpacing: '-0.04em', ...reveal(5) }}>
          <strong className="font-bold">Done-for-you</strong> funnel and sales page for
          <br />
          your courses, programs, and services.
        </p>

        <div className="flex flex-wrap items-center" style={{ marginTop: m(20), rowGap: m(12), columnGap: m(18), ...reveal(6) }}>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center font-extrabold whitespace-nowrap text-white uppercase active:brightness-90"
            style={{
              height: m(46),
              paddingInline: m(20),
              borderRadius: m(9),
              gap: m(6),
              fontSize: m(14),
              letterSpacing: '-0.02em',
              backgroundColor: RED,
              boxShadow: `0 ${m(8)} ${m(22)} rgba(0,0,0,0.3)`,
            }}
          >
            HIRE ME. LET&apos;S TALK
            <Arrow direction="right" />
          </a>
          <a
            href="#work"
            className="inline-flex items-center font-extrabold whitespace-nowrap uppercase"
            style={{
              gap: m(5),
              paddingBlock: m(7),
              borderBottom: `${m(1)} solid #fff`,
              fontSize: m(14),
              lineHeight: 1,
              letterSpacing: '-0.035em',
            }}
          >
            VIEW MY PORTFOLIO
            <Arrow direction="down" />
          </a>
        </div>
      </div>

      {/* The signature, running off the bottom edge as on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2"
        style={{ bottom: m(-72 * 0.46), width: m(572 * 0.46), height: m(252 * 0.46) }}
      >
        <Signature signed={signed} left={24} top={52} u={(n) => `calc(${n} * ${m(0.46)})`} color="#222222" />
      </div>
    </section>
  )
}

function Bold({ size, children }) {
  return (
    <span className="font-extrabold" style={{ fontSize: size, color: RED, letterSpacing: '-0.06em' }}>
      {children}
    </span>
  )
}

function Arrow({ direction }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: '0.9em', height: '0.9em' }}
    >
      {direction === 'down' ? <path d="M12 4v15m-7-6.5 7 7 7-7" /> : <path d="M4 12h15m-6.5-7 7 7-7 7" />}
    </svg>
  )
}
