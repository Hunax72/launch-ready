import { useEffect } from 'react'

/*
 * Keeps two CSS variables on the element up to date as it scrolls off the top
 * of the screen, for its layers to build a parallax from:
 *   --scrolled  how far its top edge is above the viewport, in px
 *   --progress  the same as a fraction of its height, 0 → 1
 * Both stay at 0 for visitors who prefer reduced motion.
 */
export default function useParallax(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    const update = () => {
      raf = 0
      const { top, height } = el.getBoundingClientRect()
      const y = motion.matches || !height ? 0 : Math.min(Math.max(-top, 0), height)
      el.style.setProperty('--scrolled', `${y.toFixed(1)}px`)
      el.style.setProperty('--progress', height ? (y / height).toFixed(4) : '0')
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    // Capture: scroll events don't bubble, and the page scrolls in its own div.
    document.addEventListener('scroll', queue, { capture: true, passive: true })
    window.addEventListener('resize', queue)
    motion.addEventListener('change', queue)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('scroll', queue, { capture: true })
      window.removeEventListener('resize', queue)
      motion.removeEventListener('change', queue)
    }
  }, [ref])
}
