import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { SohraiHero } from './components/SohraiHero';
import { IndustryEcosystemSection } from './components/IndustryEcosystemSection';
import { AboutSection } from './components/AboutSection';
import { AvgcSpotlightSection } from './components/AvgcSpotlightSection';
import { InitiativesAndEvents } from './components/InitiativesAndEvents';
import { MembershipSection, PartnersAndFooter } from './components/MembershipAndFooter';
import { TeamSection } from './components/TeamSection';
import { MembershipDetailPage } from './components/MembershipDetailPage';
import { ContactPage } from './components/ContactPage';
import { getMembershipBySlug, MembershipSlug } from './data/memberships';

type AppRoute =
  | { view: 'home' }
  | { view: 'membership'; slug: MembershipSlug }
  | { view: 'contact' };

function parseRouteFromHash(hash: string): AppRoute {
  if (/^#\/contact\/?$/i.test(hash)) {
    return { view: 'contact' };
  }
  const match = hash.match(/^#\/membership\/([a-z-]+)$/i);
  if (match) {
    const found = getMembershipBySlug(match[1].toLowerCase());
    if (found) {
      return { view: 'membership', slug: found.slug };
    }
  }
  return { view: 'home' };
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRouteFromHash(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash(window.location.hash);
      setRoute(next);
      if (next.view !== 'home') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectMembership = useCallback((slug: MembershipSlug) => {
    window.location.hash = `#/membership/${slug}`;
    setRoute({ view: 'membership', slug });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigateContact = useCallback(() => {
    window.location.hash = '#/contact';
    setRoute({ view: 'contact' });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => {
      const wasSubpage = route.view !== 'home';
      if (wasSubpage) {
        setRoute({ view: 'home' });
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
        if (wasSubpage) {
          requestAnimationFrame(() => requestAnimationFrame(scrollToTarget));
        } else {
          scrollToTarget();
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [route.view]
  );

  const activeCategory =
    route.view === 'membership' ? getMembershipBySlug(route.slug) : undefined;
  const isSubpage = route.view !== 'home';

  return (
    <div id="top" className="min-h-screen w-full">
      <Navbar
        onNavigateHome={isSubpage ? handleNavigateHome : undefined}
        onNavigateContact={handleNavigateContact}
      />

      {route.view === 'contact' ? (
        <>
          <ContactPage onNavigateHome={handleNavigateHome} />
          <PartnersAndFooter
            onNavigateHome={handleNavigateHome}
            onNavigateContact={handleNavigateContact}
          />
        </>
      ) : activeCategory ? (
        <>
          <MembershipDetailPage
            category={activeCategory}
            onNavigateHome={handleNavigateHome}
            onSelectMembership={handleSelectMembership}
          />
          <PartnersAndFooter
            onNavigateHome={handleNavigateHome}
            onNavigateContact={handleNavigateContact}
          />
        </>
      ) : (
        <>
          <SohraiHero />
          <IndustryEcosystemSection />
          <AboutSection />
          <AvgcSpotlightSection />
          <InitiativesAndEvents onNavigateContact={handleNavigateContact} />
          <MembershipSection onSelectMembership={handleSelectMembership} />
          <TeamSection />
          <PartnersAndFooter onNavigateContact={handleNavigateContact} />
        </>
      )}
    </div>
  );
}

export default App;
