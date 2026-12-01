import PageLoader from '../components/PageLoader.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import PrivacyModal from '../components/PrivacyModal.jsx'
import HeroSection from '../components/HeroSection.jsx'
import ContourSection from '../components/ContourSection.jsx'
import AboutSection from '../components/AboutSection.jsx'
import CareerJourneySection from '../components/CareerJourneySection.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import BackToTopButton from '../components/BackToTopButton.jsx'
import { usePortfolioEffects } from '../hooks/usePortfolioEffects.js'

export default function HomePage() {
  usePortfolioEffects()
  return (
    <>
      <div id="top" className="page page--home">
        <PageLoader />
        <SiteHeader />
        <div data-grain-animate="true" className="grain" />
        <PrivacyModal />
        <div data-main="" className="hero">
          <HeroSection />
          <ContourSection />
          <AboutSection />
          <CareerJourneySection />
          <SiteFooter />
        </div>
      </div>
      <BackToTopButton />
    </>
  )
}
