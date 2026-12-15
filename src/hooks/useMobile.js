import { useSyncExternalStore } from 'react'

/*
 * Phones and portrait tablets get their own layouts (see src/mobile). The
 * desktop layouts are drawn on a 1920-wide artboard that is scaled to fit,
 * which only makes sense on a landscape screen.
 */
export const MOBILE_QUERY = '(max-width: 767px), (max-aspect-ratio: 4/5)'

const subscribe = (callback) => {
  const media = window.matchMedia(MOBILE_QUERY)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

export default function useMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  )
}
