import { Navbar } from './components/Navbar';
import { SohraiHero } from './components/SohraiHero';
import { IndustryEcosystemSection } from './components/IndustryEcosystemSection';
import { AboutSection } from './components/AboutSection';
import { AvgcSpotlightSection } from './components/AvgcSpotlightSection';
import { InitiativesAndEvents } from './components/InitiativesAndEvents';
import { MembershipAndFooter } from './components/MembershipAndFooter';

export function App() {
  return (
    <div id="top" className="min-h-screen w-full">
      <Navbar />
      <SohraiHero />
      <IndustryEcosystemSection />
      <AboutSection />
      <AvgcSpotlightSection />
      <InitiativesAndEvents />
      <MembershipAndFooter />
    </div>
  );
}

export default App;
