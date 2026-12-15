import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { SohraiHero } from './components/SohraiHero';
import { IndustryEcosystemSection } from './components/IndustryEcosystemSection';
import { AboutSection } from './components/AboutSection';
import { TeamSection } from './components/TeamSection';
import { AvgcSpotlightSection } from './components/AvgcSpotlightSection';
import { InitiativesAndEvents } from './components/InitiativesAndEvents';
import { MembershipSection, PartnersAndFooter } from './components/MembershipAndFooter';
import { MembershipDetailPage } from './components/MembershipDetailPage';
import { getMembershipBySlug, MembershipSlug } from './data/memberships';

function parseMembershipFromHash(hash: string): MembershipSlug | null {
  const match = hash.match(/^#\/membership\/([a-z-]+)$/i);
  if (!match) return null;
  const found = getMembershipBySlug(match[1].toLowerCase());
  return found ? found.slug : null;
}

export function App() {
  const [activeMembershipSlug, setActiveMembershipSlug] = useState<MembershipSlug | null>(() =>
    parseMembershipFromHash(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => {
      const slug = parseMembershipFromHash(window.location.hash);
      setActiveMembershipSlug(slug);
      if (slug) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectMembership = useCallback((slug: MembershipSlug) => {
    window.location.hash = `#/membership/${slug}`;
    setActiveMembershipSlug(slug);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => {
      const wasOnDetail = activeMembershipSlug !== null;
      if (wasOnDetail) {
        setActiveMembershipSlug(null);
        window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#top');
      }

      if (sectionId) {
        const scrollToTarget = () => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        };
        if (wasOnDetail) {
          requestAnimationFrame(() => requestAnimationFrame(scrollToTarget));
        } else {
          scrollToTarget();
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeMembershipSlug]
  );

  const activeCategory = activeMembershipSlug
    ? getMembershipBySlug(activeMembershipSlug)
    : undefined;

  return (
    <div id="top" className="min-h-screen w-full">
      <Navbar onNavigateHome={activeCategory ? handleNavigateHome : undefined} />

      {activeCategory ? (
        <>
          <MembershipDetailPage
            category={activeCategory}
            onNavigateHome={handleNavigateHome}
            onSelectMembership={handleSelectMembership}
          />
          <PartnersAndFooter onNavigateHome={handleNavigateHome} />
        </>
      ) : (
        <>
          <SohraiHero />
          <IndustryEcosystemSection />
          <AboutSection />
          <AvgcSpotlightSection />
          <InitiativesAndEvents />
          <MembershipSection onSelectMembership={handleSelectMembership} />
          <TeamSection />
          <PartnersAndFooter />
        </>
      )}
    </div>
  );
}

export default App;
