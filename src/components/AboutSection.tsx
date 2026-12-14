export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[#eadfd5] bg-[#fcf6f0] text-[#1c1614]"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Editorial Column (Image 4) */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
              ABOUT JMEA
            </p>
            <h2 className="mt-3 font-sans text-3xl font-bold leading-[1.14] tracking-[-0.02em] text-[#1c1614] sm:text-4xl">
              Building Jharkhand&apos;s Creative Economy for the Global Stage
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#5c514b]">
              Founded as an industry-led collective, the Jharkhand Media &amp; Entertainment
              Association serves as the institutional bridge between regional creative talent,
              academic institutions, policy makers, and international production houses.
            </p>

            {/* Mission & Vision */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-sans text-sm font-bold text-[#1c1614]">Our Mission</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5c514b]">
                  Accelerate studio infrastructure, ethical IP creation, and world-class skill
                  pipelines across every district of Jharkhand.
                </p>
              </div>
              <div>
                <h3 className="font-sans text-sm font-bold text-[#1c1614]">Our Vision</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5c514b]">
                  Establish Jharkhand as an internationally recognized hub where indigenous
                  cultural narratives power next-generation media.
                </p>
              </div>
            </div>
          </div>

          {/* Right Ecosystem Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#e8dcd1] bg-[#fffcf9] p-6 sm:p-7">
              <div className="flex items-center justify-between pb-5 border-b border-[#eadfd5]">
                <span className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[#5c514b]">
                  ECOSYSTEM SNAPSHOT
                </span>
                <svg
                  className="h-5 w-5 text-[#992d17]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 2v20M2 12h20" />
                </svg>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <div>
                  <p className="font-sans text-2xl font-bold tracking-tight text-[#992d17] sm:text-3xl">
                    120+
                  </p>
                  <p className="mt-1.5 text-[12px] leading-snug text-[#5c514b]">
                    Member Studios &amp; Collectives
                  </p>
                </div>

                <div>
                  <p className="font-sans text-2xl font-bold tracking-tight text-[#0f766e] sm:text-3xl">
                    11
                  </p>
                  <p className="mt-1.5 text-[12px] leading-snug text-[#5c514b]">
                    Creative Industry Verticals
                  </p>
                </div>

                <div>
                  <p className="font-sans text-2xl font-bold tracking-tight text-[#b45309] sm:text-3xl">
                    04
                  </p>
                  <p className="mt-1.5 text-[12px] leading-snug text-[#5c514b]">
                    Regional Talent Hubs
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
