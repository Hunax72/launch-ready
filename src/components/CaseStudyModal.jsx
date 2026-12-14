import { useEffect, useRef, useState } from 'react'
import { CASES, caseAt } from './caseStudies'

/*
 * The expanded case study: details on the left, a recording of the live page on
 * the right, with previous / next (arrows or ← → keys). Laid out from the Canva
 * mockup; the card's text is sized in cqw, so it scales with the card. The
 * case studies are in caseStudies.js.
 */
// The numbered dots run dark → light teal, ending on the accent.
const STEP_COLORS = ['#455459', '#4a7688', '#4f8ea3', '#e8705a']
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
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 text-left backdrop:bg-[#222]/65 backdrop:backdrop-blur-[3px]"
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
        <div className="relative w-[min(1180px,100%,165dvh)] [--arrow-gap:clamp(0px,calc(12vw-100px),72px)]">
          <button type="button" className={`${ARROW} right-full mr-[var(--arrow-gap)] max-[640px]:top-auto max-[640px]:right-auto max-[640px]:bottom-1 max-[640px]:left-[25%] max-[640px]:mr-0`} onClick={() => move(-1)} aria-label="Previous case study">
            <Arrowhead className="rotate-180" />
          </button>
          <button type="button" className={`${ARROW} left-full ml-[var(--arrow-gap)] max-[640px]:top-auto max-[640px]:right-[25%] max-[640px]:bottom-1 max-[640px]:left-auto max-[640px]:ml-0`} onClick={() => move(1)} aria-label="Next case study">
            <Arrowhead />
          </button>

          <div className="overflow-hidden rounded-[clamp(14px,1.6vw,26px)] bg-[#f0f0f0] text-[#222] shadow-2xl [container-type:inline-size]">
            <div className="grid min-h-[60cqw] grid-cols-[55fr_45fr] @max-[640px]:min-h-0 @max-[640px]:grid-cols-1">
              <div className="flex flex-col justify-center px-[5.6cqw] py-[4cqw] @max-[640px]:px-5 @max-[640px]:py-6">
                <p className="text-[length:max(10px,1.2cqw)] font-extrabold tracking-[-0.02em] uppercase" style={{ color: accent }}>
                  {String(index + 1).padStart(2, '0')} &middot; {study.client} &middot; {study.project}
                </p>
                <h3
                  id="case-title"
                  className="mt-[2.6cqw] bg-clip-text text-[length:max(24px,3.5cqw)] leading-[0.93] font-extrabold tracking-[-0.065em] text-transparent uppercase"
                  style={{ backgroundImage: `linear-gradient(to bottom, ${dark} 12%, ${main} 48%, ${study.steps ? accent : main} 88%)` }}
                >
                  {study.title.map((line) => (
                    <span key={line} className="block pr-[0.1em]">{line}</span>
                  ))}
                </h3>
                <a
                  className="mt-[1.2cqw] w-fit max-w-full text-[length:max(11px,1.15cqw)] tracking-[-0.03em] break-all underline"
                  style={{ color: study.steps ? accent : main }}
                  href={study.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {study.url.replace(/^https:\/\//, '')}
                </a>

                {study.summary && (
                  <p className="mt-[2.6cqw] text-[length:max(13px,1.55cqw)] leading-[1.4] text-[#555]">{study.summary}</p>
                )}

                {study.sales && (
                  <p
                    className="mt-[2.8cqw] flex w-fit items-center gap-[0.6em] rounded-[0.55em] px-[1em] py-[0.6em] text-[length:max(14px,1.8cqw)] font-extrabold tracking-[-0.03em] text-white uppercase shadow-[0_0.4em_1em_#00000040]"
                    style={{ backgroundImage: `linear-gradient(to right, ${dark}, ${main})` }}
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-[1.2em]">
                      <path d="M2 3h3l2.6 11.5h11L21 7H6M8 19.5h11" />
                      <circle cx="9.5" cy="20" r="1" />
                      <circle cx="17.5" cy="20" r="1" />
                    </svg>
                    {study.sales}
                  </p>
                )}

                {study.steps && (
                  <ol className="mt-[3cqw]">
                    {study.steps.map(([name, text], i) => (
                      <li key={name} className="relative flex gap-[1.6cqw] pb-[1.4cqw] last:pb-0 @max-[640px]:gap-3 @max-[640px]:pb-3">
                        {/* line joining the dots */}
                        {i < study.steps.length - 1 && (
                          <span aria-hidden="true" className="absolute top-[max(20px,2.7cqw)] bottom-0 left-[calc(max(20px,2.7cqw)/2-1px)] w-0.5 bg-[#4f8ea3]/60" />
                        )}
                        <span
                          aria-hidden="true"
                          className="grid size-[max(20px,2.7cqw)] shrink-0 place-items-center rounded-full text-[length:max(10px,1.1cqw)] font-extrabold text-white"
                          style={{ backgroundColor: STEP_COLORS[i % STEP_COLORS.length] }}
                        >
                          {i + 1}
                        </span>
                        <span>
                          <strong className="block text-[length:max(13px,1.5cqw)] leading-[1.3] font-bold tracking-[-0.02em] text-[#1f3e5a]">{name}</strong>
                          <span className="block text-[length:max(11px,1.05cqw)] leading-[1.3] text-[#777]">{text}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              <div
                className="flex items-center justify-center p-[3.6cqw] @max-[640px]:order-first @max-[640px]:p-5"
                style={{ backgroundImage: `linear-gradient(to bottom, ${main}, ${study.steps ? accent : dark})` }}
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

// The page recording: a still of the top of the page until played.
function Recording({ study }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const toggle = () => {
    const video = videoRef.current
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className="relative aspect-[760/838] w-full overflow-hidden rounded-[9%/8%] bg-[#222] shadow-[0_1cqw_2.5cqw_#00000055] @max-[640px]:max-w-[340px]">
      <video
        ref={videoRef}
        className="block h-full w-full object-cover object-top"
        src={study.video}
        poster={study.poster}
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="group absolute inset-0 grid cursor-pointer place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} the ${study.project} page recording`}
      >
        <span
          aria-hidden="true"
          className={`grid size-[max(46px,5cqw)] place-items-center rounded-full bg-[#0a1c24cc] text-white transition-opacity ${playing ? 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100' : ''}`}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-1/2">
            <path d={playing ? 'M6 5h4v14H6zm8 0h4v14h-4z' : 'M8 5v14l11-7z'} />
          </svg>
        </span>
      </button>
    </div>
  )
}

function Arrowhead({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 46" fill="currentColor" className={`h-[76%] w-[66%] ${className}`}>
      <path d="M2 2 38 23 2 44 9.5 23Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}
