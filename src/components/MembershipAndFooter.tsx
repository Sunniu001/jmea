const MEMBERSHIP_TIERS = [
  {
    tier: 'STUDIO & PRODUCTION HOUSE',
    audience: 'Animation, VFX, Gaming & Film Studios',
    perks: [
      'Voting representation in JMEA & AVGC-JH policy councils',
      'Access to state co-production delegations & global trade markets',
      'Priority talent placement from JMEA-certified academies',
    ],
  },
  {
    tier: 'INDEPENDENT CREATOR & GUILD',
    audience: '3D Artists, Illustrators, Sound Designers & Directors',
    perks: [
      'Discounted workshops, render lab hours & legal IP clinics',
      'Inclusion in the official Jharkhand Creator Directory',
      'Early access to fellowships, game jams & residencies',
    ],
  },
  {
    tier: 'ACADEMIC & ECOSYSTEM PARTNER',
    audience: 'Universities, Polytechnics & Technology Providers',
    perks: [
      'Industry-validated AVGC-XR curriculum advisory',
      'Co-hosted campus hackathons & masterclasses',
      'Joint research initiatives in cultural heritage digitization',
    ],
  },
];

const ECOSYSTEM_PARTNERS = [
  'JHARKHAND FILM & AVGC CELL',
  'RANCHI DESIGN COLLECTIVE',
  'CHOTANAGPUR INDIE GUILD',
  'HAZARIBAGH HERITAGE TRUST',
  'EAST INDIA VFX NETWORK',
  'BIT & NIT CREATIVE LABS',
];

export function MembershipAndFooter() {
  return (
    <>
      {/* Membership */}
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
                Whether you run a 50-seat VFX pipeline, ship indie games, or teach character
                animation, JMEA gives your work institutional backing.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {MEMBERSHIP_TIERS.map((item) => (
              <div
                key={item.tier}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-amber-400/35"
              >
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-amber-400">
                    {item.tier}
                  </p>
                  <h3 className="mt-2 font-sans text-lg font-bold text-white">
                    {item.audience}
                  </h3>
                  <ul className="mt-5 space-y-3 border-t border-white/10 pt-5 text-[13.5px] text-stone-300">
                    {item.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ef6c22]" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center justify-center rounded-md bg-[#8b2612] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white transition-colors hover:bg-[#a22f18]"
                >
                  Apply for Membership
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners & Creative Ecosystem */}
      <section className="border-t border-white/10 bg-[#0d0812] text-stone-300">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
          <p className="text-center font-mono text-[10px] tracking-[0.22em] uppercase text-stone-500">
            PARTNERS &amp; CREATIVE ECOSYSTEM
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {ECOSYSTEM_PARTNERS.map((partner) => (
              <div
                key={partner}
                className="flex items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-4 text-center font-mono text-[10px] tracking-[0.14em] text-stone-400"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-white/10 bg-[#07040e] text-stone-400">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="inline-flex rounded-xl bg-white p-3 shadow-sm"
                aria-label="JMEA — Jharkhand Media & Entertainment Association"
              >
                <img
                  src="/assets/jmea-logo-stacked.png"
                  alt="JMEA — Jharkhand Media & Entertainment Association"
                  className="h-24 w-auto"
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
                  <a href="#industries" className="hover:text-white">
                    Industries
                  </a>
                </li>
                <li>
                  <a href="#heritage" className="hover:text-white">
                    Heritage
                  </a>
                </li>
                <li>
                  <a href="#avgc-jh" className="hover:text-white">
                    AVGC-JH
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white">
                    About JMEA
                  </a>
                </li>
                <li>
                  <a href="#initiatives" className="hover:text-white">
                    Initiatives
                  </a>
                </li>
                <li>
                  <a href="#events" className="hover:text-white">
                    Events &amp; News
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
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-stone-500 sm:flex-row sm:items-center">
            <span>
              &copy; {new Date().getFullYear()} Jharkhand Media &amp; Entertainment Association
              (JMEA). All rights reserved.
            </span>
            <span className="font-mono tracking-wider uppercase">
              Rooted in Jharkhand &bull; Built for the World
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
