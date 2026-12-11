import CompanySection from '../components/sections/CompanySection';
import ContactSection from '../components/sections/ContactSection';
import HeroSection from '../components/sections/HeroSection';
import PartnersSection from '../components/sections/PartnersSection';
import PhotoCarousel from '../components/sections/PhotoCarousel';
import TeamSection from '../components/sections/TeamSection';
import TechnologySection from '../components/sections/TechnologySection';

function LandingPage() {
  return (
    <main>
      <HeroSection />
      <TechnologySection />
      <CompanySection />
      <TeamSection />
      <PhotoCarousel />
      <PartnersSection />
      <ContactSection />
    </main>
  );
}

export default LandingPage;
