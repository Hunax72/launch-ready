import { useRef, useState } from 'react'
import Lyrics from '../components/Lyrics'
import MusicPlayer from '../components/MusicPlayer'
import LetsTalkButton from '../components/LetsTalkButton'
import MobileHero from './MobileHero'
import MobilePortfolio from './MobilePortfolio'
import PerfectFitBand from '../components/PerfectFitBand'
import ProofSection from '../components/ProofSection'
import HonestSection from '../components/HonestSection'
import MobilePlate from './MobilePlate'
import MobileWorks from './MobileWorks'
import MobileFaqTestimonials from './MobileFaqTestimonials'
import LaunchPlanSection from '../components/LaunchPlanSection'
import ContactSection from '../components/ContactSection'
import './mobile.css'

/*
 * The phone version of the whole page (see App.jsx, which picks it on small
 * portrait screens). Same story as desktop: the hero slides away once, then
 * the rest of the site scrolls vertically.
 */
export default function MobileApp() {
  const [activeSection, setActiveSection] = useState(0)
  const [settled, setSettled] = useState(false)
  const pageRef = useRef(null)

  const enterSite = () => {
    setActiveSection(1)
    pageRef.current?.focus({ preventScroll: true })
  }
  // "Hire me" in the hero: slide in, then jump to the contact section.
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
      <div
        className={
          settled
            ? 'flex h-full w-full'
            : 'flex h-full w-[200%] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform'
        }
        style={settled ? undefined : { transform: `translate3d(-${activeSection * 50}%, 0, 0)` }}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget && activeSection === 1) setSettled(true)
        }}
      >
        {!settled && (
          <div className="h-full shrink-0" style={{ width: '50%' }}>
            <MobileHero onViewPortfolio={enterSite} onHire={hire} />
          </div>
        )}
        <div
          ref={pageRef}
          tabIndex={-1}
          className="no-scrollbar h-full shrink-0 overflow-x-hidden overflow-y-auto overscroll-y-contain outline-none [container-type:inline-size]"
          style={{ width: settled ? '100%' : '50%' }}
        >
          <MobilePortfolio active={activeSection === 1} />
          {/* Band, proof and honest are the original desktop sections (they scale
              to the screen width); only the plate list is phone-specific. */}
          <div className="intro-stage">
            <PerfectFitBand />
            <ProofSection />
            <HonestSection />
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
