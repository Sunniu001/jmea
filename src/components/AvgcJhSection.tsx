const AVGC_PILLARS = [
  {
    code: '01',
    title: 'State Policy & Production Incentives',
    detail:
      'Partnering with state departments to structure single-window film & AVGC-XR clearances, co-production rebates, and studio infrastructure grants.',
    tag: 'POLICY',
  },
  {
    code: '02',
    title: 'Studio Incubation & Shared Render Labs',
    detail:
      'Establishing shared motion-capture, photogrammetry, and cloud-render hubs in Ranchi and Jamshedpur for emerging indie teams.',
    tag: 'INFRASTRUCTURE',
  },
  {
    code: '03',
    title: 'Curriculum & Guild Certification',
    detail:
      'Aligning regional universities and polytechnics with real-world Unreal, Houdini, Blender, and Nuke production standards.',
    tag: 'TALENT',
  },
  {
    code: '04',
    title: 'Global Market & IP Syndication',
    detail:
      'Representing Jharkhand studios at international co-production markets, licensing original animated and interactive IP worldwide.',
    tag: 'EXPORT',
  },
];

export function AvgcJhSection() {
  return (
    <section
      id="avgc-jh"
      className="border-b border-[#eadfd5] bg-[#fcf6f0] text-[#1c1614]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
              AVGC-JH MISSION VERTICAL
            </p>
            <h2 className="mt-3 font-sans text-3xl font-bold leading-[1.14] tracking-[-0.02em] text-[#1c1614] sm:text-4xl">
              Jharkhand&apos;s Dedicated Animation, VFX, Gaming &amp; Comics Engine
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#5c514b]">
              AVGC-JH is JMEA&apos;s flagship industry taskforce—designed to retain regional
              creative talent, attract anchor studios, and build high-value digital IP inside
              Jharkhand.
            </p>

            <div className="mt-8 rounded-xl border border-[#e8dcd1] bg-[#fffcf9] p-5">
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#7a6d65]">
                STRATEGIC TARGETS 2026–2030
              </p>
              <div className="mt-3 flex items-baseline justify-between border-t border-[#eadfd5] pt-3">
                <span className="text-sm font-medium text-[#1c1614]">
                  Skilled AVGC-XR Practitioners
                </span>
                <span className="font-sans text-xl font-bold text-[#992d17]">25,000+</span>
              </div>
              <div className="mt-2.5 flex items-baseline justify-between border-t border-[#eadfd5] pt-2.5">
                <span className="text-sm font-medium text-[#1c1614]">
                  Dedicated Creative Tech Parks
                </span>
                <span className="font-sans text-xl font-bold text-[#0f766e]">04 Hubs</span>
              </div>
            </div>
          </div>

          {/* Right Editorial Ledger */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#e8dcd1] border-y border-[#e8dcd1]">
              {AVGC_PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-start"
                >
                  <div className="flex items-center gap-3 sm:col-span-3">
                    <span className="font-mono text-xs font-semibold text-[#992d17]">
                      {pillar.code}
                    </span>
                    <span className="rounded bg-[#efe4d8] px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#5c514b]">
                      {pillar.tag}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-sans text-[17px] font-bold text-[#1c1614]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5c514b]">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
