import { useEffect, useState } from 'react'
import useMagnet from '../hooks/useMagnet'
import { bookCall, HIRE_URL } from '../booking'

/*
 * Sticky "Let's talk" pill. It slips away while the page is scrolling and
 * pops back in (with a little wiggle) once the visitor pauses.
 */
const IDLE_MS = 350
const MAGNET = { padding: 90, strength: 3, stiffness: 180, damping: 14, tilt: 10, scale: 1.05 }

export default function LetsTalkButton() {
  const [scrolling, setScrolling] = useState(false)
  const magnetRef = useMagnet(MAGNET)

  useEffect(() => {
    let timer = 0
    const onScroll = () => {
      setScrolling(true)
      clearTimeout(timer)
      timer = setTimeout(() => setScrolling(false), IDLE_MS)
    }
    // capture: the page scrolls inside a panel, and scroll events don't bubble
    window.addEventListener('scroll', onScroll, { capture: true, passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll, { capture: true })
    }
  }, [])

  return (
    <div
      className={`fixed top-4 right-4 z-50 max-sm:top-3 max-sm:right-3 ${
        scrolling ? 'lets-talk-away' : 'lets-talk-back'
      }`}
    >
      <a
        ref={magnetRef}
        href={HIRE_URL}
        target="_blank"
        rel="noreferrer"
        onClick={bookCall}
        tabIndex={scrolling ? -1 : 0}
        className="lets-talk inline-block rounded-lg bg-brand-red px-6 py-3 text-base font-bold whitespace-nowrap text-white hover:bg-brand-red-dark max-sm:px-4 max-sm:py-2 max-sm:text-sm"
      >
        Let’s talk →
      </a>
    </div>
  )
}
