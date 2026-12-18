import proofRow from '../assets/testimonials-proof.webp'
import { useState } from 'react'
import useInView from '../hooks/useInView'
import { m } from './units'
import FaqSection from '../components/FaqSection'
import { TESTIMONIALS } from '../components/testimonialData'

/*
 * Phone versions of the FAQ and the testimonials, on the same pale gradient
 * background as desktop. The FAQ is the desktop one (resized in mobile.css);
 * the testimonials are a swipeable row of cards whose lower half is lost in
 * the desktop's blur; a tap lifts a card out of it (desktop does so on hover).
 */

const TILTS = [-1.6, 1.2, -0.8, 1.8, -1.2]

export default function MobileFaqTestimonials() {
  return (
    <div className="faq-testimonials mobile-root" style={{ '--faq-ink': '#222222' }}>
      <div className="faq-gradient" aria-hidden="true" style={{ zIndex: -1 }} />
      <FaqSection />
      <Testimonials />
    </div>
  )
}

function Testimonials() {
  const [ref, inView] = useInView({ threshold: 0.15 })
  const [up, setUp] = useState(null) // the card lifted out of the blur

  return (
    <section
      ref={ref}
      id="success"
      aria-labelledby="testimonials-heading"
      className="testimonials-m relative"
      style={{
        paddingTop: m(60),
        color: '#222',
        '--testi-avatar-size': m(34),
        '--u': m(1),
      }}
    >
      <header className="m-head text-center" style={{ paddingInline: m(18) }}>
        <h2
          id="testimonials-heading"
          className="relative isolate inline-block font-black uppercase"
          style={{ fontSize: 'var(--fs-title)', lineHeight: 1, letterSpacing: '-0.07em' }}
        >
          <span
            aria-hidden="true"
            className="font-smooth absolute -z-10 font-normal tracking-normal normal-case"
            style={{ left: m(-29), top: m(-22), fontSize: 'var(--fs-accent)', color: '#c77f87', rotate: '-11deg' }}
          >
            testimonials
          </span>
          Don&apos;t just take
          <br />
          my word for it<span aria-hidden="true" className="dot-square text-brand-red-dark" />
        </h2>
        <p style={{ marginTop: m(16), fontSize: 'var(--fs-lead)', lineHeight: 1.1, letterSpacing: '-0.045em' }}>
          These are people who were once looking for the same things you are. Take a look at what they have to say.
        </p>
        <div className="testi-proof" style={{ marginTop: m(18) }}>
          <img src={proofRow} alt="100+ creators helped" className="testi-proof-img" />
        </div>
      </header>

      <ul
        aria-label="Client testimonials"
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        // The top padding is the room a card rises into (it overlaps the header)
        style={{ marginTop: m(-70), padding: `${m(110)} ${m(30)} ${m(34)}`, gap: m(16), scrollPaddingInline: m(30) }}
        onScroll={() => up !== null && setUp(null)}
      >
        {TESTIMONIALS.map((card, i) => (
          <li
            key={card.name}
            className="testi-slot m-testi-slot flex snap-center shrink-0"
            data-in={inView || undefined}
            data-up={up === i || undefined}
            style={{ width: m(300), '--d': `${Math.min(i, 3) * 120}ms` }}
          >
            <figure
              tabIndex={0}
              className="m-testi-card relative flex w-full cursor-pointer flex-col bg-white text-[#222]"
              onClick={() => setUp(up === i ? null : i)}
              style={{
                padding: `${m(20)} ${m(18)} ${m(16)}`,
                borderRadius: m(14),
                '--tilt': `${TILTS[i % TILTS.length]}deg`,
                boxShadow: `0 ${m(-12)} ${m(30)} ${m(-8)} rgb(184 25 43 / 28%), 0 ${m(14)} ${m(30)} rgb(0 0 0 / 13%)`,
              }}
            >
              <span
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2"
                style={{ top: m(-8), width: m(70), height: m(16), borderRadius: m(4), background: '#d62236' }}
              />
              <div className="flex items-start justify-between" style={{ gap: m(10) }}>
                <figcaption className="flex items-center" style={{ gap: m(10) }}>
                  <span aria-hidden="true" className="shrink-0 rounded-full bg-white" style={{ padding: m(2), border: `${m(1)} solid #6f6f6f` }}>
                    <img src={card.avatar} alt="" width="120" height="120" loading="lazy" className="block rounded-full object-cover" style={{ width: m(28), height: m(28) }} />
                  </span>
                  <span style={{ lineHeight: 1.25 }}>
                    <strong className="block font-semibold" style={{ fontSize: m(12.5) }}>{card.name}</strong>
                    <span className="block text-[#777]" style={{ fontSize: m(10) }}>{card.role}</span>
                  </span>
                </figcaption>
                <span aria-label="5 out of 5 stars" style={{ marginTop: m(4), color: '#d62236', fontSize: m(10), letterSpacing: m(0.5) }}>★★★★★</span>
              </div>
              <blockquote style={{ marginTop: m(10), fontSize: m(11.5), lineHeight: 1.4, letterSpacing: '-0.01em' }}>
                {card.quote}
              </blockquote>
              <ul className="mt-auto flex flex-wrap" style={{ gap: m(5), paddingTop: m(12) }} aria-label="Services">
                {card.tags.map((tag) => (
                  <li key={tag} className="font-semibold" style={{ padding: `${m(3)} ${m(9)}`, borderRadius: m(99), background: '#f0efee', fontSize: m(9.5) }}>
                    {tag}
                  </li>
                ))}
              </ul>
            </figure>
          </li>
        ))}
      </ul>
      <p className="relative z-11 text-center font-normal tracking-[0.2em] text-[#222222]" style={{ paddingBottom: m(16), fontSize: m(9.5) }}>
        tap a card to read
      </p>
      <div aria-hidden="true" className="testi-fog" style={{ height: m(230) }}>
        <i /><i /><i /><i /><i />
      </div>
    </section>
  )
}
