import proofRow from '../assets/testimonials-proof.webp'
import portrait from '../assets/picsection 2.webp'
import useInView from '../hooks/useInView'
import { m } from './units'
import { ALT } from '../seo/content'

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
      style={{ '--u': 'var(--m)' }}
    >
      <div
        className="intro-panel relative overflow-hidden"
        style={{
          borderTopLeftRadius: m(20),
          borderTopRightRadius: m(20),
          padding: `${m(36)} ${m(20)} ${m(40)}`,
        }}
      >
        {/* Hand-lettered line, asymmetric like desktop */}
        <h2
          className="proof-lettering relative z-10 text-left leading-[0.9] text-[#666]"
          style={{ ...enter(0), rotate: '-6deg', paddingLeft: m(8), paddingBlock: m(6) }}
        >
          <span className="sr-only">It worked every single time</span>
          <span aria-hidden="true" className="block" style={{ fontSize: m(24) }}>It worked every</span>
          <span aria-hidden="true" className="block text-[#444]" style={{ fontSize: m(52), marginTop: m(2) }}>Single Time</span>
        </h2>

        <div className="relative" style={{ ...enter(1), marginTop: m(-18), marginRight: m(-20) }}>
          <div
            aria-hidden="true"
            className="absolute rounded-full"
            style={{ left: '16%', bottom: '2%', width: '74%', height: m(34), background: 'radial-gradient(ellipse, #23232360, transparent 69%)' }}
          />
          <img loading="lazy" decoding="async"
            src={portrait}
            alt={ALT.seated}
            className="relative ml-auto block w-[92%] select-none"
            style={{ maxWidth: m(380) }}
          />
          {/* Dotted red connector curve from portrait to copy card */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 64"
            fill="none"
            className="pointer-events-none absolute z-10 overflow-visible"
            style={{ left: m(16), bottom: m(-8), width: m(140), height: m(50) }}
          >
            <path
              d="M150 8 C110 46, 64 20, 14 54"
              stroke={RED}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="0 13"
            />
          </svg>
        </div>

        <article
          className="relative z-10 bg-white text-[#232323]"
          style={{
            ...enter(2),
            marginTop: m(-16),
            marginRight: m(10),
            padding: `${m(22)} ${m(22)} ${m(20)}`,
            borderRadius: m(18),
            rotate: '-2deg',
            boxShadow: `0 ${m(16)} ${m(38)} ${m(2)} rgb(0 0 0 / 16%)`,
          }}
        >
          <img loading="lazy" decoding="async" src={proofRow} alt={ALT.creators} className="block" style={{ height: m(37.2), marginLeft: m(-1.5) }} />
          <p style={{ marginTop: m(14), fontSize: 'var(--fs-body)', lineHeight: 1.35, letterSpacing: '-0.025em' }}>
            Now you just need to plug into the exact landing page system I&rsquo;ve used to help 100+ creators sell their offers, consistently and confidently.
          </p>
          <span aria-hidden="true" className="block" style={{ marginTop: m(14), height: m(2), background: `linear-gradient(90deg, ${RED}, #e57885)` }} />
        </article>

        <div className="flex flex-wrap justify-center" style={{ marginTop: m(24), gap: m(8) }}>
          {PILLS.map((label, i) => (
            <span
              key={label}
              className="glass-pill inline-flex items-center justify-center rounded-full font-bold whitespace-nowrap text-white"
              style={{ ...enter(3 + i), height: m(32), paddingInline: m(12), fontSize: m(10.5), letterSpacing: '-0.02em' }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
