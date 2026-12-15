import portrait from '../assets/picsection 2.webp'
import useInView from '../hooks/useInView'
import { m } from './units'

/*
 * Phone version of "It worked every single time": the light panel with the
 * hand-lettered line, her portrait, the white copy card and the proof pills,
 * stacked. The panel carries on into MobileHonest (same colour, no seam).
 */
const RED = '#d72638'
const PILLS = ['8+ Years Tested', '$3M+ Generated Sales', 'High Conversion']

export default function MobileProof() {
  const [ref, inView] = useInView({ threshold: 0.2, once: true })

  const enter = (step) => ({
    opacity: inView ? 1 : 0,
    transform: `translateY(${inView ? '0px' : m(24)})`,
    transition: 'opacity 700ms ease-out, transform 800ms cubic-bezier(0.2, 0.8, 0.2, 1)',
    transitionDelay: `${step * 120}ms`,
  })

  return (
    <section
      ref={ref}
      id="proof"
      className="mobile-root relative"
      style={{ '--u': 'var(--m)', paddingInline: m(8) }}
    >
      <div
        className="intro-panel relative overflow-hidden"
        style={{
          borderTopLeftRadius: m(18),
          borderTopRightRadius: m(18),
          padding: `${m(36)} ${m(16)} ${m(40)}`,
        }}
      >
        {/* Hand-lettered line */}
        <h2
          className="proof-lettering text-center leading-[0.95] text-[#777]"
          style={{ ...enter(0), rotate: '-5deg', paddingBlock: m(10) }}
        >
          <span className="sr-only">It worked every single time</span>
          <span aria-hidden="true" className="block" style={{ fontSize: m(22.5) }}>It worked every</span>
          <span aria-hidden="true" className="block" style={{ fontSize: m(49.5), marginTop: m(2) }}>Single Time</span>
        </h2>

        <div className="relative" style={{ ...enter(1), marginTop: m(-6) }}>
          <div
            aria-hidden="true"
            className="absolute rounded-full"
            style={{ left: '14%', bottom: '2%', width: '76%', height: m(34), background: 'radial-gradient(ellipse, #23232360, transparent 69%)' }}
          />
          <img
            src={portrait}
            alt="Jenesia seated on the floor in a black blazer and burgundy boots"
            className="relative mx-auto block w-full select-none"
            style={{ maxWidth: m(420) }}
          />
        </div>

        <article
          className="relative bg-white text-[#232323]"
          style={{
            ...enter(2),
            marginTop: m(-12),
            padding: `${m(22)} ${m(22)} ${m(20)}`,
            borderRadius: m(18),
            rotate: '-1.2deg',
            boxShadow: `0 ${m(14)} ${m(36)} ${m(2)} rgb(0 0 0 / 16%)`,
          }}
        >
          <div className="flex items-center">
            {['#c9b49a', '#4b5563', '#8a6a52'].map((tone, i) => (
              <span
                key={tone}
                className="block rounded-full"
                style={{
                  width: m(30),
                  height: m(30),
                  marginLeft: i ? m(-8) : 0,
                  background: `radial-gradient(circle at 50% 35%, #f3ddca 0 28%, ${tone} 29%)`,
                  boxShadow: `0 0 0 ${m(2)} #fff`,
                }}
              />
            ))}
            <span
              className="flex items-center justify-center font-bold"
              style={{ marginLeft: m(8), width: m(38), height: m(26), borderRadius: m(6), fontSize: m(10.5), letterSpacing: '-0.03em', color: RED, backgroundColor: '#f1c6ce' }}
            >
              100+
            </span>
          </div>
          <p style={{ marginTop: m(14), fontSize: m(13), lineHeight: 1.3, letterSpacing: '-0.025em' }}>
            Now you just need to plug into the exact landing page system I&rsquo;ve used to help 100+ creators sell their offers, consistently and confidently.
          </p>
          <span aria-hidden="true" className="block" style={{ marginTop: m(14), height: m(2), background: `linear-gradient(90deg, ${RED}, #e57885)` }} />
        </article>

        <div className="flex flex-wrap justify-center" style={{ marginTop: m(26), gap: m(10) }}>
          {PILLS.map((label, i) => (
            <span
              key={label}
              className="glass-pill inline-flex items-center justify-center rounded-full font-bold whitespace-nowrap text-white"
              style={{ ...enter(3 + i), height: m(36), paddingInline: m(14), fontSize: m(11), letterSpacing: '-0.02em' }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
