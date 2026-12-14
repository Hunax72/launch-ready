import { useEffect, useRef, useState } from 'react'
import useInView from '../hooks/useInView'

/*
 * FAQ: a column of question pills that fades away at the top and bottom and
 * scrolls for the rest. Picking one blurs the column and shows the answer on
 * a glass card; a click anywhere (or Esc) goes back. The featured question's
 * card is already open when the visitor arrives. Colours live in the
 * `.faq-testimonials` rule in index.css. Sized in Canva px (`--u`).
 */
const u = (n) => `calc(${n} * var(--u))`

// TODO(copy): placeholders only. Replace with the real questions and answers.
const QUESTIONS = [
  'What services do you offer?',
  'What platforms do you work with?',
  'Do you currently have room for new projects?',
  'When can you start?',
  'How much does a project cost?',
  'Are you open to working with agencies?',
  'How do you handle client requests and manage your work?',
  'What happens when you’re busy or unavailable?',
  'Which communication tools do you use?',
  'How do I send tasks to you?',
  'How long have you been building funnels?',
  'How far ahead should I prepare before launching?',
  'How long does it take to see results?',
  'Do you offer revisions?',
]
// The question answered on arrival. It is also the one centred in the list, and
// highlighted there until the visitor picks out another.
const FEATURED = QUESTIONS.indexOf('When can you start?')

export default function FaqSection() {
  const [sectionRef, inView] = useInView({ threshold: 0.3 })
  const [open, setOpen] = useState(FEATURED)
  const listRef = useRef(null)
  const backRef = useRef(null)
  const pickedRef = useRef(null)

  // Start with the featured question in the middle of the list (and again if
  // the list changes size).
  useEffect(() => {
    const list = listRef.current
    const item = list.children[FEATURED]
    // offsetTop, so the pills' entrance slide doesn't skew the measurement
    const observer = new ResizeObserver(() => {
      list.scrollTop = item.offsetTop - list.offsetTop + (item.offsetHeight - list.clientHeight) / 2
    })
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  const close = () => {
    setOpen(null)
    // once the list is usable again
    const pill = pickedRef.current ?? listRef.current.children[FEATURED].firstElementChild
    requestAnimationFrame(() => pill.focus({ preventScroll: true }))
  }

  // Only for a card the visitor opened: the one open on arrival must not take
  // focus as the page loads.
  useEffect(() => {
    if (open !== null && pickedRef.current) backRef.current?.focus({ preventScroll: true })
  }, [open])

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="faq relative flex w-full flex-col items-center overflow-hidden"
      data-in={inView || undefined}
      data-open={open !== null || undefined}
      onKeyDown={(e) => e.key === 'Escape' && open !== null && close()}
      style={{ '--u': 'calc(0.8 * 100cqw / 1920)', padding: `${u(90)} 0 ${u(60)}` }}
    >
      <div className="faq-body flex min-h-0 w-full flex-1 flex-col items-center" inert={open !== null}>
        <div className="text-center">
          <h2
            id="faq-heading"
            className="faq-title inline-block font-black uppercase"
            style={{ fontSize: u(115), letterSpacing: '-0.07em', lineHeight: 0.93 }}
          >
            <span aria-hidden="true" className="faq-title-script font-smooth font-normal normal-case tracking-normal">
              questions
            </span>
            Let&apos;s clear
            <br />
            a few things up<span className="text-brand-red-dark">.</span>
          </h2>
          <p style={{ marginTop: u(38), fontSize: u(37), letterSpacing: '-0.045em', lineHeight: 1.02 }}>
            I know you&apos;ve got questions. I&apos;ve probably been asked them before, too!
            <br />
            Here&apos;s everything you might want to know about working with me.
          </p>
        </div>
        <ul
          ref={listRef}
          className="faq-list no-scrollbar flex min-h-0 flex-1 flex-col items-center overflow-y-auto"
          style={{ marginTop: u(40), gap: u(18), padding: `${u(120)} ${u(60)}` }}
        >
          {QUESTIONS.map((question, i) => (
            <li key={question} className="faq-item shrink-0" style={{ '--d': `${Math.min(i, 9) * 60}ms` }}>
              <button
                type="button"
                className="faq-pill"
                data-featured={i === FEATURED || undefined}
                style={{ fontSize: u(27), padding: `${u(16)} ${u(38)}` }}
                onClick={(e) => {
                  pickedRef.current = e.currentTarget
                  setOpen(i)
                }}
              >
                {question}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-label={QUESTIONS[open]}
          className="faq-answer absolute inset-0 flex cursor-pointer flex-col items-center justify-center"
          onClick={close}
        >
          <div className="faq-card text-center" style={{ width: u(1100), padding: `${u(64)} ${u(80)}`, borderRadius: u(30) }}>
            <h3 className="font-bold" style={{ fontSize: u(36), lineHeight: 1.3 }}>{QUESTIONS[open]}</h3>
            <p style={{ marginTop: u(26), fontSize: u(30), lineHeight: 1.55 }}>
              Placeholder answer: write the real reply to this question here, in two or three short sentences.
            </p>
          </div>
          <button
            ref={backRef}
            type="button"
            className="faq-hint absolute cursor-pointer"
            style={{ bottom: u(60), fontSize: u(19) }}
          >
            Click anywhere to go back ›
          </button>
        </div>
      )}
    </section>
  )
}
