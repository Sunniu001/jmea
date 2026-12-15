interface AvgcVertical {
  code: string;
  title: string;
  description: string;
}

const AVGC_VERTICALS: AvgcVertical[] = [
  {
    code: '01',
    title: 'Animation',
    description:
      'From feature animation to episodic IP, connecting studios, artists, and academies to build original animated storytelling from Jharkhand.',
  },
  {
    code: '02',
    title: 'Visual Effects',
    description:
      'Photoreal compositing, CGI environments, and global post-production pipelines backed by shared talent and render infrastructure.',
  },
  {
    code: '03',
    title: 'Gaming',
    description:
      'Indie game studios, real-time Unreal and Unity pipelines, narrative design, esports, and interactive cross-platform worlds.',
  },
  {
    code: '04',
    title: 'Comics & Graphic IP',
    description:
      'Independent publishers, sequential artists, and illustrators translating Jharkhand folklore and contemporary voices into global graphic IP.',
  },
  {
    code: '05',
    title: 'Extended Reality (XR)',
    description:
      'AR, VR, spatial computing, and immersive installations preserving indigenous art forms and industrial heritage in real-time 3D.',
  },
  {
    code: '06',
    title: 'Artificial Intelligence',
    description:
      'Generative pre-visualization, pipeline automation, and creator-first ethical AI standards empowering regional studios.',
  },
  {
    code: '07',
    title: 'Virtual Production',
    description:
      'LED volume stages, motion capture labs, and real-time cinematography workflows bringing global production standards to Ranchi.',
  },
  {
    code: '08',
    title: 'Digital Content & IP',
    description:
      'Creators, sound designers, and interactive storytellers building sustainable, IP-driven digital media houses across Eastern India.',
  },
];

const REGIONAL_BOOTCAMPS = [
  { city: 'Ranchi', focus: 'Unreal Engine, Virtual Production & Game Jam' },
  { city: 'Jamshedpur', focus: 'Real-Time 3D, Industrial XR & Shader Craft' },
  { city: 'Dhanbad', focus: 'VFX Compositing & Motion Capture Pipelines' },
  { city: 'Bokaro', focus: 'Character Animation, Rigging & Storyboarding' },
  { city: 'Hazaribagh', focus: 'Cultural IP Digitization & Folk Art Look-Dev' },
];

interface AvgcJhPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateContact: () => void;
}

export function AvgcJhPage({ onNavigateHome, onNavigateContact }: AvgcJhPageProps) {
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
            <span>Back to Home</span>
          </button>

          <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-stone-400">
            RANCHI &bull; JAMSHEDPUR &bull; DHANBAD &bull; BOKARO
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="border-b border-white/10 bg-gradient-to-b from-[#160e20] to-[#120c18]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#149e96]" />
                <span className="font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase text-stone-300">
                  AVGC-JH &bull; JMEA FLAGSHIP VERTICAL
                </span>
              </div>

              <h1 className="mt-4 font-sans text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl">
                Imagine. Build.{' '}
                <span className="text-amber-400">Show the world</span> from Jharkhand.
              </h1>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-stone-300">
                AVGC-JH is JMEA&apos;s dedicated industry vertical for Animation, Visual
                Effects, Gaming, Comics, Extended Reality, and AI-assisted production—aligning
                state policy, studio infrastructure, and regional talent for global markets.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigateHome('membership')}
                  className="inline-flex items-center justify-center rounded-md bg-[#8b2612] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#a22f18] cursor-pointer"
                >
                  Become a Member
                </button>
                <a
                  href="https://zurora.space"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md border border-white/25 bg-white/[0.04] px-6 py-3 text-[13px] font-medium text-stone-100 transition-colors hover:border-white/50 hover:bg-white/[0.09]"
                >
                  Join Community
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#08050b] shadow-2xl">
                <img
                  src="/assets/avgc-studio.jpg"
                  alt="AVGC-JH LED volume virtual production studio"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About AVGC-JH + Snapshot Metrics */}
      <section className="border-b border-[#eadfd5] bg-[#FBF5ED] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                ABOUT AVGC-JH
              </p>
              <h2 className="mt-3 font-sans text-3xl font-bold leading-[1.14] tracking-[-0.02em] sm:text-4xl">
                Building Jharkhand&apos;s Creative-Technology Ecosystem
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#5c514b]">
                We represent the studios, independent creators, founders, educators, and
                technologists shaping Jharkhand&apos;s next-generation digital media economy—bringing
                global production standards to local teams while ensuring regional storytellers
                can build sustainable careers at home.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-3 gap-4 rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-6">
                <div>
                  <p className="font-sans text-3xl font-bold text-[#992d17]">24</p>
                  <p className="mt-1 text-xs text-[#5c514b]">Districts Reach</p>
                </div>
                <div>
                  <p className="font-sans text-3xl font-bold text-[#0f766e]">08</p>
                  <p className="mt-1 text-xs text-[#5c514b]">Core Verticals</p>
                </div>
                <div>
                  <p className="font-sans text-3xl font-bold text-[#b45309]">04</p>
                  <p className="mt-1 text-xs text-[#5c514b]">Regional Hubs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08 Core AVGC-JH Verticals */}
      <section className="bg-[#FBF5ED] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
              AVGC-JH VERTICALS
            </p>
            <h2 className="mt-2.5 font-sans text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
              Eight Disciplines Driving Digital Storytelling
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AVGC_VERTICALS.map((v) => (
              <article
                key={v.code}
                className="flex flex-col justify-between rounded-xl border border-[#e8dcd1] bg-[#fffcf9] p-6 transition-all duration-200 hover:border-[#cdb59f] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#992d17]">
                      {v.code}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest uppercase text-[#7a6d65]">
                      VERTICAL
                    </span>
                  </div>
                  <h3 className="mt-3 font-sans text-[17px] font-bold text-[#1c1614]">
                    {v.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#5c514b]">
                    {v.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Policy & Industry Snapshot (Dark Band) */}
      <section className="border-y border-white/10 bg-[#120e0d] text-stone-100">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#149e96]">
                POLICY &amp; INFRASTRUCTURE
              </p>
              <h2 className="mt-3 font-sans text-3xl font-bold leading-[1.12] text-white sm:text-4xl">
                Built for Global Co-Production from Jharkhand
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-stone-300">
                AVGC-JH works alongside policymakers, academic institutions, and industry
                anchors to establish single-window production clearances, co-production
                incentives, shared render and motion-capture labs, and studio incubation.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-sans text-2xl font-bold text-amber-400 sm:text-3xl">
                  ₹40k Cr
                </p>
                <p className="mt-1.5 text-xs text-stone-300">
                  Projected Indian AVGC-XR market opportunity by 2030
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-sans text-2xl font-bold text-[#149e96] sm:text-3xl">
                  20M+
                </p>
                <p className="mt-1.5 text-xs text-stone-300">
                  Creative professionals globally across AVGC-XR pipelines
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-sans text-2xl font-bold text-white sm:text-3xl">
                  04 Hubs
                </p>
                <p className="mt-1.5 text-xs text-stone-300">
                  Ranchi, Jamshedpur, Dhanbad &amp; Bokaro talent corridors
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-sans text-2xl font-bold text-[#ef6c22] sm:text-3xl">
                  100%
                </p>
                <p className="mt-1.5 text-xs text-stone-300">
                  Creator-first IP &amp; ethical cultural heritage attribution
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Bootcamps & Contact CTA */}
      <section className="bg-[#FBF5ED] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#eadfd5] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                TALENT &amp; TRAINING CORRIDORS
              </p>
              <h2 className="mt-2 font-sans text-2xl font-bold sm:text-3xl">
                District Bootcamps &amp; Studio Workshops
              </h2>
            </div>
            <button
              type="button"
              onClick={onNavigateContact}
              className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#992d17] hover:underline cursor-pointer"
            >
              Partner With AVGC-JH &rarr;
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {REGIONAL_BOOTCAMPS.map((item) => (
              <div
                key={item.city}
                className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-5"
              >
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#992d17]">
                  {item.city}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5c514b]">
                  {item.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
