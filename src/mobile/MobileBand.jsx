import { useState } from 'react'
import useInView from '../hooks/useInView'
import { m } from './units'

/*
 * Phone version of the dark "Launch Ready! is perfect if you:" band: the
 * statements cycle like stories (one progress bar each) in a glass card under
 * the heading. Same entrance classes as desktop (.band-*, see index.css).
 */
const STATEMENTS = [
  'If you’re ready to launch your offer then this is you',
  'You know your stuff, now you need a page that sells it',
  'You’re tired of DIY funnels that don’t convert',
  'You want a launch that looks as good as your offer',
  'You’d rather serve your clients than fight with tech',
]
const SLIDE_MS = 4000
const delay = (ms) => ({ '--d': `${ms}ms` })

export default function MobileBand() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [round, setRound] = useState(0)
  const [wasInView, setWasInView] = useState(inView)
  if (inView !== wasInView) {
    setWasInView(inView)
    if (inView) {
      setIndex(0)
      setRound((r) => r + 1)
    }
  }
  const running = inView && !paused
  const next = () => setIndex((i) => (i + 1) % STATEMENTS.length)

  return (
    <section
      ref={ref}
      id="perfect-fit"
      data-in={inView || undefined}
      className="mobile-root relative w-full overflow-hidden text-white"
      style={{ '--u': 'var(--m)', padding: `${m(72)} ${m(22)} ${m(46)}` }}
    >
      <h2 className="font-normal">
        <span
          className="band-write font-bestie block leading-none whitespace-nowrap text-brand-red"
          style={{ fontSize: 'var(--fs-title)', ...delay(0) }}
        >
          Launch Ready!
        </span>
        <span
          className="band-in block leading-none font-extrabold"
          style={{ marginTop: m(8), fontSize: m(24), letterSpacing: '-0.04em', ...delay(450) }}
        >
          is perfect <em>if you:</em>
        </span>
      </h2>
      <p
        className="band-in leading-tight font-semibold text-white/55"
        style={{ marginTop: m(12), fontSize: 'var(--fs-caption)', letterSpacing: '-0.03em', ...delay(650) }}
      >
        If you&rsquo;re ready to launch your offer, this is your next step
      </p>

      <div
        style={{ marginTop: m(28) }}
        onPointerDown={() => setPaused(true)}
        onPointerUp={() => setPaused(false)}
        onPointerCancel={() => setPaused(false)}
      >
        <div
          className="band-box relative"
          style={{ minHeight: m(116), borderRadius: m(14), ...delay(300) }}
          aria-live="polite"
        >
          {STATEMENTS.map((text, i) => (
            <p
              key={text}
              aria-hidden={i !== index}
              className="absolute inset-0 m-auto flex items-center justify-center text-center font-medium"
              style={{
                width: '86%',
                fontSize: 'var(--fs-h3)',
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                ...(i === index
                  ? {
                      opacity: 1,
                      transform: 'none',
                      transition: 'opacity 500ms ease-out 300ms, transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1) 300ms',
                    }
                  : {
                      opacity: 0,
                      transform: `translateY(${m(i < index ? -12 : 12)})`,
                      transition: 'opacity 300ms ease-in, transform 300ms ease-in',
                    }),
              }}
            >
              {text}
            </p>
          ))}
        </div>

        <div className="flex" style={{ marginTop: m(10), gap: m(6) }}>
          {STATEMENTS.map((text, i) => (
            <button
              key={text}
              type="button"
              aria-label={`Show statement ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className="band-bar relative flex-1 cursor-pointer overflow-hidden rounded-full bg-[#808080]"
              style={{ height: m(5), ...delay(700 + i * 80) }}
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
    </section>
  )
}
