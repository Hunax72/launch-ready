import { useState } from 'react'
import useInView from '../hooks/useInView'

/*
 * Dark band: "Launch Ready! is perfect if you:" with a box of statements that
 * cycle like stories, one progress bar each. Everything animates in each time
 * the band scrolls into view (the "Launch Ready!" script writes itself on).
 * Laid out on a 1920 × 279 artboard (Canva pixels; `--u` = one pixel).
 */
const u = (n) => `calc(${n} * var(--u))`

// TODO(copy): only the first statement is from the design; 2–5 are drafts.
const STATEMENTS = [
  'If you’re ready to launch your offer then this is you',
  'You know your stuff, now you need a page that sells it',
  'You’re tired of DIY funnels that don’t convert',
  'You want a launch that looks as good as your offer',
  'You’d rather serve your clients than fight with tech',
]
const SLIDE_MS = 4000

// Entrance delay for each piece (ms), as a CSS variable.
const delay = (ms) => ({ '--d': `${ms}ms` })

export default function PerfectFitBand() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  // Each time the band comes back into view, start over from statement 1.
  const [round, setRound] = useState(0)
  const [wasInView, setWasInView] = useState(inView)
  if (inView !== wasInView) {
    setWasInView(inView)
    if (inView) {
      setIndex(0)
      setRound((r) => r + 1)
    }
  }
  const running = inView && !hovered
  const next = () => setIndex((i) => (i + 1) % STATEMENTS.length)

  const tiltCard = ({ currentTarget, pointerType, clientX, clientY }) => {
    if (pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = currentTarget.getBoundingClientRect()
    const x = (clientX - bounds.left) / bounds.width - 0.5
    const y = (clientY - bounds.top) / bounds.height - 0.5
    currentTarget.style.setProperty('--band-tilt-x', `${-y * 14}deg`)
    currentTarget.style.setProperty('--band-tilt-y', `${x * 20}deg`)
  }

  const resetTilt = ({ currentTarget }) => {
    currentTarget.style.removeProperty('--band-tilt-x')
    currentTarget.style.removeProperty('--band-tilt-y')
  }

  return (
    <section
      ref={ref}
      id="perfect-fit"
      data-in={inView || undefined}
      className="relative w-full overflow-hidden text-white"
      onPointerMove={tiltCard}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      style={{
        '--u': 'calc(100cqw / 1920)',
        height: u(279),
      }}
    >
      <div className="absolute inset-0">
      <div className="absolute" style={{ left: u(412), top: u(96), width: u(590), height: u(87) }}>
        <h2 className="absolute top-0 left-0 font-normal">
          <span
            className="band-write font-bestie absolute leading-none whitespace-nowrap text-brand-red"
            style={{ left: u(7), fontSize: u(41), ...delay(0) }}
          >
            Launch Ready!
          </span>
          <span
            className="band-in absolute leading-none font-extrabold whitespace-nowrap"
            style={{
              left: u(296),
              top: u(2.4),
              fontSize: u(37.4),
              letterSpacing: '-0.04em',
              ...delay(450),
            }}
          >
            is perfect <em>if you:</em>
          </span>
        </h2>
        <p
          className="band-in absolute leading-none font-semibold whitespace-nowrap"
          style={{
            top: u(59),
            fontSize: u(23.2),
            letterSpacing: '-0.05em',
            ...delay(650),
          }}
        >
          If you&rsquo;re ready to launch your offer, this is your next step
        </p>
      </div>

      {/* Statement box */}
      <div
        className="band-tilt absolute"
        style={{ left: u(1076), top: u(60), width: u(467) }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          className="band-box relative"
          style={{ height: u(157), borderRadius: u(12), ...delay(300) }}
          aria-live="polite"
        >
          {STATEMENTS.map((text, i) => (
            <p
              key={text}
              aria-hidden={i !== index}
              className="absolute inset-0 m-auto flex items-center justify-center text-center font-medium"
              style={{
                width: u(411),
                fontSize: u(33),
                lineHeight: 0.9,
                letterSpacing: '-0.03em',
                // The old statement blurs out upward, then the new one blurs
                // in from below (they never sit on top of each other).
                ...(i === index
                  ? {
                      opacity: 1,
                      transform: 'none',
                      transition:
                        'opacity 500ms ease-out 300ms, transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1) 300ms',
                    }
                  : {
                      opacity: 0,
                      transform: `translateY(${u(i < index ? -16 : 16)})`,
                      transition:
                        'opacity 300ms ease-in, transform 300ms ease-in',
                    }),
              }}
            >
              {text}
            </p>
          ))}
        </div>

        <div className="flex" style={{ marginTop: u(6), gap: u(5) }}>
          {STATEMENTS.map((text, i) => (
            <button
              key={text}
              type="button"
              aria-label={`Show statement ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className="band-bar relative flex-1 cursor-pointer overflow-hidden rounded-full bg-[#808080]"
              style={{ height: u(5), ...delay(700 + i * 80) }}
            >
              <span
                key={i === index ? `active-${round}-${index}` : 'idle'}
                className="absolute inset-0 origin-left bg-white"
                style={
                  i === index
                    ? {
                        animation: `band-progress ${SLIDE_MS}ms linear forwards`,
                        animationPlayState: running ? 'running' : 'paused',
                      }
                    : { transform: `scaleX(${i < index ? 1 : 0})` }
                }
                onAnimationEnd={i === index ? next : undefined}
              />
            </button>
          ))}
        </div>
      </div>
      </div>
    </section>
  )
}
