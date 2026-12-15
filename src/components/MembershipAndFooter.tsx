import { MEMBERSHIP_CATEGORIES, MembershipSlug } from '../data/memberships';
import { SohraiBannerCta } from './SohraiBannerCta';

const ECOSYSTEM_PARTNERS = [
  {
    name: 'Zuraverse',
    logo: '/assets/partner-zuraverse.jpg',
    surfaceClass: 'bg-black border-white/15',
  },
  {
    name: 'Vayuora Media Agency',
    logo: '/assets/partner-vayuora.png',
    surfaceClass: 'bg-white border-white/20',
  },
  {
    name: 'GR8 Designs',
    logo: '/assets/partner-gr8designs.png',
    surfaceClass: 'bg-white border-white/20',
  },
];

interface MembershipSectionProps {
  onSelectMembership: (slug: MembershipSlug) => void;
}

export function MembershipSection({ onSelectMembership }: MembershipSectionProps) {
  return (
    <section id="membership" className="bg-[#120c18] text-stone-100">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#ef6c22]">
              MEMBERSHIP
            </p>
            <h2 className="mt-3 font-sans text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl">
              Join the Collective Shaping Jharkhand&apos;s Creative Future
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-stone-300/85">
              Five membership pathways uniting studios, educational institutions, independent
              professionals, students, and industry veterans across all Media &amp; Entertainment
              disciplines.
            </p>
          </div>
        </div>

        {/* 5 Compact Membership Highlight Boxes */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MEMBERSHIP_CATEGORIES.map((item) => (
            <div
              key={item.slug}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-amber-400/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-amber-400">
                    {item.shortLabel}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-stone-300">
                    {item.votingHighlight}
                  </span>
                </div>

                <h3 className="mt-2.5 font-sans text-lg font-bold text-white">
                  {item.name}
                </h3>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-sans text-2xl font-bold text-white">{item.fee}</span>
                  <span className="text-[11px] text-stone-400">{item.billingCycle}</span>
                </div>

                <p className="mt-1.5 text-xs text-stone-400">{item.audience}</p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-[13px] text-stone-300">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ef6c22]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectMembership(item.slug)}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#8b2612] px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-white transition-colors hover:bg-[#a22f18] cursor-pointer"
              >
                <span>View Full Details</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          ))}

          {/* 6th Card: Exclusive 3-Year Offer & Joining Fee (after Lifetime Membership) */}
          <div className="flex flex-col justify-between rounded-xl border border-amber-500/25 bg-white/[0.03] p-6">
            <div>
              {/* 50% Exclusive Offer Highlight */}
              <div
                className="rounded-lg p-5 text-white shadow-inner"
                style={{
                  background:
                    'linear-gradient(135deg, #d98a2b 0%, #b8491e 55%, #72290d 100%)',
                }}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-sans text-4xl font-extrabold tracking-tight text-[#120c18]">
                    50%
                  </span>
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#120c18]/90">
                    EXCLUSIVE OFFER
                  </span>
                </div>
                <p className="mt-2 text-[13px] font-medium leading-relaxed text-white/95">
                  50% reduction on 3-year memberships for Professional, Corporate, and
                  Educational annual members.
                </p>
              </div>

              {/* One-Time Joining Fee */}
              <div className="mt-5 rounded-lg border border-white/10 bg-[#0d0812]/80 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-stone-400">
                      ONE-TIME JOINING FEE
                    </p>
                    <p className="mt-1 font-sans text-2xl font-bold text-white">
                      ₹2,500<span className="text-amber-400">*</span>
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-400/25 bg-amber-400/10 font-sans text-lg font-bold text-amber-300">
                    ₹
                  </span>
                </div>
                <p className="mt-2 text-[12px] text-stone-400">
                  Applicable to all categories, in addition to membership fee.
                </p>
              </div>
            </div>

            <p className="mt-5 border-t border-white/10 pt-4 text-[11.5px] leading-relaxed text-stone-400">
              *Membership is valid for the Financial Year and is not based on the date of
              joining.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PartnersAndFooterProps {
  onNavigateHome?: (sectionId?: string) => void;
  onNavigateContact?: () => void;
  onNavigateAvgc?: () => void;
}

export function PartnersAndFooter({
  onNavigateHome,
  onNavigateContact,
  onNavigateAvgc,
}: PartnersAndFooterProps) {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: string
  ) => {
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
    <>
      {/* Partners & Creative Ecosystem */}
      <section className="border-t border-white/10 bg-[#0d0812] text-stone-300">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
          <p className="text-center font-mono text-[10px] tracking-[0.22em] uppercase text-stone-500">
            PARTNERS &amp; CREATIVE ECOSYSTEM
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
            {ECOSYSTEM_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className={`flex h-24 w-48 items-center justify-center overflow-hidden rounded-xl border p-3 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 sm:h-28 sm:w-56 ${partner.surfaceClass}`}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Super-Wide Sohrai 3D Pre-Footer Banner */}
      <SohraiBannerCta onNavigateHome={onNavigateHome} />

      {/* Footer */}
      <footer
        id="contact"
        className="relative overflow-hidden border-t border-white/10 bg-[#07040e] text-stone-400"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="#top"
                onClick={(e) => handleLinkClick(e, 'top')}
                className="inline-flex focus:outline-none"
                aria-label="JMEA — Jharkhand Media & Entertainment Association"
              >
                <img
                  src="/assets/jmea-logo-stacked.png"
                  alt="JMEA — Jharkhand Media & Entertainment Association"
                  className="h-36 w-auto sm:h-44"
                />
              </a>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-stone-400">
                Jharkhand Media &amp; Entertainment Association — advancing animation, VFX,
                gaming, comics, XR, film, and emerging creative technologies across Jharkhand.
              </p>
              <p className="mt-4 font-mono text-[11px] text-stone-500">
                RANCHI &bull; JAMSHEDPUR &bull; DHANBAD &bull; BOKARO
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-stone-300">
                NAVIGATION
              </p>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <a
                    href="#industries"
                    onClick={(e) => handleLinkClick(e, 'industries')}
                    className="hover:text-white"
                  >
                    Industries
                  </a>
                </li>
                <li>
                  <a
                    href="#avgc-jh"
                    onClick={(e) => handleLinkClick(e, 'avgc-jh')}
                    className="hover:text-white"
                  >
                    AVGC-JH
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => handleLinkClick(e, 'about')}
                    className="hover:text-white"
                  >
                    About JMEA
                  </a>
                </li>
                <li>
                  <a
                    href="#team"
                    onClick={(e) => handleLinkClick(e, 'team')}
                    className="hover:text-white"
                  >
                    Leadership &amp; Team
                  </a>
                </li>
                <li>
                  <a
                    href="#initiatives"
                    onClick={(e) => handleLinkClick(e, 'initiatives')}
                    className="hover:text-white"
                  >
                    Initiatives
                  </a>
                </li>
                <li>
                  <a
                    href="#events"
                    onClick={(e) => handleLinkClick(e, 'events')}
                    className="hover:text-white"
                  >
                    Events &amp; News
                  </a>
                </li>
                <li>
                  <a
                    href="#membership"
                    onClick={(e) => handleLinkClick(e, 'membership')}
                    className="hover:text-white"
                  >
                    Membership
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-stone-300">
                SECRETARIAT &amp; INQUIRIES
              </p>
              <div className="mt-4 space-y-2 text-xs">
                <p>Ranchi Creative Hub, Jharkhand, India</p>
                <p>
                  <a href="mailto:connect@jmea.org.in" className="text-amber-300 hover:underline">
                    connect@jmea.org.in
                  </a>
                </p>
                <p className="text-stone-500">
                  Industry Partnerships &bull; Membership Desk &bull; Press
                </p>
                {onNavigateContact && (
                  <p className="pt-2">
                    <a
                      href="#/contact"
                      onClick={(e) => handleLinkClick(e, 'contact')}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-stone-200 hover:text-amber-300"
                    >
                      <span>Open Contact Page</span>
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-bleed Edge-to-Edge Jharkhand Cultural Footer Illustration */}
        <div className="mt-10 w-full overflow-hidden">
          <img
            src="/assets/jharkhand-footer-art.jpg"
            alt="Jharkhand cultural heritage illustration"
            loading="lazy"
            className="block w-full h-auto mix-blend-lighten opacity-50"
          />
        </div>

        <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-8 lg:px-10">
          <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-stone-500 sm:flex-row sm:items-center">
            <span>
              &copy; {new Date().getFullYear()} Jharkhand Media &amp; Entertainment Association
              (JMEA). All rights reserved.
            </span>
            <span>
              Designed &amp; Developed by{' '}
              <a
                href="https://zuratech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-amber-400 transition-colors hover:text-amber-300 hover:underline"
              >
                Zura Technologies
              </a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
