import { useEffect, useRef, useState } from 'react'
import Lyrics from '../components/Lyrics'
import MusicPlayer from '../components/MusicPlayer'
import LetsTalkButton from '../components/LetsTalkButton'
import MobileHero from './MobileHero'
import MobilePortfolio from './MobilePortfolio'
import MobileBand from './MobileBand'
import MobileProof from './MobileProof'
import MobileHonest from './MobileHonest'
import MobilePlate from './MobilePlate'
import MobileWorks from './MobileWorks'
import MobileFaqTestimonials from './MobileFaqTestimonials'
import LaunchPlanSection from '../components/LaunchPlanSection'
import ContactSection from '../components/ContactSection'
import './mobile.css'

/*
 * The phone version of the whole page (see App.jsx, which picks it on small
 * portrait screens). Same story as desktop, but the site blurs and fades in
 * over the hero (no slide), then scrolls vertically.
 */
export default function MobileApp() {
  const [activeSection, setActiveSection] = useState(0)
  const [settled, setSettled] = useState(false)
  const pageRef = useRef(null)

  const enterSite = () => setActiveSection(1)
  useEffect(() => {
    if (activeSection === 1) pageRef.current?.focus({ preventScroll: true })
  }, [activeSection])
  // "Hire me" in the hero: fade in, then jump to the contact section.
  const hire = () => {
    enterSite()
    setTimeout(() => {
      const page = pageRef.current
      const contact = page?.querySelector('#contact')
      if (page && contact) page.scrollTo({ top: contact.offsetTop, behavior: 'auto' })
    }, 750)
  }

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-white">
      <div className="relative h-full w-full">
        {!settled && (
          <div className="absolute inset-0" inert={activeSection === 1}>
            <MobileHero onViewPortfolio={enterSite} onHire={hire} />
          </div>
        )}
        <div
          ref={pageRef}
          tabIndex={-1}
          className="no-scrollbar absolute inset-0 overflow-x-hidden overflow-y-auto overscroll-y-contain outline-none motion-safe:scroll-smooth [container-type:inline-size]"
          inert={activeSection === 0}
          // Dropped once shown: a filter would upset the glass blurs inside
          style={
            settled
              ? undefined
              : {
                  opacity: activeSection,
                  filter: activeSection ? 'blur(0px)' : 'blur(18px)',
                  pointerEvents: activeSection ? undefined : 'none',
                  transition: 'opacity 800ms ease, filter 800ms ease',
                }
          }
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget && e.propertyName === 'opacity') setSettled(true)
          }}
        >
          <MobilePortfolio active={activeSection === 1} />
          <div className="m-stage">
            <MobileBand />
            <MobileProof />
            <MobileHonest />
            <MobilePlate />
          </div>
          <MobileWorks />
          <LaunchPlanSection />
          <MobileFaqTestimonials />
          <ContactSection />
        </div>
      </div>

      {activeSection === 1 && <LetsTalkButton />}
      <MusicPlayer />
      <Lyrics />
    </main>
  )
}
