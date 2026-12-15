import { useEffect, useRef, useState } from 'react'
import { CASES, caseAt } from './caseStudies'

/*
 * The expanded case study: details on the left, a recording of the live page on
 * the right, with previous / next (arrows or ← → keys). Laid out from the Canva
 * mockup; the card's text is sized in cqw, so it scales with the card. The
 * case studies are in caseStudies.js.
 */
// Every size below is a share of the card's width (cqw), measured off the Canva
// mockup (a 16:9 card); the `max()`s keep text readable on small screens.
const ARROW =
  'absolute top-1/2 z-10 grid size-[clamp(44px,4vw,64px)] -translate-y-1/2 cursor-pointer place-items-center rounded-full text-[#171717] transition-colors hover:bg-white/20 focus-visible:bg-white/20 focus-visible:outline-2 focus-visible:outline-white max-[640px]:fixed max-[640px]:translate-y-0 max-[640px]:bg-white/85 max-[640px]:hover:bg-white'

export default function CaseStudyModal({ dialogRef, position, onMove: move }) {
  const index = caseAt(position)
  const [open, setOpen] = useState(false)
  const study = CASES[index]
  const [dark, main, accent] = study.colors

  // The dialog is opened from outside (showModal); note it, to drop the video
  // once it closes.
  useEffect(() => {
    const dialog = dialogRef.current
    const observer = new MutationObserver(() => setOpen(dialog.open))
    observer.observe(dialog, { attributeFilter: ['open'] })
    return () => observer.disconnect()
  }, [dialogRef])

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 text-left backdrop:bg-[#222]/65 backdrop:backdrop-blur-[3px]"
      aria-labelledby="case-title"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') move(-1)
        if (e.key === 'ArrowRight') move(1)
      }}
    >
      {/* A click outside the card closes it */}
      <div
        className="flex min-h-full items-center justify-center px-[clamp(52px,8vw,136px)] py-6 max-[640px]:px-3 max-[640px]:pt-12 max-[640px]:pb-20"
        onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}
      >
        {/* Width also follows the screen's height, so it fits without scrolling */}
        <div className="case-card relative w-[min(1180px,100%,165dvh)] [--arrow-gap:clamp(0px,calc(12vw-100px),72px)]">
          <button type="button" className={`${ARROW} right-full mr-[var(--arrow-gap)] max-[640px]:top-auto max-[640px]:right-auto max-[640px]:bottom-1 max-[640px]:left-[25%] max-[640px]:mr-0`} onClick={() => move(-1)} aria-label="Previous case study">
            <Arrowhead className="rotate-180" />
          </button>
          <button type="button" className={`${ARROW} left-full ml-[var(--arrow-gap)] max-[640px]:top-auto max-[640px]:right-[25%] max-[640px]:bottom-1 max-[640px]:left-auto max-[640px]:ml-0`} onClick={() => move(1)} aria-label="Next case study">
            <Arrowhead />
          </button>

          <div className="overflow-hidden rounded-[clamp(14px,1.6vw,26px)] bg-white text-[#222] shadow-2xl [container-type:inline-size]">
            <div className="grid min-h-[56.25cqw] grid-cols-[55fr_45fr] @max-[640px]:min-h-0 @max-[640px]:grid-cols-1">
              <div key={index} className="case-body flex flex-col justify-center px-[5.6cqw] py-[4cqw] @max-[640px]:px-5 @max-[640px]:py-6">
                <p className="text-[length:max(10px,1.12cqw)] font-extrabold tracking-[-0.02em] uppercase" style={{ color: dark }}>
                  {String(index + 1).padStart(2, '0')} &middot; {study.client} &middot; {study.project}
                </p>
                <h3
                  id="case-title"
                  className="mt-[3.1cqw] w-fit max-w-full bg-clip-text py-[0.06em] text-[length:max(22px,3.2cqw)] leading-[0.78] font-extrabold tracking-[-0.105em] text-transparent uppercase"
                  style={{ backgroundImage: `linear-gradient(to right, ${dark} 0%, ${main} 35%, ${accent} 100%)` }}
                >
                  {study.title.map((line) => (
                    <span key={line} className="block pr-[0.1em]">{line}</span>
                  ))}
                </h3>
                {study.url && (
                  <a
                    className="mt-[0.8cqw] w-fit max-w-full text-[length:max(11px,1.1cqw)] tracking-[-0.03em] break-all underline"
                    style={{ color: dark }}
                    href={study.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {study.url.replace(/^https:\/\//, '')}
                  </a>
                )}

                {study.summary && (
                  <p className="mt-[2.6cqw] text-[length:max(13px,1.55cqw)] leading-[1.4] text-[#555]">{study.summary}</p>
                )}

                {(study.badges?.length || study.sales) && (
                  <div className="mt-[2.8cqw] flex flex-wrap gap-[0.6cqw]">
                    {(study.badges ?? [{ icon: 'cart', text: study.sales }]).map((badge, b) => (
                      <p
                        key={badge.text}
                        className="case-badge flex w-fit min-w-[14.1cqw] items-center justify-center gap-[0.55em] rounded-[0.55em] px-[0.95em] py-[0.7em] text-[length:max(11px,1.28cqw)] leading-[1.15] font-extrabold tracking-[-0.03em] text-white uppercase shadow-[0_0.4em_1em_#00000040]"
                        style={{ backgroundImage: `linear-gradient(to right, ${dark}, ${main})`, '--i': b }}
                      >
                        <BadgeIcon name={badge.icon} />
                        <span>
                          {badge.text}
                          {badge.subtext && (
                            <span className="ml-[0.45em] text-[0.68em] font-semibold tracking-normal normal-case opacity-90">
                              {badge.subtext}
                            </span>
                          )}
                        </span>
                      </p>
                    ))}
                  </div>
                )}

                {study.steps && (
                  <ol className="mt-[3.3cqw]">
                    {study.steps.map(([name, text], i) => {
                      // The dots (and the line joining them) fade from the
                      // darkest colour to the palest down the list.
                      const dotAt = (n) => `color-mix(in srgb, ${dark}, ${accent} ${Math.round(100 * (n / Math.max(1, study.steps.length - 1)) ** 0.4)}%)`
                      return (
                        <li key={name} style={{ '--i': i }} className="case-step relative flex gap-[1.5cqw] pb-[0.4cqw] last:pb-0 @max-[640px]:gap-3 @max-[640px]:pb-3">
                          {i < study.steps.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="absolute top-[max(20px,2.8cqw)] bottom-0 left-[calc(max(20px,2.8cqw)/2-1px)] w-0.5"
                              style={{ backgroundImage: `linear-gradient(to bottom, ${dotAt(i)}, ${dotAt(i + 1)})` }}
                            />
                          )}
                          <span
                            aria-hidden="true"
                            className="case-dot grid size-[max(20px,2.8cqw)] shrink-0 place-items-center rounded-full text-[length:max(10px,1.1cqw)] font-extrabold text-white"
                            style={{ backgroundColor: dotAt(i) }}
                          >
                            {i + 1}
                          </span>
                          <span className="max-w-[36cqw] @max-[640px]:max-w-none">
                            <strong className="block text-[length:max(12px,1.4cqw)] leading-[1.3] font-bold tracking-[-0.02em] text-[#545454]">{name}</strong>
                            <span className="mt-[0.3cqw] block max-w-[32cqw] text-[length:max(10px,0.87cqw)] leading-[1.25] text-[#aaa] @max-[640px]:max-w-none">{text}</span>
                          </span>
                        </li>
                      )
                    })}
                  </ol>
                )}
              </div>

              <div
                className="flex items-stretch justify-center p-[3.4cqw] @max-[640px]:order-first @max-[640px]:p-5"
                style={{ backgroundImage: `linear-gradient(135deg, ${dark} 0%, ${main} 23%, ${accent} 56%, color-mix(in srgb, ${accent} 75%, white) 76%, #f8f8f8 100%)` }}
              >
                {open && <Recording key={index} study={study} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}

// The page recording: plays by itself (a still of the top of the page until it
// starts). A click pauses it, and only then is a play button shown.
function Recording({ study }) {
  const videoRef = useRef(null)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [paused, setPaused] = useState(reducedMotion)
  const toggle = () => {
    const video = videoRef.current
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    // Fills the panel, so the gap is the same on all four sides (the video is
    // cropped to fit); on a narrow screen it keeps the recording's own shape.
    <div className="case-media relative w-full overflow-hidden rounded-[1.1cqw] shadow-[0_1cqw_2.5cqw_#00000055] @max-[640px]:aspect-[720/1000] @max-[640px]:max-w-[340px] @max-[640px]:self-center">
      <video
        ref={videoRef}
        className="block h-full w-full object-cover object-top"
        src={study.video}
        poster={study.still ?? study.poster}
        preload="auto"
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        disablePictureInPicture
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      />
      <button
        type="button"
        className="group absolute inset-0 grid cursor-pointer place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        onClick={toggle}
        aria-label={`${paused ? 'Play' : 'Pause'} the ${study.project} page recording`}
      >
        <span
          aria-hidden="true"
          className={`grid size-[max(46px,5cqw)] place-items-center rounded-full bg-[#0a1c24cc] text-white transition-opacity ${paused ? '' : 'opacity-0'}`}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-1/2">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </button>
    </div>
  )
}

function BadgeIcon({ name }) {
  const cls = 'size-[1.15em] shrink-0'
  switch (name) {
    case 'globe':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18" />
        </svg>
      )
    case 'users':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    case 'dollar':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <circle cx="12" cy="12" r="9" />
          <path d="M14.5 9a2.5 2.5 0 0 0-5 0c0 2 5 1.5 5 4a2.5 2.5 0 0 1-5 0M12 6.5v11" />
        </svg>
      )
    case 'chart':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M17 7h4v4" />
        </svg>
      )
    case 'laptop':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <rect x="4" y="5" width="16" height="11" rx="1.5" />
          <path d="M2 19h20" />
        </svg>
      )
    case 'clock':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      )
    case 'megaphone':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
          <path d="M15 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10" />
        </svg>
      )
    case 'instagram':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
        </svg>
      )
    case 'puzzle':
    case 'gear':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.84 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      )
    case 'cart':
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M2 3h3l2.6 11.5h11L21 7H6M8 19.5h11" />
          <circle cx="9.5" cy="20" r="1" />
          <circle cx="17.5" cy="20" r="1" />
        </svg>
      )
  }
}

function Arrowhead({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 46" fill="currentColor" className={`h-[76%] w-[66%] ${className}`}>
      <path d="M2 2 38 23 2 44 9.5 23Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}
