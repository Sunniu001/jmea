import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Industries', href: '#industries' },
  { label: 'Heritage', href: '#heritage' },
  { label: 'AVGC-JH', href: '#avgc-jh' },
  { label: 'About', href: '#about' },
  { label: 'Membership', href: '#membership' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/[0.08] bg-[#140f0d]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Official JMEA Horizontal Logo */}
        <a
          href="#top"
          className="inline-flex items-center rounded-md bg-white px-2.5 py-1 shadow-sm focus:outline-none"
          aria-label="JMEA — Jharkhand Media & Entertainment Association"
        >
          <img
            src="/assets/jmea-logo-horizontal.png"
            alt="JMEA — Jharkhand Media & Entertainment Association"
            className="h-7 w-auto sm:h-8"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-stone-300"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#membership"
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
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#membership"
              onClick={() => setMobileOpen(false)}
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
