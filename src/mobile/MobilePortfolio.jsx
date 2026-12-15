import { useCallback, useEffect, useRef, useState } from 'react'
import introVideo from '../assets/Jenesia Red - Rebranding(1) Red Bg Intro-2.mp4'
import loopVideo from '../assets/loop-light-seamless.mp4'
import { m } from './units'

/*
 * Phone version of the first screen after the hero: the same video (the intro
 * plays once, then the seamless loop clip takes over) with the copy over it.
 *
 * The video is 16:9 and she sits in its right third, so on a portrait screen
 * it's shown at about two-thirds of the screen's height, shifted so she's in
 * view, bottom-aligned; its dark top edge melts into the section colour and
 * the copy sits in the space above her. The playback logic is the same as
 * PortfolioSection's (see there for why the loop is two clips swapped).
 */

const REVEAL_AT = 1 // second of the intro at which the copy fades in
const BLEND = 0.2 // seconds of blend from the intro into the loop

// The loop clip is the intro with its left 296 of 3840 px cropped off.
const LOOP_LEFT = (296 / 3840) * 100
const LOOP_WIDTH = (3544 / 3840) * 100
const LOOP_FEATHER = (420 / 3544) * 100

const RED = '#d72638'
const TIGHT = '-0.065em'

export default function MobilePortfolio({ active }) {
  const videos = useRef([])
  const switching = useRef(false)
  const current = useRef(0)
  const started = useRef(false)
  const onScreen = useRef(false)
  const resumeWatch = useRef(() => {})
  const sectionRef = useRef(null)
  const [revealed, setRevealed] = useState(false)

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
        setRevealed(true)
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
    first.play().catch(() => setRevealed(true))

    let raf = 0
    const watch = () => {
      if (!onScreen.current) {
        raf = 0
        return
      }
      const v = videos.current[current.current]
      if (current.current === 0 && v.currentTime >= REVEAL_AT) setRevealed(true)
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
    transition: 'opacity 700ms ease-out, transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1)',
    transitionDelay: revealed ? `${step * 110}ms` : '0ms',
  })

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="mobile-root mobile-hero relative h-full w-full overflow-hidden bg-[#2b0a0a] text-white"
      // The frame is as tall as fits under the copy (whose bottom is at ~374 m),
      // with her head just below it; and never narrower than the screen.
      style={{
        '--fh': 'min(66dvh, (100dvh - var(--m) * 374) / 0.83)',
        '--fw': 'calc(var(--fh) * 16 / 9)',
      }}
    >
      {/* The video frame, bottom-aligned, with her at about 58% across the screen */}
      <div
        className="absolute bottom-0"
        style={{
          width: 'var(--fw)',
          height: 'var(--fh)',
          left: 'clamp(calc(100% - var(--fw)), calc(58% - 0.75 * var(--fw)), 0px)',
          maskImage: 'linear-gradient(to bottom, transparent 0, #000 22%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 22%)',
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
      {/* Melts the bottom into the dark band that follows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4]"
        style={{ height: m(70), background: 'linear-gradient(to bottom, transparent, #222)' }}
      />

      <p
        className="pointer-events-none absolute z-10 leading-none whitespace-nowrap"
        style={{ left: m(18), top: m(24), fontSize: m(9.5), letterSpacing: '-0.03em', ...reveal(0) }}
      >
        Funnel Builder &middot; AI Creatives Designer
      </p>

      <div className="absolute inset-x-0 z-10" style={{ top: m(66), paddingInline: m(22) }}>
        <h2 className="leading-none font-normal" style={{ letterSpacing: TIGHT }}>
          <span className="block" style={{ fontSize: m(19), ...reveal(1) }}>
            I make getting your offer
          </span>
          <span className="block" style={{ fontSize: m(19), marginTop: m(3), ...reveal(2) }}>
            <Bold>launch-ready</Bold> a whole
          </span>
          <span className="block" style={{ fontSize: m(19), marginTop: m(5), ...reveal(3) }}>
            <Bold>lot easier</Bold> and the
          </span>
          <span className="block" style={{ fontSize: m(19), marginTop: m(5), ...reveal(4) }}>
            <Bold>spotlight it deserves</Bold>
            <span aria-hidden="true" className="dot-square" style={{ fontSize: m(29) }} />
          </span>
        </h2>

        <p style={{ marginTop: m(18), fontSize: m(12), lineHeight: 1.08, letterSpacing: '-0.035em', ...reveal(5) }}>
          <strong className="font-bold">Done-for-you</strong> funnel and sales page for
          your courses, programs, and digital services.
        </p>

        <div className="flex items-center" style={{ marginTop: m(20), gap: m(20), ...reveal(6) }}>
          <a
            href="#contact"
            className="cta-ring inline-flex shrink-0 items-center justify-center font-extrabold whitespace-nowrap text-white uppercase active:brightness-90"
            style={{
              '--u': m(1.4),
              height: m(39),
              paddingInline: m(16),
              borderRadius: m(9),
              gap: m(6),
              fontSize: m(11),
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
              paddingBottom: m(4),
              borderBottom: `${m(2)} solid #fff`,
              fontSize: m(10),
              lineHeight: 1,
              letterSpacing: '-0.035em',
            }}
          >
            VIEW MY PORTFOLIO
            <Arrow direction="down" />
          </a>
        </div>
      </div>
    </section>
  )
}

function Bold({ children }) {
  return (
    <span className="font-extrabold" style={{ fontSize: '1.5em', color: RED, letterSpacing: '-0.06em' }}>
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
