import portrait from '../assets/picsection 2.webp'
import useInView from '../hooks/useInView'
import { PANEL } from './panel'

/*
 * "It worked every single time": a white panel on the dark page with a
 * tilted copy card, a dotted line leading to the portrait, and three proof
 * pills. Laid out on a 1920 × 1080 artboard (Canva pixels; `--u` = one pixel).
 */
const u = (n) => `calc(${n} * var(--u))`
const RED = '#d72638'

// Dotted line from the card to the portrait, traced from the design.
const LINE = [
  [770, 646], [814, 725], [861, 748], [894, 748], [928, 728], [967, 706],
  [990, 707], [1020, 715], [1080, 744], [1138, 761], [1174, 758], [1216, 730],
]

const PILLS = [
  { label: '8+ Years Tested', left: 1036, width: 225 },
  { label: '$3M+ Generated Sales', left: 1271.5, width: 284.5 },
  { label: 'High Conversion', left: 1565, width: 225.5 },
]

// Catmull-Rom → cubic Bézier, for a smooth curve through the traced points.
function smoothPath(points) {
  let d = `M${points[0][0]} ${points[0][1]}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    d += `C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`
  }
  return d
}
const LINE_PATH = smoothPath(LINE)

export default function ProofSection() {
  const [ref, inView] = useInView({ threshold: 0.35, once: true })

  const tiltCard = (event) => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const section = event.currentTarget
    const bounds = section.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    section.style.setProperty('--proof-tilt-x', `${-y * 4.8}deg`)
    section.style.setProperty('--proof-tilt-y', `${x * 9}deg`)
  }

  const resetTilt = ({ currentTarget }) => {
    currentTarget.style.removeProperty('--proof-tilt-x')
    currentTarget.style.removeProperty('--proof-tilt-y')
  }

  // Staggered entrance by step.
  const enter = (step, extra = '') => ({
    opacity: inView ? 1 : 0,
    transform: `${extra} translateY(${inView ? '0px' : u(30)})`.trim(),
    transition:
      'opacity 700ms ease-out, transform 800ms cubic-bezier(0.2, 0.8, 0.2, 1)',
    transitionDelay: `${step * 120}ms`,
  })

  return (
    <section
      ref={ref}
      id="proof"
      className="relative w-full"
      onPointerMove={tiltCard}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      style={{ '--u': 'calc(100cqw / 1920)', height: u(1000) }}
    >
      {/* HonestSection's gradient mesh, fading out upward from its top edge:
          only the strips beside the panel show */}
      <div
        aria-hidden="true"
        className="honest-mesh-lead pointer-events-none absolute inset-x-0 bottom-0"
        style={{ height: u(600) }}
      />

      {/* The panel continues into HonestSection */}
      <div
        className="intro-panel absolute"
        style={{
          left: u(PANEL.left),
          right: u(PANEL.right),
          top: u(27),
          // HonestSection's shrinking panel overlaps this edge (no seam)
          bottom: -1,
          borderTopLeftRadius: u(PANEL.radius),
          borderTopRightRadius: u(PANEL.radius),
        }}
      />

      <div className="absolute inset-0" style={enter(1)}>
        <div
          aria-hidden="true"
          className="absolute rounded-full"
          style={{ left: u(1130), top: u(820), width: u(620), height: u(112), background: 'radial-gradient(ellipse, #23232360, transparent 69%)' }}
        />
        <img
          src={portrait}
          alt="Jenesia seated on the floor in a black blazer and burgundy boots"
          className="absolute max-w-none select-none"
          style={{ left: u(917), top: u(218), width: u(1000) }}
        />
        <svg
          role="img"
          aria-label="It worked every single time"
          viewBox="0 0 1920 1080"
          className="proof-lettering pointer-events-none absolute inset-0 w-full select-none"
          style={{ height: u(1080) }}
          fill="#777"
        >
          <defs>
            <path id="proof-lettering-start" d="M1080 699 C1135 731 1198 686 1248 628" />
            <path id="proof-lettering-every" d="M1265 623 Q1293 546 1334 467" />
            <path id="proof-lettering-single" d="M1321 446 Q1381 329 1461 266" />
            <path id="proof-lettering-time" d="M1445 268 Q1529 219 1626 236" />
          </defs>
          <text fontSize="50" textLength="174" lengthAdjust="spacingAndGlyphs"><textPath href="#proof-lettering-start">It worked</textPath></text>
          <text fontSize="65" textLength="153" lengthAdjust="spacingAndGlyphs"><textPath href="#proof-lettering-every">every</textPath></text>
          <text fontSize="84" textLength="196" lengthAdjust="spacingAndGlyphs"><textPath href="#proof-lettering-single">Single</textPath></text>
          <text fontSize="88" textLength="166" lengthAdjust="spacingAndGlyphs"><textPath href="#proof-lettering-time">Time</textPath></text>
        </svg>
      </div>

      {/* Dotted connector, drawn on when the section comes into view */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 w-full"
        style={{ height: u(1080) }}
        data-drawn={inView || undefined}
      >
        <defs>
          <linearGradient id="proof-line" gradientUnits="userSpaceOnUse" x1="770" y1="0" x2="1216" y2="0">
            <stop offset="0" stopColor="#c8192c" />
            <stop offset="0.35" stopColor="#6e0c16" />
            <stop offset="0.6" stopColor="#1c1c1c" />
            <stop offset="0.82" stopColor="#1c1c1c" />
            <stop offset="1" stopColor="#1c1c1c" stopOpacity="0.15" />
          </linearGradient>
          <mask id="proof-line-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
            <path
              d={LINE_PATH}
              pathLength="1"
              className="draw-on"
              fill="none"
              stroke="#fff"
              strokeWidth="12"
              strokeLinecap="round"
              style={{ '--draw-dur': '1.4s', '--draw-delay': '0.5s' }}
            />
          </mask>
        </defs>
        <path
          d={LINE_PATH}
          fill="none"
          stroke="url(#proof-line)"
          strokeWidth="3.2"
          strokeDasharray="7 6"
          mask="url(#proof-line-mask)"
        />
      </svg>

      <div className="absolute" style={{ left: u(234), top: u(429), ...enter(0) }}>
        <article
          className="proof-perspective-card bg-white text-[#232323]"
          style={{
            width: u(648),
            padding: `${u(40)} ${u(38)} ${u(35)}`,
            borderRadius: u(24),
          }}
        >
          {/* Avatars + 100+ badge */}
          <div className="flex items-center">
            {['#c9b49a', '#4b5563', '#8a6a52'].map((tone, i) => (
              <span
                key={tone}
                className="block rounded-full"
                style={{
                  width: u(39),
                  height: u(39),
                  marginLeft: i ? u(-10.25) : 0,
                  background: `radial-gradient(circle at 50% 35%, #f3ddca 0 28%, ${tone} 29%)`,
                  boxShadow: `0 0 0 ${u(2)} #fff`,
                }}
              />
            ))}
            <span
              className="flex items-center justify-center font-bold"
              style={{
                marginLeft: u(10),
                width: u(40),
                height: u(32),
                borderRadius: u(7),
                fontSize: u(15),
                letterSpacing: '-0.03em',
                color: RED,
                backgroundColor: '#f1c6ce',
              }}
            >
              100+
            </span>
          </div>

          <p style={{ marginTop: u(24), fontSize: u(22.5), lineHeight: 1.26, letterSpacing: '-0.03em' }}>
            Now you just need to plug into the exact landing page<br />
            system I&rsquo;ve used to help 100+ creators sell their offers,<br />
            consistently and confidently.
          </p>

          <span
            aria-hidden="true"
            className="block"
            style={{
              marginTop: u(17),
              height: u(2),
              background: `linear-gradient(90deg, ${RED}, #e57885)`,
            }}
          />
        </article>
      </div>

      {/* Proof pills: frosted glass, lift and shine on hover */}
      {PILLS.map((pill, i) => (
        <span
          key={pill.label}
          className="absolute z-10"
          style={{
            left: u(pill.left),
            top: u(907.8),
            width: u(pill.width),
            height: u(43.6),
            ...enter(3 + i),
          }}
        >
          <span
            className="glass-pill flex h-full w-full items-center justify-center rounded-full font-bold whitespace-nowrap text-white"
            style={{ fontSize: u(21.9), letterSpacing: '-0.03em' }}
          >
            {pill.label}
          </span>
        </span>
      ))}
    </section>
  )
}
