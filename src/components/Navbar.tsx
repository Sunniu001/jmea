import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Industries', id: 'industries' },
  { label: 'About', id: 'about' },
  { label: 'AVGC-JH', id: 'avgc-jh' },
  { label: 'Events', id: 'events' },
  { label: 'Membership', id: 'membership' },
  { label: 'Team', id: 'team' },
  { label: 'Contact', id: 'contact' },
];

interface NavbarProps {
  onNavigateHome?: (sectionId?: string) => void;
  onNavigateContact?: () => void;
  onNavigateAvgc?: () => void;
}

export function Navbar({
  onNavigateHome,
  onNavigateContact,
  onNavigateAvgc,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setMobileOpen(false);
    if (sectionId === 'contact' && onNavigateContact) {
      e.preventDefault();
      onNavigateContact();
      return;
    }
    if (sectionId === 'avgc-jh' && onNavigateAvgc) {
      e.preventDefault();
      onNavigateAvgc();
      return;
    }
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(sectionId);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/[0.08] bg-[#140f0d]/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Official JMEA Horizontal Logo (dark BG version) */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, 'top')}
          className="inline-flex items-center focus:outline-none"
          aria-label="JMEA — Jharkhand Media & Entertainment Association"
        >
          <img
            src="/assets/jmea-logo-horizontal.png"
            alt="JMEA — Jharkhand Media & Entertainment Association"
            className="h-14 w-auto sm:h-16"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-stone-300"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {}}
            className="transition-colors hover:text-white cursor-pointer"
          >
            Collaboration
          </button>
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#membership"
            onClick={(e) => handleNavClick(e, 'membership')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#8b2612] px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[#a22f18]"
          >
            Become a Member
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-stone-200 md:hidden"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#140f0d]/95 px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm text-stone-200">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="py-1 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="py-1 text-left transition-colors hover:text-white cursor-pointer"
            >
              Collaboration
            </button>
            <a
              href="#membership"
              onClick={(e) => handleNavClick(e, 'membership')}
              className="mt-2 inline-flex items-center justify-center rounded-md bg-[#8b2612] px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Become a Member
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
