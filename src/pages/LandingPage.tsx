import CompanySection from '../components/sections/CompanySection';
import ContactSection from '../components/sections/ContactSection';
import HeroSection from '../components/sections/HeroSection';
import PartnersSection from '../components/sections/PartnersSection';
import TeamSection from '../components/sections/TeamSection';
import TechnologySection from '../components/sections/TechnologySection';
import { assets } from '../lib/assets';

function LandingPage() {
  return (
    <main>
      <HeroSection />
      <TechnologySection />
      <CompanySection />
      <TeamSection />
      <div className="container team-photo" aria-hidden="true">
        <img src={assets.strabag044} alt="" loading="lazy" decoding="async" />
      </div>
      <PartnersSection />
      <ContactSection />
    </main>
  );
}

export default LandingPage;
