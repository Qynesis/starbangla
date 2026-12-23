import { ContactBanner } from '../components/home/ContactBanner'
import { DirectorSection } from '../components/home/DirectorSection'
import { GalleryPreview } from '../components/home/GalleryPreview'
import { HeroSection } from '../components/home/HeroSection'
import { IntroSection, MissionSection, ValuesSection } from '../components/home/IntroSections'
import { JourneySection } from '../components/home/JourneySection'
import { NumbersSection } from '../components/home/NumbersSection'
import { SalesAreasSection } from '../components/home/SalesAreasSection'
import { ServicesSection } from '../components/home/ServicesSection'
import { TeamSection } from '../components/home/TeamSection'
import { SisterCompanies } from '../components/SisterCompanies'
import { SplitHeading } from '../components/SplitHeading'
import { usePageTitle } from '../hooks/usePageTitle'

export function HomePage() {
  usePageTitle()

  return (
    <>
      <HeroSection />
      <IntroSection />
      <ValuesSection />
      <MissionSection />
      <ServicesSection />
      <DirectorSection />
      <TeamSection />
      <SalesAreasSection />
      <NumbersSection />
      <JourneySection />
      <section className="section" style={{ paddingBottom: 'clamp(36px,4vw,56px)' }}>
        <div className="wrap">
          <SplitHeading>Our companies</SplitHeading>
        </div>
      </section>
      <SisterCompanies label="Our companies" />
      <GalleryPreview />
      <ContactBanner />
    </>
  )
}
