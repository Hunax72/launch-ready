import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import FaqSection from './FaqSection'
import CaseStudyModal from './CaseStudyModal'
import { CASES, caseAt } from './caseStudies'
import LaunchPlanSection from './LaunchPlanSection'
import { PLATE_PIN } from './plate'
import Testimonials from './Testimonials'
import SwapStage from './SwapStage'

const u = (n) => `calc(${n} * var(--u))`
// How far this section reaches up over the one before it (its slanted edge).
const EDGE = '7.5cqw'
const PLATE_PIN_WIDTH = `${(PLATE_PIN / 1920) * 100}cqw`
// Where a card sits, by how many places it is from the centre (either side).
// The ones past the second are out of sight, waiting to slide in.
const PLACES = [
  { x: '0px', turn: 0, look: 'z-3' },
  { x: 'max(24.5*var(--k),161px)', turn: 26, look: 'z-2 opacity-[0.54] blur-[clamp(1.5px,0.24cqw,4.6px)] hover:opacity-100 hover:blur-none' },
  { x: 'max(43*var(--k),290px)', turn: 68, look: 'z-1 opacity-20 blur-[clamp(2px,0.32cqw,6px)] hover:opacity-100 hover:blur-none' },
  { x: 'max(62*var(--k),420px)', turn: 70, look: 'pointer-events-none opacity-0' },
]
// Cards kept mounted on each side, so any click slides rather than pops.
const REACH = 5
const FOCUS_RING = 'focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#a5192a]'
const SITE_LINK = 'truncate text-[length:max(10px,calc(0.62*var(--k)))] underline'

// One card, `offset` places from the centre. The centre one opens the case
// study; any other is a button that brings itself to the centre.
function WorkCard({ study, offset, onCentre, onOpen, centreRef }) {
  const distance = Math.abs(offset)
  const centred = offset === 0
  const { x, turn, look } = PLACES[Math.min(distance, PLACES.length - 1)]
  const side = Math.sign(offset)

  return (
    <article
      className={`relative flex w-[var(--card-width)] flex-col rounded-[var(--card-radius)] bg-white text-left shadow-[0_clamp(8px,calc(1*var(--k)),19px)_clamp(24px,calc(3*var(--k)),58px)_#00000061] transition-[transform,filter,opacity] duration-500 ease-[cubic-bezier(0.3,0.7,0.2,1)] [grid-area:1/1] motion-reduce:transition-none ${look}`}
      style={{ transform: `translateX(calc(${side} * ${x})) perspective(850px) rotateY(${-side * turn}deg)` }}
      aria-hidden={distance > 1 || undefined}
    >
      <div className="relative">
        <img
          className="block aspect-[420/460] h-auto w-full rounded-[var(--card-radius)] object-cover object-top"
          src={study.poster}
          alt=""
          width={860}
          height={945}
          draggable={false}
        />
        {centred && (
          <button
            ref={centreRef}
            className={`group absolute inset-0 cursor-pointer rounded-[var(--card-radius)] ${FOCUS_RING}`}
            type="button"
            onClick={onOpen}
            aria-label={`Preview ${study.project}`}
          >
            <span
              className="absolute top-1/2 left-1/2 grid aspect-square w-[clamp(38px,calc(3.2*var(--k)),62px)] -translate-1/2 place-items-center rounded-full bg-[#0a1c24d1] text-[length:clamp(14px,calc(1.2*var(--k)),23px)] text-white group-hover:bg-[#b81d2c]"
              aria-hidden="true"
            >▶</span>
          </button>
        )}
      </div>
      <div className="grid gap-[0.35em] p-[clamp(12px,calc(1.35*var(--k)),26px)] text-[length:clamp(12px,calc(0.9*var(--k)),17px)] leading-[1.05] tracking-[-0.04em]">
        <p className="font-bold">{study.client}</p>
        <p className="font-extrabold uppercase" style={{ color: study.cardColors[0] }}>
          {study.card.lines[0]}
          <br />
          <span style={{ color: study.cardColors[1] }}>{study.card.lines[1]}</span>
        </p>
        {centred ? (
          <a className={`${SITE_LINK} ${FOCUS_RING}`} style={{ color: study.cardColors[1] }} href={study.card.url}>
            {study.card.url.replace(/^https:\/\/(www\.)?|\/$/g, '')}
          </a>
        ) : (
          <span className={SITE_LINK} style={{ color: study.cardColors[1] }}>
            {study.card.url.replace(/^https:\/\/(www\.)?|\/$/g, '')}
          </span>
        )}
      </div>
      {!centred && (
        <button
          className={`absolute inset-0 cursor-pointer rounded-[var(--card-radius)] ${FOCUS_RING}`}
          type="button"
          onClick={onCentre}
          tabIndex={distance > 1 ? -1 : 0}
          aria-label={`Show ${study.project}`}
        />
      )}
    </article>
  )
}

export default function WorksSection() {
  const dialogRef = useRef(null)
  const openPreview = () => dialogRef.current.showModal()
  // How far the endless carousel has turned; the expanded view follows it.
  const [position, setPosition] = useState(0)
  const move = (by) => setPosition((p) => p + by)
  // A clicked side card's button goes away once it's centred: keep the focus
  // on that card.
  const centreRef = useRef(null)
  const refocus = useRef(false)
  useEffect(() => {
    if (!refocus.current) return
    refocus.current = false
    centreRef.current.focus({ preventScroll: true })
  }, [position])
  // The sticky offset below needs the section's height.
  const sectionRef = useRef(null)
  useLayoutEffect(() => {
    const section = sectionRef.current
    const observer = new ResizeObserver(() => {
      section.style.setProperty('--height', `${section.offsetHeight}px`)
    })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  // While the section is held, a scroll to a focused control (Tab) falls
  // short; each scroll lets more of it go, so try again until it's on screen.
  const revealFocused = ({ target }) => {
    if (target.closest('dialog')) return
    const reveal = (tries) =>
      requestAnimationFrame(() => {
        const { top, bottom } = target.getBoundingClientRect()
        if (!tries || (top >= 0 && bottom <= window.innerHeight)) return
        target.scrollIntoView({ block: 'center' })
        reveal(tries - 1)
      })
    reveal(3)
  }

  return (
    <>
      {/* While the plate list is pinned, this section's slanted edge already
          shows along the bottom of the screen: the section is held there
          (sticky with a negative bottom leaves only its top EDGE on screen)
          until the page reaches its real place. The spacer lets that start
          exactly with the pin. */}
      <div style={{ marginTop: `calc(0px - ${PLATE_PIN_WIDTH} - ${EDGE})` }}>
      <div aria-hidden="true" style={{ height: PLATE_PIN_WIDTH }} />
      {/* Links land here: the section itself may be held away from its place */}
      <div id="work" />
      <section
        ref={sectionRef}
        onFocus={revealFocused}
        style={{
          bottom: `calc(${EDGE} - var(--height, 200vh))`,
          // Nothing above the slant, so the list behind stays clickable
          clipPath: `polygon(0 0, 100% ${EDGE}, 100% 100%, 0 100%)`,
        }}
        className="sticky isolate pt-[clamp(84px,calc(8.2cqw+3.2*var(--k)),259px)] pb-[clamp(24px,calc(2.4*var(--k)),46px)] [--k:min(0.82cqw,1.65svh)] text-center text-[#222]"
        aria-labelledby="work-heading"
      >
        <div
          aria-hidden="true"
          className="works-mesh pointer-events-none absolute inset-x-0 top-0 -bottom-px -z-2 [clip-path:polygon(0_3.9cqw,100%_11.4cqw,100%_100%,0_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-1 h-[3.9cqw] origin-top-left skew-y-[4.29deg] bg-[#080808] shadow-[0_0.45cqw_0.7cqw_#00000052]"
        />
        <header className="px-5">
          <h2 id="work-heading" className="relative inline-block text-[length:clamp(42px,calc(5*var(--k)),96px)] leading-[0.93] font-black tracking-[-0.07em] uppercase">
            <span
              aria-hidden="true"
              className="font-smooth absolute top-[0.4em] left-[-0.87em] -z-1 origin-left [transform:rotate(-13deg)_scaleX(0.72)] text-[length:0.68em] leading-none font-normal tracking-normal whitespace-nowrap text-[#ca8c94] normal-case"
            >take a Look</span>
            Case<br />Studies<span className="text-brand-red-dark">.</span>
          </h2>
          <p className="mt-[1.2em] text-[length:clamp(16px,calc(1.55*var(--k)),30px)] leading-[1.12] tracking-[-0.04em]">
            A little preview of what I&rsquo;ve been creating<br className="hidden sm:inline" />{' '}
            for coaches, consultants, and service-based entrepreneurs.
          </p>
        </header>

        <div
          className="relative grid justify-items-center overflow-clip pt-[clamp(22px,calc(2.4*var(--k)),46px)] pb-[clamp(36px,calc(5.2*var(--k)),100px)] [--card-width:clamp(180px,calc(16.7*var(--k)),360px)] [--card-radius:clamp(16px,calc(1.55*var(--k)),28px)] [mask-image:linear-gradient(to_right,transparent_1%,black_15%,black_85%,transparent_99%)]"
        >
          {Array.from({ length: REACH * 2 + 1 }, (_, i) => {
            const offset = i - REACH
            const at = position + offset
            return (
              // keyed by its place in the endless row, so it slides
              <WorkCard
                key={at}
                study={CASES[caseAt(at)]}
                offset={offset}
                centreRef={centreRef}
                onOpen={openPreview}
                onCentre={() => {
                  refocus.current = true
                  move(offset)
                }}
              />
            )
          })}
        </div>
        <button
          className={`cursor-pointer px-3 py-2 text-[length:clamp(12px,calc(0.9*var(--k)),17px)] tracking-[0.2em] hover:underline ${FOCUS_RING}`}
          type="button"
          onClick={openPreview}
        >Click to preview case study</button>

        <CaseStudyModal dialogRef={dialogRef} position={position} onMove={move} />
      </section>
      </div>

      <LaunchPlanSection />

      <div className="faq-testimonials">
        <div className="faq-gradient" aria-hidden="true" />
        {/* On screens with room, the testimonials take the FAQ's place */}
        <SwapStage
          first={<FaqSection />}
          second={(shown) => (
            <section
              id="success"
              aria-labelledby="testimonials-heading"
              className="testimonials relative z-10 w-full"
            >
              <header className="absolute inset-x-0 text-center text-[#222222]" style={{ top: 'calc(var(--testi-head) * var(--u))' }}>
                <h2
                  id="testimonials-heading"
                  className="relative isolate inline-block font-black uppercase"
                  style={{ fontSize: u(92), lineHeight: 1, letterSpacing: '-0.07em' }}
                >
                  <span
                    aria-hidden="true"
                    className="font-smooth absolute -z-10 font-normal normal-case tracking-normal"
                    style={{ left: u(-124), top: u(-29), fontSize: u(62), color: '#c77f87', transform: 'rotate(-11deg)' }}
                  >
                    testimonials
                  </span>
                  Don&apos;t just take
                  <br />
                  my word for it<span className="text-brand-red-dark">.</span>
                </h2>
                <p style={{ marginTop: u(32), fontSize: u(30), lineHeight: 1.03, letterSpacing: '-0.045em' }}>
                  These are people who were once looking for the same things you are.
                  <br />
                  Take a look at what they have to say.
                </p>
                <div className="testi-proof">
                  {/* Decorative placeholders until the client photos are supplied. */}
                  <span className="testi-avatar" aria-hidden="true" />
                  <span className="testi-avatar" aria-hidden="true" />
                  <span className="testi-avatar" aria-hidden="true" />
                  <span className="testi-proof-count">100+<span className="sr-only"> creators helped</span></span>
                </div>
              </header>
              <Testimonials shown={shown} />
            </section>
          )}
        />
      </div>
    </>
  )
}
