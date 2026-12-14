const INITIATIVES = [
  {
    category: 'SKILL DEVELOPMENT',
    title: 'District Creative Bootcamps',
    summary:
      'Hands-on 3D modeling, look-dev, game art, and compositing residencies across Ranchi, Jamshedpur, Dhanbad, and Hazaribagh.',
  },
  {
    category: 'ACADEMIC ALIGNMENT',
    title: 'Campus-to-Studio Guild Bridge',
    summary:
      'Industry-mentored capstone pipelines connecting engineering and fine-arts graduates directly with member production houses.',
  },
  {
    category: 'ENTREPRENEURSHIP',
    title: 'Founder & Indie IP Grants',
    summary:
      'Seed-stage pitch clinics, legal IP clinics, and co-working studio access for first-time animation and game founders.',
  },
  {
    category: 'COLLABORATION',
    title: 'National & Global Co-Productions',
    summary:
      'Structured vendor matchmaking and cross-border outsourcing fellowships for Jharkhand-based VFX and animation teams.',
  },
];

const EVENTS = [
  {
    date: 'MARCH 2027',
    location: 'RANCHI',
    type: 'FLAGSHIP SUMMIT',
    title: 'Jharkhand AVGC-XR & Heritage IP Conclave',
    description:
      'Three days of studio showcases, real-time Unreal/Blender masterclasses, investor roundtables, and tribal art-to-IP exhibitions.',
  },
  {
    date: 'JANUARY 2027',
    location: 'JAMSHEDPUR',
    type: 'GAME JAM',
    title: 'Chotanagpur Indie Game & Interactive Jam',
    description:
      '48-hour rapid prototyping sprint building playable prototypes rooted in regional folklore and environmental storytelling.',
  },
  {
    date: 'DECEMBER 2026',
    location: 'HAZARIBAGH',
    type: 'FIELD RESIDENCY',
    title: 'Sohrai & Khovar Photogrammetry Archive',
    description:
      'Collaborative documentation workshop with master artisans creating ethically licensed 3D surface and motif datasets.',
  },
];

export function InitiativesAndEvents() {
  return (
    <>
      {/* Initiatives */}
      <section id="initiatives" className="bg-[#fcf6f0] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#eadfd5] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                INITIATIVES &amp; PROGRAMS
              </p>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
                Investing in Talent, Craft &amp; Studio Longevity
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#5c514b]">
              Continuous programs designed to turn individual creative passion into sustainable
              studio enterprises.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {INITIATIVES.map((item, idx) => (
              <div
                key={item.title}
                className="flex gap-5 border-l-2 border-[#992d17]/30 pl-5 transition-colors hover:border-[#992d17]"
              >
                <span className="font-mono text-xs font-semibold text-[#992d17]">
                  0{idx + 1}
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#7a6d65]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-sans text-lg font-bold text-[#1c1614]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#5c514b]">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events & News */}
      <section
        id="events"
        className="border-t border-[#eadfd5] bg-[#f7efe6] text-[#1c1614]"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                EVENTS &amp; DISPATCHES
              </p>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
                Upcoming Summits &amp; Association News
              </h2>
            </div>
            <a
              href="#contact"
              className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#992d17] hover:underline"
            >
              Submit an Event &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {EVENTS.map((ev) => (
              <article
                key={ev.title}
                className="flex flex-col justify-between rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#7a6d65]">
                    <span>
                      {ev.date} &bull; {ev.location}
                    </span>
                    <span className="rounded bg-[#992d17]/10 px-2 py-0.5 text-[#992d17]">
                      {ev.type}
                    </span>
                  </div>
                  <h3 className="mt-4 font-sans text-lg font-bold leading-snug text-[#1c1614]">
                    {ev.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#5c514b]">
                    {ev.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#eadfd5] pt-4">
                  <a
                    href="#membership"
                    className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#1c1614] hover:text-[#992d17]"
                  >
                    Register Interest &rarr;
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
