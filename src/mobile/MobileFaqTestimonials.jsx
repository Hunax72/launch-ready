import { useState } from 'react'
import useInView from '../hooks/useInView'
import { m } from './units'
import { TESTIMONIALS } from '../components/testimonialData'

/*
 * Phone versions of the FAQ and the testimonials, on the same pale gradient
 * background as desktop. The FAQ is a plain accordion (the desktop one is a
 * looping wheel of pills that needs a tall held screen); the testimonials are
 * a swipeable row of cards. Questions, placeholder answers and card text match
 * FaqSection.jsx / Testimonials.jsx (keep in step when editing those).
 */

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
const ANSWER = 'Placeholder answer: write the real reply to this question here, in two or three short sentences.'

const TILTS = [-1.6, 1.2, -0.8, 1.8, -1.2]

export default function MobileFaqTestimonials() {
  return (
    <div className="faq-testimonials mobile-root" style={{ '--faq-ink': '#222222' }}>
      <div className="faq-gradient" aria-hidden="true" style={{ zIndex: -1 }} />
      <Faq />
      <Testimonials />
      {/* Eases the pale page into the contact section's grey */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0"
        style={{ height: m(90), background: 'linear-gradient(to bottom, transparent, var(--contact-base))' }}
      />
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState(null)
  const [ref, inView] = useInView({ threshold: 0.1, once: true })

  return (
    <section
      ref={ref}
      id="faq"
      aria-labelledby="faq-heading"
      style={{ padding: `${m(70)} ${m(18)} ${m(34)}`, color: 'var(--faq-ink)' }}
    >
      <header className="text-center">
        <h2
          id="faq-heading"
          className="relative z-0 inline-block font-black uppercase"
          style={{ fontSize: m(35), letterSpacing: '-0.07em', lineHeight: 1 }}
        >
          <span
            aria-hidden="true"
            className="font-smooth absolute -z-10 font-normal tracking-normal normal-case"
            style={{ top: m(-26), left: m(-12), fontSize: m(32), color: '#c77f87', rotate: '-10deg' }}
          >
            questions
          </span>
          Let&apos;s clear
          <br />a few things up<span aria-hidden="true" className="dot-square text-brand-red-dark" />
        </h2>
        <p style={{ marginTop: m(16), fontSize: m(13), letterSpacing: '-0.04em', lineHeight: 1.1 }}>
          I know you&apos;ve got questions. I&apos;ve probably been asked them before, too! Here&apos;s everything you might want to know about working with me.
        </p>
      </header>

      <ul style={{ marginTop: m(28) }} className="flex flex-col" data-in={inView || undefined}>
        {QUESTIONS.map((question, i) => {
          const isOpen = open === i
          return (
            <li
              key={question}
              className="m-faq-item"
              data-open={isOpen || undefined}
              style={{ '--d': `${Math.min(i, 8) * 50}ms`, marginTop: i ? m(10) : 0 }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`m-faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between text-left font-medium"
                style={{ gap: m(12), padding: `${m(15)} ${m(18)}`, fontSize: m(13), lineHeight: 1.25, letterSpacing: '-0.02em' }}
              >
                <span>{question}</span>
                <span aria-hidden="true" className="m-faq-plus shrink-0" />
              </button>
              <div id={`m-faq-${i}`} role="region" className="m-faq-answer grid">
                <div className="overflow-hidden">
                  <p style={{ padding: `0 ${m(18)} ${m(18)}`, fontSize: m(12), lineHeight: 1.5, color: '#444' }}>{ANSWER}</p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Testimonials() {
  const [ref, inView] = useInView({ threshold: 0.15 })

  return (
    <section
      ref={ref}
      id="success"
      aria-labelledby="testimonials-heading"
      className="testimonials-m relative"
      style={{
        padding: `${m(60)} 0 ${m(72)}`,
        color: '#222',
        '--testi-avatar-size': m(34),
        '--u': m(1),
      }}
    >
      <header className="text-center" style={{ paddingInline: m(18) }}>
        <h2
          id="testimonials-heading"
          className="relative isolate inline-block font-black uppercase"
          style={{ fontSize: m(32), lineHeight: 1, letterSpacing: '-0.07em' }}
        >
          <span
            aria-hidden="true"
            className="font-smooth absolute -z-10 font-normal tracking-normal normal-case"
            style={{ left: m(-34), top: m(-26), fontSize: m(27), color: '#c77f87', rotate: '-11deg' }}
          >
            testimonials
          </span>
          Don&apos;t just take
          <br />
          my word for it<span aria-hidden="true" className="dot-square text-brand-red-dark" />
        </h2>
        <p style={{ marginTop: m(16), fontSize: m(13), lineHeight: 1.1, letterSpacing: '-0.045em' }}>
          These are people who were once looking for the same things you are. Take a look at what they have to say.
        </p>
        <div className="testi-proof" style={{ marginTop: m(18) }}>
          <span className="testi-avatar" aria-hidden="true" />
          <span className="testi-avatar" aria-hidden="true" />
          <span className="testi-avatar" aria-hidden="true" />
          <span className="testi-proof-count">100+<span className="sr-only"> creators helped</span></span>
        </div>
      </header>

      <ul
        aria-label="Client testimonials"
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        style={{ marginTop: m(34), padding: `${m(20)} ${m(30)} ${m(24)}`, gap: m(16), scrollPaddingInline: m(30) }}
      >
        {TESTIMONIALS.map((card, i) => (
          <li
            key={card.name}
            className="testi-slot flex snap-center shrink-0"
            data-in={inView || undefined}
            style={{ width: m(300), '--d': `${Math.min(i, 3) * 120}ms` }}
          >
            <figure
              tabIndex={0}
              className="relative flex w-full flex-col bg-white text-[#222]"
              style={{
                padding: `${m(26)} ${m(22)} ${m(20)}`,
                borderRadius: m(14),
                rotate: `${TILTS[i % TILTS.length]}deg`,
                boxShadow: `0 ${m(-12)} ${m(30)} ${m(-8)} rgb(184 25 43 / 28%), 0 ${m(14)} ${m(30)} rgb(0 0 0 / 13%)`,
              }}
            >
              <span
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2"
                style={{ top: m(-9), width: m(84), height: m(20), borderRadius: m(4), background: '#d62236' }}
              />
              <div className="flex items-start justify-between" style={{ gap: m(10) }}>
                <figcaption className="flex items-center" style={{ gap: m(10) }}>
                  <span aria-hidden="true" className="shrink-0 rounded-full bg-white" style={{ padding: m(2), border: `${m(1)} solid #6f6f6f` }}>
                    <img src={card.avatar} alt="" width="120" height="120" loading="lazy" className="block rounded-full object-cover" style={{ width: m(34), height: m(34) }} />
                  </span>
                  <span style={{ lineHeight: 1.25 }}>
                    <strong className="block font-semibold" style={{ fontSize: m(14) }}>{card.name}</strong>
                    <span className="block text-[#777]" style={{ fontSize: m(11) }}>{card.role}</span>
                  </span>
                </figcaption>
                <span aria-label="5 out of 5 stars" style={{ marginTop: m(4), color: '#d62236', fontSize: m(11), letterSpacing: m(1) }}>★★★★★</span>
              </div>
              <blockquote style={{ marginTop: m(14), fontSize: m(13), lineHeight: 1.4, letterSpacing: '-0.01em' }}>
                {card.quote}
              </blockquote>
              <ul className="mt-auto flex flex-wrap" style={{ gap: m(6), paddingTop: m(14) }} aria-label="Services">
                {card.tags.map((tag) => (
                  <li key={tag} className="font-semibold" style={{ padding: `${m(5)} ${m(11)}`, borderRadius: m(99), background: '#f0efee', fontSize: m(10.5) }}>
                    {tag}
                  </li>
                ))}
              </ul>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
