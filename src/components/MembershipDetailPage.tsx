import {
  MEMBERSHIP_CATEGORIES,
  MembershipCategory,
  MembershipSlug,
} from '../data/memberships';

interface MembershipDetailPageProps {
  category: MembershipCategory;
  onNavigateHome: (sectionId?: string) => void;
  onSelectMembership: (slug: MembershipSlug) => void;
}

export function MembershipDetailPage({
  category,
  onNavigateHome,
  onSelectMembership,
}: MembershipDetailPageProps) {
  const mailtoSubject = encodeURIComponent(`JMEA ${category.name} Application`);

  return (
    <main className="min-h-screen bg-[#120c18] pt-20 text-stone-100">
      {/* Category Switcher Bar */}
      <div className="border-b border-white/10 bg-[#0d0812]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => onNavigateHome('membership')}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-stone-300 transition-colors hover:text-amber-300 cursor-pointer"
          >
            <span>&larr;</span>
            <span>Back to Home</span>
          </button>

          <nav
            aria-label="Membership Categories"
            className="flex flex-wrap items-center gap-2"
          >
            {MEMBERSHIP_CATEGORIES.map((item) => {
              const active = item.slug === category.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onSelectMembership(item.slug)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#8b2612] text-white'
                      : 'border border-white/10 bg-white/[0.03] text-stone-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Hero Header for Selected Membership */}
      <section className="border-b border-white/10 bg-gradient-to-b from-[#160e20] to-[#120c18]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#ef6c22]">
                JMEA MEMBERSHIP &bull; {category.shortLabel}
              </p>
              <h1 className="mt-3 font-sans text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
                {category.name}
              </h1>
              <p className="mt-3 text-base font-medium text-amber-300/90">
                {category.audience}
              </p>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-stone-300">
                {category.summary}
              </p>
            </div>

            {/* Fee & Voting Summary Card */}
            <div className="lg:col-span-4">
              <div className="rounded-xl border border-white/15 bg-white/[0.04] p-6">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-stone-400">
                  MEMBERSHIP FEE
                </p>
                <p className="mt-2 font-sans text-3xl font-bold text-white">
                  {category.fee}
                </p>
                <p className="mt-1 text-xs text-stone-400">{category.billingCycle}</p>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-amber-400">
                    VOTING RIGHTS
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-200">
                    {category.votingRights}
                  </p>
                </div>

                <a
                  href={`mailto:connect@jmea.org.in?subject=${mailtoSubject}`}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-[#8b2612] px-5 py-3 text-xs font-semibold tracking-wider uppercase text-white transition-colors hover:bg-[#a22f18]"
                >
                  Apply for {category.shortLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Should Apply + Complete Benefits */}
      <section className="bg-[#FBF5ED] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          {/* Who Should Apply */}
          <div className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-6 sm:p-8">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
              ELIGIBILITY &bull; WHO SHOULD APPLY
            </p>
            <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-[#3d342f]">
              {category.whoShouldApply}
            </p>
          </div>

          {/* 9 Detailed Benefits */}
          <div className="mt-14">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                MEMBERSHIP BENEFITS
              </p>
              <h2 className="mt-2 font-sans text-2xl font-bold tracking-[-0.02em] text-[#1c1614] sm:text-3xl">
                What {category.name} Includes
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {category.benefits.map((benefit, idx) => (
                <article
                  key={benefit.title}
                  className="rounded-xl border border-[#e8dcd1] bg-[#fffcf9] p-6"
                >
                  <span className="font-mono text-[11px] font-semibold text-[#992d17]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-sans text-[16px] font-bold text-[#1c1614]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#5c514b]">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#e4d5c7] bg-[#f5ebe0] p-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-sans text-xl font-bold text-[#1c1614]">
                Ready to join JMEA as a {category.name.replace(' Membership', '')} Member?
              </h3>
              <p className="mt-1 text-sm text-[#5c514b]">
                Reach out to our secretariat at{' '}
                <a
                  href="mailto:connect@jmea.org.in"
                  className="font-medium text-[#992d17] hover:underline"
                >
                  connect@jmea.org.in
                </a>{' '}
                for onboarding and documentation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:connect@jmea.org.in?subject=${mailtoSubject}`}
                className="inline-flex items-center justify-center rounded-md bg-[#8b2612] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white transition-colors hover:bg-[#a22f18]"
              >
                Apply Now
              </a>
              <button
                type="button"
                onClick={() => onNavigateHome('membership')}
                className="inline-flex items-center justify-center rounded-md border border-[#cbb9a8] bg-white px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#1c1614] transition-colors hover:bg-[#fcf6f0] cursor-pointer"
              >
                Compare All Tiers
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
