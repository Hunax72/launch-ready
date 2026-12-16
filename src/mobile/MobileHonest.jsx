import { useEffect, useRef, useState } from 'react'
import portraitBig from '../assets/picsection3-full.webp'
import portraitKnowMe from '../assets/picsection3.5-full.webp'
import portraitCard from '../assets/picsection4.webp'
import yoga from '../assets/cards section 3.5/pic1.webp'
import biggestWhy from '../assets/cards section 3.5/pic2.webp'
import pets from '../assets/cards section 3.5/pic3.webp'
import travel from '../assets/cards section 3.5/pic4.webp'
import yogaBack from '../assets/cards section 3.5/back-yoga.webp'
import cityBack from '../assets/cards section 3.5/back-city-of-love.webp'
import petsBack from '../assets/cards section 3.5/back-lexy.webp'
import useInView from '../hooks/useInView'
import { m } from './units'

/*
 * Phone version of "Funnels Creatives" → "Know me Personally..." → "Let's be
 * honest...". On desktop this is one long pinned scroll animation on a 1920
 * artboard; here it is three stacked scenes in the same order:
 *   1. the light panel with the two intro cards,
 *   2. the "click the cards" scene (tap a card for its story),
 *   3. the dark "Let's be honest..." scene with the photo card and quotes.
 * The copy matches HonestSection.jsx (keep the two in step when editing it).
 */

const RED = '#d72638'

const MOTHERHOOD_STORY =
  "One of my biggest roles and greatest blessings is being a mom to my amazing son, JM, who is autistic. He inspires me to keep growing, work harder, and build a future filled with more opportunities for us. He's a big part of why I show up, keep pushing, and give my best every day."

const PERSONAL_CARDS = [
  {
    image: yoga,
    title: 'Yoga',
    detailTitle: 'Yoga Is My Happy Place',
    description: 'A little movement, a little me-time.',
    story: "I absolutely love yoga! It's one of my favorite ways to slow down, move my body, clear my mind, and reconnect with myself. Between work, motherhood, and everything in between, yoga is my little reminder to pause, breathe, and find my balance.",
    back: yogaBack,
    icon: 'M12 2a2.6 2.6 0 1 0 0 5.2A2.6 2.6 0 0 0 12 2ZM9 9h6l2.5 5 3 2-1.5 2-4-2.5-1.5-3v4l3.5 2a1.5 1.5 0 0 1-.7 2.8h-3.4l2-1.5h-5.8l2 1.5H7.7a1.5 1.5 0 0 1-.7-2.8l3.5-2v-4l-1.5 3-4 2.5-1.5-2 3-2L9 9Z',
    rotate: -3,
  },
  {
    image: biggestWhy,
    title: 'My Biggest Why',
    description: 'Mom first, dreamer always.',
    story: MOTHERHOOD_STORY,
    icon: 'M12 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 9c-4.2 0-7 3.6-7 7.1C5 21 8.1 22 12 22s7-1 7-3.9c0-3.5-2.8-7.1-7-7.1Zm0 4c1.9-2 5 .3 2.8 2.7L12 20l-2.8-2.3C7 15.3 10.1 13 12 15Z',
    rotate: 2.5,
  },
  {
    image: travel,
    title: 'City of Love',
    description: 'A local with a love for good food.',
    story:
      "I'm from Iloilo City, the City of Love! But did you know it's also recognized as a UNESCO Creative City of Gastronomy? From La Paz Batchoy to Pancit Molo, this city has a food culture worth celebrating. If you're a foodie or planning to visit, I already have a few local favorites to share!",
    back: cityBack,
    icon: 'M22 4.5c-.6-.9-2-.9-3-.5l-3.6 1.7-7.1-3.1-2.1 1 5.3 4-5.2 2.5-3.7-1.3L1 9.6l4 4.2 1.2.3 7-2.7-.8 7.8 2.2-1 2.9-8.5 3.3-1.8c1.5-.8 1.8-2.4 1.2-3.4Z',
    rotate: 3,
  },
  {
    image: pets,
    title: 'Lexy & Katana',
    description: 'My furry little sidekicks.',
    story:
      "Meet Lexy, my half-Persian, half-British Shorthair kitty, and Katana, my adorable Shih Tzu! They're my little bundles of joy, professional attention-seekers, and sometimes the biggest distractions during work hours. Fellow fur parents, you get it!",
    back: petsBack,
    icon: 'M12 11c-2.9 0-3 2.7-5.1 4.3-2.6 2-.8 5.2 1.6 5.2 1.4 0 2.1-.8 3.5-.8s2.1.8 3.5.8c2.4 0 4.2-3.2 1.6-5.2C15 13.7 14.9 11 12 11ZM3 7c1.2-.6 2.7.3 3.4 1.8.8 1.6.5 3.2-.7 3.8s-2.7-.2-3.5-1.8C1.5 9.2 1.8 7.6 3 7Zm5.7-4c1.3-.2 2.5 1.1 2.8 2.9.3 1.8-.4 3.4-1.7 3.6C8.5 9.7 7.2 8.4 7 6.6 6.7 4.8 7.4 3.2 8.7 3Zm6.6 0c1.3.2 2 1.8 1.7 3.6-.2 1.8-1.5 3.1-2.8 2.9-1.3-.2-2-1.8-1.7-3.6.3-1.8 1.5-3.1 2.8-2.9ZM21 7c1.2.6 1.5 2.2.8 3.8-.8 1.6-2.3 2.4-3.5 1.8s-1.5-2.2-.7-3.8C18.3 7.3 19.8 6.4 21 7Z',
    rotate: -2.5,
  },
]

const INTRO_CARDS = [
  'Hey, I’m Jenesia Red! Your creative partner in making your next big launch a whole lot easier. I work with coaches, course creators, and digital entrepreneurs who have something valuable to share but aren’t always sure how to bring it all together and get it out into the world.',
  'If you’re sitting on an offer but don’t know where to start… If the thought of putting everything together feels like a project of its own… If you just want someone who knows what they’re doing to take one big piece of the process off your plate… You’re in the right place. Let’s turn that offer you’ve been working on into something you’re ready to launch.',
]

// Sharpens (blur-in) once, when it scrolls into view. See `.blur-reveal`.
function Reveal({ as: Tag = 'div', rise = false, delay = 0, className = '', style, children }) {
  const [ref, inView] = useInView({ threshold: 0.35, once: true })
  return (
    <Tag
      ref={ref}
      className={`blur-reveal ${className}`}
      data-shown={inView || undefined}
      data-rise={rise || undefined}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  )
}

export default function MobileHonest() {
  return (
    <div className="mobile-root" id="honest" style={{ '--u': 'var(--m)' }}>
      <IntroScene />
      <KnowScene />
      <HonestScene />
    </div>
  )
}

/* 1 ─ "Funnels Creatives" on the light panel */
function IntroScene() {
  return (
    <section style={{ paddingInline: m(8) }}>
      <div className="intro-panel relative overflow-hidden" style={{ padding: `${m(20)} ${m(16)} ${m(34)}` }}>
        <Reveal rise className="relative" style={{ height: m(300) }}>
          <img
            src={portraitBig}
            alt="Portrait of Jenesia Red"
            className="absolute max-w-none select-none"
            style={{ width: m(440), left: m(96), top: m(-8) }}
          />
          {/* "Funnels Creatives": the red script leans in over her sleeve */}
          <div
            aria-hidden="true"
            className="font-smooth pointer-events-none absolute leading-[0.82] select-none"
            style={{
              left: m(0),
              top: m(96),
              rotate: '-11deg',
              backgroundImage: `linear-gradient(90deg, ${RED}, #f0506a)`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              mixBlendMode: 'multiply',
            }}
          >
            <span className="block" style={{ fontSize: m(40) }}>Funnels</span>
            <span className="block" style={{ fontSize: m(30.5), marginLeft: m(14) }}>Creatives</span>
          </div>
          <h2 className="sr-only">Funnels Creatives</h2>
        </Reveal>

        <div className="relative" style={{ marginTop: m(-6) }}>
          {INTRO_CARDS.map((text, i) => (
            <Reveal
              key={i}
              rise
              delay={i * 120}
              className="text-white"
              style={{
                marginTop: i ? m(-4) : 0,
                marginLeft: i ? m(20) : 0,
                marginRight: i ? 0 : m(20),
                padding: `${m(20)} ${m(22)}`,
                borderRadius: m(22),
                backgroundColor: '#595959',
                fontSize: m(11.5),
                lineHeight: 1.45,
                letterSpacing: '-0.02em',
                rotate: i ? '1.4deg' : '-1.4deg',
                boxShadow: `0 ${m(10)} ${m(24)} rgb(0 0 0 / 22%)`,
              }}
            >
              <p>{text}</p>
            </Reveal>
          ))}
        </div>

        <div className="flex justify-center" style={{ marginTop: m(28) }}>
          <a
            href="#contact"
            className="cta-ring inline-flex items-center justify-center bg-brand-red font-extrabold whitespace-nowrap text-white uppercase"
            style={{
              '--u': m(1.2),
              height: m(40),
              paddingInline: m(24),
              borderRadius: m(11),
              gap: m(8),
              fontSize: m(12),
              letterSpacing: '-0.02em',
              boxShadow: `0 ${m(8)} ${m(24)} rgba(0,0,0,0.14)`,
            }}
          >
            HIRE ME. LET&apos;S TALK
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" style={{ width: m(16), height: m(16) }}>
              <path d="M3 12h16m-6-7 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

/* 2 ─ "Know me Personally...": tap a card for its story */
function KnowScene() {
  const [open, setOpen] = useState(null)
  const card = PERSONAL_CARDS.find((c) => c.title === open)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <section style={{ paddingInline: m(8) }}>
      <div className="intro-panel relative overflow-hidden" style={{ padding: `${m(8)} ${m(16)} ${m(40)}`, borderBottomLeftRadius: m(20), borderBottomRightRadius: m(20) }}>
        <Reveal rise className="relative">
          <h2
            className="font-bestie leading-none font-normal whitespace-nowrap"
            style={{ color: '#b3182f', fontSize: m(29), rotate: '-3deg', transformOrigin: 'left center', marginLeft: m(2) }}
          >
            Know me Personally...
          </h2>
          <p className="font-bold text-[#202020]" style={{ marginTop: m(4), marginLeft: m(34), fontSize: m(10.5), rotate: '-1deg' }}>
            Tap the cards
          </p>
        </Reveal>

        <div className="relative overflow-hidden" style={{ height: m(280), marginTop: m(4) }}>
          <img
            src={portraitKnowMe}
            alt="Jenesia Red smiling, hand at her chin"
            className="absolute max-w-none select-none"
            style={{ width: m(640), left: '50%', top: m(-6), translate: '-50% 0' }}
          />
        </div>

        <ul className="grid grid-cols-2" style={{ marginTop: m(-6), marginInline: m(-6), gap: m(10) }}>
          {PERSONAL_CARDS.map((c, i) => (
            <li key={c.title}>
              <Reveal rise delay={i * 90}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`${c.title}: tap to read the story`}
                  onClick={() => setOpen(c.title)}
                  className="m-card block w-full cursor-pointer"
                  style={{ rotate: `${c.rotate}deg` }}
                >
                  <img src={c.image} alt="" draggable="false" className="block w-full select-none" />
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      {card && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={card.detailTitle ?? card.title}
          className="m-story-backdrop fixed inset-0 z-[60] flex items-center justify-center"
          style={{ padding: m(24) }}
          onClick={() => setOpen(null)}
        >
          {card.back ? (
            // A finished design: the picture, with the close button under it
            <div className="w-full" style={{ maxWidth: m(360) }} onClick={(e) => e.stopPropagation()}>
              <img
                src={card.back}
                alt={`${card.detailTitle ?? card.title}: ${card.story}`}
                className="block w-full"
                style={{ filter: 'drop-shadow(0 4px 10px #30101840)' }}
              />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(null)}
                className="block w-full cursor-pointer font-bold text-white"
                style={{ marginTop: m(14), height: m(37), borderRadius: m(11), backgroundColor: '#b3182f', fontSize: m(12) }}
              >
                Close
              </button>
            </div>
          ) : (
          <article className="m-story w-full" style={{ maxWidth: m(340), padding: `${m(26)} ${m(26)} ${m(22)}`, borderRadius: m(20) }} onClick={(e) => e.stopPropagation()}>
            <header className="flex items-center" style={{ gap: m(14) }}>
              <span className="m-story-icon grid shrink-0 place-items-center rounded-full" style={{ width: m(44), height: m(37) }} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: m(25), height: m(25) }}><path d={card.icon} /></svg>
              </span>
              <div>
                <h3 className="font-bold" style={{ color: '#b3182f', fontSize: m(13.5), lineHeight: 1.25 }}>{card.detailTitle ?? card.title}</h3>
                <p style={{ marginTop: m(3), color: '#717171', fontSize: m(10.5), lineHeight: 1.3 }}>{card.description}</p>
              </div>
            </header>
            <p style={{ marginTop: m(20), fontSize: m(12.5), lineHeight: 1.5, color: '#3b3d3e' }}>{card.story}</p>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(null)}
              className="block w-full cursor-pointer font-bold text-white"
              style={{ marginTop: m(22), height: m(37), borderRadius: m(11), backgroundColor: '#b3182f', fontSize: m(12) }}
            >
              Close
            </button>
          </article>
          )}
        </div>
      )}
    </section>
  )
}

/* 3 ─ "Let's be honest..." on the dark stage */
function HonestScene() {
  return (
    <section
      className="relative text-center text-white"
      style={{
        padding: `${m(54)} ${m(26)} ${m(64)}`,
        backgroundImage:
          'radial-gradient(ellipse 90% 280px at 77% 0%, #88445b, transparent 100%), radial-gradient(ellipse 110% 260px at 23% -4%, #9b5051, transparent 100%)',
      }}
    >
      <Reveal as="h2" className="font-bestie leading-none font-normal" style={{ fontSize: m(38.5), letterSpacing: '-0.01em' }}>
        Let&rsquo;s be honest...
      </Reveal>

      {/* Photo card: her head rises above it */}
      <Reveal rise delay={150} className="relative mx-auto" style={{ marginTop: m(76), width: m(270) }}>
        <div
          className="relative bg-white"
          style={{ height: m(268), borderRadius: m(18), clipPath: `inset(${m(-240)} 0 0 0 round 0 0 ${m(18)} ${m(18)})` }}
        >
          <img
            src={portraitCard}
            alt="Jenesia Red"
            className="absolute bottom-0 left-1/2 max-w-none -translate-x-1/2 select-none"
            style={{ width: '100%' }}
          />
        </div>
      </Reveal>

      <div className="font-poppins" style={{ marginTop: m(34) }}>
        <Reveal as="blockquote" rise style={{ fontSize: m(15), lineHeight: 1.22, letterSpacing: '-0.03em' }}>
          &ldquo;You have the idea. You&rsquo;ve put in the work to create your offer. But turning everything into something you&rsquo;re actually ready to launch? That&rsquo;s where things get overwhelming.&rdquo;
        </Reveal>
        <Reveal as="blockquote" rise style={{ marginTop: m(30), fontSize: m(13), lineHeight: 1.3, letterSpacing: '-0.03em' }}>
          &ldquo;You have a million things to figure out, decisions to make, and details to pull together. And somewhere in between, you&rsquo;re expected to write, design, and build a sales page, too.&rdquo;
        </Reveal>
        <Reveal as="blockquote" rise style={{ marginTop: m(30), fontSize: m(15), lineHeight: 1.25, letterSpacing: '-0.03em' }}>
          &ldquo;You don&rsquo;t have to do it all yourself.
          <br />
          <br />
          That&rsquo;s what Launch Ready and Me is here for.&rdquo;
        </Reveal>
      </div>

      <Reveal
        as="span"
        delay={200}
        className="font-smooth block leading-none whitespace-nowrap text-brand-red"
        style={{ marginTop: m(34), fontSize: m(46.5), rotate: '-9deg' }}
      >
        xoxo,jen
      </Reveal>
    </section>
  )
}
