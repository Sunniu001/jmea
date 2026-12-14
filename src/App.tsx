import { Navbar } from './components/Navbar';
import { SohraiHero } from './components/SohraiHero';
import { IndustryEcosystemSection } from './components/IndustryEcosystemSection';
import { AboutSection } from './components/AboutSection';
import { HeritageSection } from './components/HeritageSection';
import { AvgcJhSection } from './components/AvgcJhSection';
import { InitiativesAndEvents } from './components/InitiativesAndEvents';
import { MembershipAndFooter } from './components/MembershipAndFooter';

export function App() {
  return (
    <div id="top" className="min-h-screen w-full">
      <Navbar />
      <SohraiHero />
      <IndustryEcosystemSection />
      <AboutSection />
      <HeritageSection />
      <AvgcJhSection />
      <InitiativesAndEvents />
      <MembershipAndFooter />
    </div>
  );
}

export default App;
