import { MEMBERSHIP_CATEGORIES, MembershipSlug } from '../data/memberships';

const CORE_VERTICALS = [
  {
    code: '01',
    badge: '01 • ANIMATION',
    name: '2D, 3D & Stop Motion',
    badgeColor: '#6b42c8',
    spanClass: 'md:col-span-7',
    image: '/assets/vertical-animation.jpg',
    detail:
      'Stylized character craft, feature animation, and episodic IP built for national and international audiences.',
  },
  {
    code: '02',
    badge: '02 • VFX & CGI',
    name: 'Visual Effects & CGI',
    badgeColor: '#df6b26',
    spanClass: 'md:col-span-5',
    image: '/assets/vertical-vfx.jpg',
    detail:
      'Photoreal environments, simulation, look-development, and global post-production pipelines.',
  },
  {
    code: '03',
    badge: '03 • GAMING',
    name: 'Interactive Worlds',
    badgeColor: '#149e96',
    spanClass: 'md:col-span-5',
    image: '/assets/vertical-gaming.jpg',
    detail:
      'Indie studios, real-time game engines, and narrative design across cross-platform worlds.',
  },
  {
    code: '04',
    badge: '04 • COMICS & ILLUSTRATION',
    name: 'Graphic Novels & Visual IP',
    badgeColor: '#2563eb',
    spanClass: 'md:col-span-7',
    image: '/assets/vertical-comics.jpg',
    detail:
      'Sequential art and contemporary illustration reimagining Jharkhand folklore for global readers.',
  },
  {
    code: '05',
    badge: '05 • XR / AR / VR',
    name: 'Spatial Experiences & Virtual Production',
    badgeColor: '#0f766e',
    spanClass: 'md:col-span-12',
    image: '/assets/vertical-xr.jpg',
    detail:
      'Extended reality installations, LED volume virtual production, and living cultural heritage archives.',
  },
];

const WHY_JHARKHAND_PILLARS = [
  {
    title: 'Living Visual Culture',
    description:
      'Sohrai, Khovar, Dokra, and Chhau offer an authentic, deeply rooted aesthetic language that can distinguish original IP on international stages.',
  },
  {
    title: 'Emerging Technical & Artistic Talent',
    description:
      'A growing base of engineering graduates, fine-arts practitioners, and self-taught 3D/game creators across Ranchi, Jamshedpur, Dhanbad, and Bokaro.',
  },
  {
    title: 'Greenfield Studio Opportunity',
    description:
      'Competitive operating costs and room to build purpose-built post-production, animation, and interactive studios without metro congestion.',
  },
  {
    title: 'Untapped Regional Narratives',
    description:
      'Stories from Chotanagpur\u2019s forests, industrial towns, and folk traditions remain largely unexplored in global animation, games, and XR.',
  },
];

const ECOSYSTEM_PILLARS = [
  {
    label: 'STUDIOS',
    description:
      'Supporting studio formation, pipeline readiness, and national/international co-production visibility.',
  },
  {
    label: 'CREATORS',
    description:
      'Connecting independent animators, VFX artists, game developers, and comic creators with peer networks and projects.',
  },
  {
    label: 'EDUCATION',
    description:
      'Aligning academic curricula with real-time tools, portfolio standards, and studio mentorship.',
  },
  {
    label: 'INFRASTRUCTURE',
    description:
      'Advocating for shared render, motion-capture, and collaborative studio facilities across Jharkhand.',
  },
  {
    label: 'INVESTMENT',
    description:
      'Facilitating dialogue with investors, publishers, and technology partners looking at Eastern India.',
  },
];

const CONFIRMED_EVENTS = [
  {
    status: 'SCHEDULED',
    date: 'MARCH 2027 \u2022 RANCHI',
    title: 'Chotanagpur Indie Game & Interactive Jam',
    description:
      '48-hour rapid prototyping sprint in Ranchi building playable prototypes rooted in regional folklore and environmental storytelling.',
  },
  {
    status: 'SCHEDULED',
    date: 'DECEMBER 2027 \u2022 RANCHI',
    title: 'Jharkhand AVGC-XR & Heritage IP Conclave',
    description:
      'Studio showcases, real-time Unreal/Blender masterclasses, investor roundtables, and tribal art-to-IP exhibitions.',
  },
];

const PROPOSED_INITIATIVES = [
  {
    status: 'PROPOSED',
    title: 'District AVGC-XR Skill Bootcamps',
    description:
      'Hands-on regional workshops in Blender, Unreal Engine, game art, and compositing across Ranchi, Jamshedpur, Dhanbad, and Bokaro.',
  },
  {
    status: 'PROPOSED',
    title: 'Campus-to-Studio Guild Bridge',
    description:
      'Industry-mentored capstone pipelines connecting educational organization members with JMEA studios for internships and live projects.',
  },
  {
    status: 'PROPOSED',
    title: 'Shared Production & Render Lab',
    description:
      'Feasibility roadmap for shared motion-capture, photogrammetry, and cloud-render access for emerging indie teams.',
  },
];

const CONFIRMED_PARTNERS = [
  { name: 'Zuraverse', logo: '/assets/partner-zuraverse.jpg', surface: 'bg-black' },
  {
    name: 'Vayuora Media Agency',
    logo: '/assets/partner-vayuora.png',
    surface: 'bg-white',
  },
  { name: 'GR8 Designs', logo: '/assets/partner-gr8designs.png', surface: 'bg-white' },
];

interface AvgcJhPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateContact: () => void;
  onSelectMembership: (slug: MembershipSlug) => void;
}

export function AvgcJhPage({
  onNavigateHome,
  onNavigateContact,
  onSelectMembership,
}: AvgcJhPageProps) {
  return (
    <main className="min-h-screen bg-[#120c18] pt-20 text-stone-100">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-white/10 bg-[#0d0812]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => onNavigateHome('avgc-jh')}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-stone-300 transition-colors hover:text-amber-300 cursor-pointer"
          >
            <span>&larr;</span>
            <span>Back to JMEA Home</span>
          </button>

          <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-stone-400">
            A DEDICATED VERTICAL OF JMEA
          </span>
        </div>
      </div>

      {/* 01. HERO — AVGC-JH Identity + Central Proposition */}
      <section className="relative overflow-hidden border-b border-[#d8c4ad] bg-[#f4e4cd] text-[#2b170e]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#5c220c]/20 bg-[#fffaf2]/80 px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#e11d48]" />
                <span className="h-2 w-2 rounded-full bg-[#0284c7]" />
                <span className="h-2 w-2 rounded-full bg-[#eab308]" />
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#5c220c]">
                  01 &bull; JMEA INDUSTRY VERTICAL
                </span>
              </div>

              <h1 className="mt-5 font-sans text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-[#2b170e] sm:text-4xl lg:text-[2.75rem]">
                Building Jharkhand into a destination for creative technology, digital
                storytelling and the AVGC industry.
              </h1>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#5c3d2e]">
                AVGC-JH is the dedicated Animation, Visual Effects, Gaming, Comics, and
                Extended Reality vertical of the Jharkhand Media &amp; Entertainment Association
                (JMEA)—uniting studio craft with Jharkhand&apos;s living cultural motifs.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigateHome('membership')}
                  className="inline-flex items-center justify-center rounded-md bg-[#72290d] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#8b2612] cursor-pointer"
                >
                  Become a JMEA Member
                </button>
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="inline-flex items-center justify-center rounded-md border border-[#5c220c]/30 bg-white/70 px-6 py-3 text-[13px] font-semibold text-[#2b170e] transition-colors hover:bg-white cursor-pointer"
                >
                  Collaborate with AVGC-JH
                </button>
              </div>
            </div>

            {/* Official AVGC-JH Logo Showcase */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#5c220c]/20 bg-[#ebd2b0] shadow-xl shadow-[#5c220c]/10">
                <img
                  src="/assets/avgc-jh-logo.jpg"
                  alt="AVGC-JH Official Logo featuring JH tribal Sohrai motif"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. ABOUT AVGC-JH — Role, Mission & Vision */}
      <section className="border-b border-[#eadfd5] bg-[#FBF5ED] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                02 &bull; ABOUT AVGC-JH
              </p>
              <h2 className="mt-2.5 font-sans text-3xl font-bold leading-[1.14] tracking-[-0.02em] sm:text-4xl">
                JMEA&apos;s Specialized Creative-Tech Vertical
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#5c514b]">
                Operating within the institutional framework of JMEA, AVGC-JH serves as the
                focused forum for studios, practitioners, educators, and technologists working
                in Animation, VFX, Gaming, Comics, and Extended Reality across Jharkhand.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-6">
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#992d17]">
                  OUR MISSION
                </span>
                <p className="mt-3 text-[14px] leading-relaxed text-[#463c37]">
                  Strengthen studio capabilities, foster industry–academia skill pipelines,
                  and represent Jharkhand&apos;s AVGC-XR practitioners in policy and market
                  forums under JMEA.
                </p>
              </div>
              <div className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-6">
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#0f766e]">
                  OUR VISION
                </span>
                <p className="mt-3 text-[14px] leading-relaxed text-[#463c37]">
                  Position Jharkhand as a recognized, creator-first destination for digital
                  storytelling, original IP, and creative technology in India and beyond.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. INDUSTRY VERTICALS — Image-Led Bento Grid */}
      <section className="border-b border-[#eadfd5] bg-[#FBF5ED] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                03 &bull; INDUSTRY VERTICALS
              </p>
              <h2 className="mt-2.5 font-sans text-3xl font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[#1c1614] sm:text-4xl">
                Five Disciplines. One Creative Ecosystem.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="max-w-md text-sm leading-relaxed text-[#5c514b] lg:ml-auto">
                Each vertical carries its own craft, pipeline, and cultural signature—from
                stylized animation to real-time spatial experiences.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            {CORE_VERTICALS.map((v) => (
              <article
                key={v.code}
                className={`group relative h-72 overflow-hidden rounded-2xl bg-[#0e0914] shadow-md sm:h-80 ${v.spanClass}`}
              >
                <img
                  src={v.image}
                  alt={v.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Cinematic dark gradient scrim for crisp text legibility */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(8,5,14,0.22) 0%, rgba(8,5,14,0.18) 38%, rgba(8,5,14,0.86) 82%, rgba(8,5,14,0.96) 100%)',
                  }}
                  aria-hidden="true"
                />

                {/* Top Pill Badge */}
                <div className="relative z-10 flex items-center justify-between p-5">
                  <span
                    className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-white shadow-sm"
                    style={{ backgroundColor: v.badgeColor }}
                  >
                    {v.badge}
                  </span>
                </div>

                {/* Bottom Overlay Title & Copy */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                  <h3 className="font-sans text-xl font-bold text-white sm:text-2xl">
                    {v.name}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-stone-200/90">
                    {v.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04. WHY JHARKHAND */}
      <section className="bg-[#120e0d] text-stone-100">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#eab308]">
                04 &bull; WHY JHARKHAND
              </p>
              <h2 className="mt-2.5 font-sans text-3xl font-bold leading-[1.14] text-white sm:text-4xl">
                Cultural Depth Meets Emerging Digital Craft
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-stone-300">
                Jharkhand&apos;s artistic heritage and growing youth talent pool offer a
                distinctive foundation for original studios and creative-tech enterprises.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {WHY_JHARKHAND_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <h3 className="font-sans text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-stone-300/85">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05. ECOSYSTEM DEVELOPMENT */}
      <section className="border-b border-[#eadfd5] bg-[#FBF5ED] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
              05 &bull; ECOSYSTEM DEVELOPMENT
            </p>
            <h2 className="mt-2.5 font-sans text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
              Five Building Blocks of a Sustainable Industry
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ECOSYSTEM_PILLARS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-5"
              >
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#992d17]">
                  {item.label}
                </p>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[#5c514b]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06. SKILLS & EDUCATION + 07. POLICY & ADVOCACY */}
      <section className="border-b border-[#eadfd5] bg-[#f7efe6] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* 06. Skills & Education */}
            <div className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-7 sm:p-8">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#0f766e]">
                06 &bull; SKILLS &amp; EDUCATION
              </p>
              <h2 className="mt-2.5 font-sans text-2xl font-bold text-[#1c1614]">
                Training, Workshops &amp; Industry–Academia Collaboration
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#5c514b]">
                Through JMEA&apos;s Educational Organization and Student membership pathways,
                AVGC-JH connects universities, colleges, and training institutes directly with
                studios for curriculum alignment, faculty orientation, live projects, and
                internship exposure.
              </p>
              <button
                type="button"
                onClick={() => onSelectMembership('educational')}
                className="mt-5 font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#0f766e] hover:underline cursor-pointer"
              >
                Explore Educational Membership &rarr;
              </button>
            </div>

            {/* 07. Policy & Advocacy */}
            <div className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-7 sm:p-8">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                07 &bull; POLICY &amp; ADVOCACY
              </p>
              <h2 className="mt-2.5 font-sans text-2xl font-bold text-[#1c1614]">
                Industry Representation &amp; Policy Dialogue
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#5c514b]">
                AVGC-JH articulates the collective needs of Jharkhand&apos;s animation, VFX,
                gaming, comics, and XR studios in industry consultations—advocating for
                clearer production frameworks, studio incentives, and regional cluster
                development.
              </p>
              <button
                type="button"
                onClick={onNavigateContact}
                className="mt-5 font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#992d17] hover:underline cursor-pointer"
              >
                Connect on Policy Working Groups &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 08. INITIATIVES & PROGRAMMES (Confirmed vs Proposed) */}
      <section className="border-b border-[#eadfd5] bg-[#FBF5ED] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
              08 &bull; INITIATIVES &amp; PROGRAMMES
            </p>
            <h2 className="mt-2.5 font-sans text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
              Scheduled Programmes &amp; Proposed Roadmap
            </h2>
            <p className="mt-2.5 text-sm text-[#5c514b]">
              Distinguishing confirmed JMEA calendar events from proposed ecosystem
              programmes currently in planning.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Scheduled / Confirmed */}
            <div className="space-y-4 lg:col-span-5">
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#0f766e]">
                SCHEDULED EVENTS
              </p>
              {CONFIRMED_EVENTS.map((ev) => (
                <div
                  key={ev.title}
                  className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-6"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                    <span className="text-[#7a6d65]">{ev.date}</span>
                    <span className="rounded bg-[#0f766e]/10 px-2 py-0.5 font-semibold text-[#0f766e]">
                      {ev.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-sans text-base font-bold text-[#1c1614]">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#5c514b]">
                    {ev.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Proposed Initiatives */}
            <div className="space-y-4 lg:col-span-7">
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#b45309]">
                PROPOSED INITIATIVES (IN PLANNING)
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {PROPOSED_INITIATIVES.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-dashed border-[#d7c4b2] bg-[#fffcf9]/80 p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-sans text-[15px] font-bold text-[#1c1614]">
                        {item.title}
                      </h3>
                      <span className="shrink-0 rounded bg-[#b45309]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#b45309]">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#5c514b]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09. MEMBERSHIP — Official JMEA Categories */}
      <section className="bg-[#120c18] text-stone-100">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#ef6c22]">
              09 &bull; MEMBERSHIP
            </p>
            <h2 className="mt-2.5 font-sans text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              Join AVGC-JH Through Official JMEA Membership
            </h2>
            <p className="mt-3 text-sm text-stone-300">
              Participation in AVGC-JH is open to all studios, educational institutions,
              professionals, students, and veterans registered under JMEA&apos;s five
              official membership categories.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MEMBERSHIP_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onSelectMembership(cat.slug)}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-5 text-left transition-colors hover:border-amber-400/45 cursor-pointer"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-amber-400">
                    {cat.shortLabel}
                  </span>
                  <h3 className="mt-2 font-sans text-[15px] font-bold text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-2 font-sans text-lg font-bold text-stone-100">
                    {cat.fee}
                  </p>
                  <p className="text-[11px] text-stone-400">{cat.billingCycle}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider text-amber-300">
                  <span>View Details</span>
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LEADERSHIP & PARTNERS */}
      <section className="border-t border-white/10 bg-[#0d0812] text-stone-200">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-amber-400">
                10 &bull; LEADERSHIP &amp; PARTNERS
              </p>
              <h2 className="mt-2.5 font-sans text-2xl font-bold text-white sm:text-3xl">
                Guided by JMEA Governance &amp; Ecosystem Studios
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-300">
                AVGC-JH operates under JMEA&apos;s Founders, Governing Council, and Core
                Members alongside confirmed creative ecosystem partners.
              </p>
              <button
                type="button"
                onClick={() => onNavigateHome('team')}
                className="mt-5 font-mono text-xs font-medium tracking-[0.14em] uppercase text-amber-300 hover:underline cursor-pointer"
              >
                View JMEA Leadership &amp; Team &rarr;
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5 lg:col-span-7 lg:justify-end">
              {CONFIRMED_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className={`flex h-20 w-44 items-center justify-center overflow-hidden rounded-xl border border-white/15 p-3 ${partner.surface}`}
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
        </div>
      </section>

      {/* 11. JOIN AVGC-JH — Membership & Collaboration CTA */}
      <section className="bg-[#FBF5ED] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#e4d5c7] bg-[#f4e4cd] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#72290d]">
                11 &bull; JOIN AVGC-JH
              </p>
              <h2 className="mt-2 font-sans text-2xl font-bold text-[#2b170e] sm:text-3xl">
                Build Jharkhand&apos;s Creative Technology Future Together
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5c3d2e]">
                Apply for JMEA membership, propose a workshop or studio collaboration, or
                connect with peers across the creative community.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateHome('membership')}
                className="rounded-md bg-[#72290d] px-5 py-3 text-xs font-semibold tracking-wider uppercase text-white transition-colors hover:bg-[#8b2612] cursor-pointer"
              >
                Become a Member
              </button>
              <button
                type="button"
                onClick={onNavigateContact}
                className="rounded-md border border-[#5c220c]/30 bg-white px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#2b170e] transition-colors hover:bg-[#fcf6f0] cursor-pointer"
              >
                Contact Secretariat
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
