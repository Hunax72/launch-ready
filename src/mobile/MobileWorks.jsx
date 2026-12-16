import { useRef, useState } from 'react'
import CaseStudyModal from '../components/CaseStudyModal'
import { CASES } from '../components/caseStudies'
import useInView from '../hooks/useInView'
import { m } from './units'

/*
 * Phone version of "Case Studies": a swipeable row of cards (the one in the
 * middle is full size, its neighbours are smaller and fainter), and a tap on a
 * card opens the same expanded case-study view as on desktop. The desktop
 * carousel (3D cards with a playing video on the centre one) is built for a
 * mouse and a wide screen, so the cards here show a still instead.
 */
const MARQUEE_TEXT =
  'FUNNELS • SLAAAY • NO HALF-ASSING • BIG LAUNCH • NO CHAOS • JUST STRATEGY • NO GUESSWORK • RESULTS • AUTOMATIONS • DIGITAL MAGIC'
const SLANT = 26 // m: how far the strip drops from its left to its right edge
const FOCUS_RING = 'focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#a5192a]'

export default function MobileWorks() {
  const dialogRef = useRef(null)
  const [position, setPosition] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.15 })

  const open = (index, card) => {
    const dialog = dialogRef.current
    setPosition(index)
    // The pop-up grows out of the tapped card, as on desktop.
    const rect = card.getBoundingClientRect()
    const popupWidth = window.innerWidth - 24
    dialog.style.setProperty('--from-x', `${rect.left + rect.width / 2 - window.innerWidth / 2}px`)
    dialog.style.setProperty('--from-y', `${rect.top + rect.height / 2 - window.innerHeight / 2}px`)
    dialog.style.setProperty('--from-s', Math.max(0.12, Math.min(0.6, rect.width / popupWidth)).toFixed(3))
    dialog.showModal()
  }

  const enter = (step) => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : `translateY(${m(28)})`,
    transition: 'opacity 900ms ease-out, transform 1100ms cubic-bezier(0.16, 1, 0.3, 1)',
    transitionDelay: inView ? `${step * 120}ms` : '0ms',
  })

  return (
    <>
      <div id="work" />
      <section
        ref={ref}
        aria-labelledby="work-heading"
        className="mobile-root relative isolate overflow-hidden bg-[#222] text-center text-[#222222]"
        style={{ '--grid-u': m(1), paddingTop: m(SLANT * 2 + 34), paddingBottom: m(40) }}
      >
        <div
          aria-hidden="true"
          className="works-mesh pointer-events-none absolute inset-x-0 top-0 -bottom-px -z-20"
          style={{ clipPath: `polygon(0 ${m(10)}, 100% ${m(10 + SLANT)}, 100% 100%, 0 100%)` }}
        >
          <div className="works-blobs" />
          <div className="works-grid" />
        </div>
        {/* The slanted marquee strip */}
        <div
          aria-hidden="true"
          className="works-marquee pointer-events-none absolute inset-x-0 top-0 -z-10 origin-top-left bg-[#080808]"
          style={{
            height: m(SLANT),
            transform: `skewY(${(Math.atan(SLANT / 390) * 180) / Math.PI}deg)`,
            fontSize: m(5.44),
            boxShadow: `0 ${m(3)} ${m(6)} #00000052`,
          }}
        >
          {/* The text (not the strip) leans in perspective, like printed tape */}
          <div
            className="works-marquee-tilt"
            style={{ left: m(-174), width: m(564), transformOrigin: `${m(369)} 50%`, transform: `perspective(${m(240)}) rotateY(-12deg) rotateX(35deg) scale(1.15)` }}
          >
            <div className="works-marquee-track">
              {[0, 1, 2, 3].map((copy) => (
                <span key={copy}>
                  {MARQUEE_TEXT}
                  <span className="mx-[0.3em]">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <header style={{ ...enter(0), paddingInline: m(20) }}>
          <h2 id="work-heading" className="relative inline-block leading-[0.93] font-black tracking-[-0.07em] uppercase" style={{ fontSize: m(43) }}>
            <span
              aria-hidden="true"
              className="font-smooth absolute -z-10 origin-left leading-none font-normal tracking-normal whitespace-nowrap text-[#ca8c94] normal-case"
              style={{ top: '0.4em', left: '-0.6em', fontSize: '0.68em', transform: 'rotate(-13deg) scaleX(0.72)' }}
            >
              take a Look
            </span>
            Case
            <br />
            Studies
            <span aria-hidden="true" className="dot-square text-brand-red-dark" />
          </h2>
          <p style={{ marginTop: m(16), fontSize: m(13), lineHeight: 1.15, letterSpacing: '-0.04em' }}>
            A little preview of what I&rsquo;ve been creating for coaches, consultants, and service-based entrepreneurs.
          </p>
        </header>

        <ul
          className="no-scrollbar m-cases flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
          style={{ ...enter(1), marginTop: m(26), padding: `${m(10)} 0 ${m(36)}`, gap: m(14), scrollPaddingInline: '50%' }}
        >
          <li aria-hidden="true" className="shrink-0" style={{ width: `calc(50% - ${m(125 + 14)})`, marginRight: m(-14) }} />
          {CASES.map((study, i) => (
            <li key={i} className="m-case snap-center shrink-0" style={{ width: m(250) }}>
              <CaseCard study={study} onOpen={(card) => open(i, card)} />
            </li>
          ))}
          <li aria-hidden="true" className="shrink-0" style={{ width: `calc(50% - ${m(125 + 14)})`, marginLeft: m(-14) }} />
        </ul>

        <p className="font-semibold tracking-[0.2em]" style={{ ...enter(2), fontSize: m(9.5) }}>
          SWIPE &middot; TAP A CARD TO PREVIEW
        </p>

        <CaseStudyModal dialogRef={dialogRef} position={position} onMove={(by) => setPosition((p) => p + by)} />
      </section>
    </>
  )
}

function CaseCard({ study, onOpen }) {
  const cardRef = useRef(null)
  const still = study.poster ?? study.still
  const url = study.card.url?.replace(/^https?:\/\/|\/$/g, '')
  return (
    <article
      ref={cardRef}
      className="relative flex flex-col overflow-hidden text-left"
      style={{
        aspectRatio: '227 / 350',
        borderRadius: m(19),
        background: `linear-gradient(180deg, #fff0 50%, #fff 80%), linear-gradient(115deg, ${study.cardFrame.join(', ')})`,
        boxShadow: `0 ${m(6)} ${m(24)} #00000061`,
      }}
    >
      <div className="relative z-1" style={{ padding: `${m(3.5)} ${m(3.5)} 0` }}>
        <div className="relative overflow-hidden" style={{ borderRadius: m(16) }}>
          <img
            className="block h-auto w-full object-cover object-top"
            style={{ aspectRatio: '221 / 245' }}
            src={still}
            alt=""
            width={720}
            height={798}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>
      </div>
      <div className="relative z-1 flex min-h-0 flex-1 flex-col" style={{ padding: `${m(22)} ${m(30)} ${m(18)} ${m(20)}` }}>
        <p className="font-semibold text-[#222]" style={{ fontSize: m(11), lineHeight: 1.2, letterSpacing: '-0.03em' }}>{study.client}</p>
        <p
          className="w-fit max-w-full bg-clip-text pr-[0.12em] leading-[0.86] font-semibold tracking-[-0.085em] text-transparent uppercase"
          style={{
            marginTop: m(6),
            fontSize: m(11.5),
            backgroundImage: `linear-gradient(${study.cardColors.length > 2 ? 'to bottom right' : 'to right'}, ${study.cardColors.join(', ')})`,
          }}
        >
          {study.card.lines[0]}
          <br />
          {study.card.lines[1]}
        </p>
        {url && (
          <span className="mt-auto truncate underline" style={{ color: study.cardUrl, fontSize: m(8.5), lineHeight: 1.2, letterSpacing: '-0.02em' }}>
            {url}
          </span>
        )}
      </div>
      <button
        type="button"
        className={`absolute inset-0 z-2 cursor-pointer ${FOCUS_RING}`}
        style={{ borderRadius: m(19) }}
        aria-label={`Preview ${study.project}`}
        onClick={() => onOpen(cardRef.current)}
      />
    </article>
  )
}
