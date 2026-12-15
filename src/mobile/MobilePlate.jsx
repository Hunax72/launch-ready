import { useState } from 'react'
import useInView from '../hooks/useInView'
import portrait from '../assets/picsection5.webp'
import { m } from './units'

/*
 * Phone version of "Here's everything I'm taking off your plate...": the same
 * four items as an accordion (tap a title to open it; one is open at a time),
 * with her photo at the foot. Desktop pins this section and steps through the
 * items as you scroll; on a phone that would trap the scroll, so it's tap.
 * Open-state styling comes from the shared `.plate-*` rules in index.css.
 */
const ITEMS = [
  {
    title: 'Your On-Call Launch Bestie',
    body: 'Questions at midnight? Need help figuring out the next move? I’m just a message away. Think of me as your go-to launch partner, ready to jump in and help you navigate the process, wherever you are and whenever you need me.',
  },
  {
    title: 'Your Entire Funnel, Built',
    body: 'Sales page, opt-in, checkout, thank-you page and every email in between. I build the whole path from first click to purchase, so each step leads naturally to the next and nothing falls through the cracks.',
  },
  {
    title: 'The Tech Stuff? Handled.',
    body: 'Domains, integrations, payments, automations and testing. I connect it all and make sure it works, so you never have to wrestle with settings or wonder whether that checkout link is broken.',
  },
  {
    title: 'Your Next Move, Already in Sight',
    body: 'Launch day isn’t the finish line. You’ll walk away with a clear plan for what comes next, so you can keep the momentum going long after the doors open.',
  },
]

export default function MobilePlate() {
  const [open, setOpen] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.15 })

  const enter = (step) => ({
    opacity: inView ? 1 : 0,
    transform: `translateY(${inView ? '0px' : m(24)})`,
    transition: 'opacity 700ms ease-out, transform 800ms cubic-bezier(0.2, 0.8, 0.2, 1)',
    transitionDelay: `${step * 110}ms`,
  })

  return (
    <section
      ref={ref}
      id="plate"
      className="plate-stage mobile-root relative overflow-hidden text-white"
      style={{ padding: `${m(56)} ${m(24)} 0` }}
    >
      <h2 className="font-normal" style={enter(0)}>
        <span className="block font-bold" style={{ fontSize: m(30.5), lineHeight: 1.06, letterSpacing: '-0.06em' }}>
          Here&rsquo;s everything
        </span>
        <span
          className="font-smooth block text-brand-red-dark"
          style={{ fontSize: m(30.5), lineHeight: 0.95, marginTop: m(6), rotate: '-3deg', transformOrigin: 'left center' }}
        >
          I&rsquo;m taking off
          <br />
          your plate...
        </span>
      </h2>

      <ol style={{ marginTop: m(34) }}>
        {ITEMS.map((item, i) => {
          const isOpen = open === i
          return (
            <li
              key={item.title}
              className="plate-item"
              data-open={isOpen || undefined}
              style={{ borderTop: i ? '1px solid rgba(255,255,255,0.32)' : undefined, ...enter(1 + i) }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full cursor-pointer items-start text-left"
                style={{ padding: `${m(16)} 0`, gap: m(12) }}
              >
                <span
                  className="shrink-0 font-bold transition-colors duration-300"
                  style={{ width: m(24), paddingTop: m(7), fontSize: m(11), color: isOpen ? '#e0364b' : '#8a8a8a' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className="plate-title relative font-bold"
                  style={{ fontSize: m(21), lineHeight: 1.12, letterSpacing: '-0.02em' }}
                >
                  {/* Red marker stroke behind the open title */}
                  <span
                    aria-hidden="true"
                    className="plate-mark absolute"
                    style={{ left: m(-6), right: m(-6), bottom: '0.06em', height: '0.34em' }}
                  />
                  <span className="relative">{item.title}</span>
                </span>
              </button>
              <div className="plate-body grid">
                <div className="overflow-hidden">
                  <p
                    style={{
                      marginLeft: m(36),
                      paddingBottom: m(20),
                      fontSize: m(13),
                      lineHeight: 1.4,
                      letterSpacing: '-0.015em',
                      color: '#e4e4e4',
                    }}
                  >
                    {item.body}
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="pointer-events-none flex justify-end select-none" style={{ marginTop: m(12), marginRight: m(-24) }}>
        <img src={portrait} alt="Jenesia Red holding a red telephone" className="block" style={{ width: m(250), ...enter(5) }} />
      </div>
    </section>
  )
}
