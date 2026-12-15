interface AvgcSpotlightSectionProps {
  onNavigateAvgc?: () => void;
}

export function AvgcSpotlightSection({ onNavigateAvgc }: AvgcSpotlightSectionProps) {
  return (
    <section
      id="avgc-jh"
      className="relative overflow-hidden bg-[#120e0d] text-stone-100"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Editorial Column (Image 3 + Image 4) */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#149e96]" />
              <span className="font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase text-stone-300">
                FLAGSHIP INDUSTRY VERTICAL &bull; #1
              </span>
            </div>

            <h2 className="mt-4 font-sans text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.65rem]">
              AVGC-JH: Animation, VFX, Gaming &amp; Comics for Jharkhand
            </h2>

            <p className="mt-3 font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-amber-300/90">
              IMAGINING THE FUTURE OF CREATIVE TECHNOLOGY.
            </p>

            <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-stone-300/90">
              As JMEA&apos;s inaugural dedicated vertical, AVGC-JH aligns state-level creative
              policy, studio co-production incentives, and specialized talent labs to position
              Jharkhand on the global digital entertainment map.
            </p>

            {/* 3-Column Metadata Strip (Image 3) */}
            <div className="mt-7 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div>
                <h3 className="font-sans text-[13px] font-semibold text-white">
                  Policy Framework
                </h3>
                <p className="mt-1 text-[12px] leading-relaxed text-stone-400">
                  Co-production rebates &amp; studio grants
                </p>
              </div>
              <div>
                <h3 className="font-sans text-[13px] font-semibold text-white">Talent Labs</h3>
                <p className="mt-1 text-[12px] leading-relaxed text-stone-400">
                  Real-time 3D, mocap &amp; XR bootcamps
                </p>
              </div>
              <div>
                <h3 className="font-sans text-[13px] font-semibold text-white">Original IP</h3>
                <p className="mt-1 text-[12px] leading-relaxed text-stone-400">
                  Sohrai &amp; Khovar-inspired global stories
                </p>
              </div>
            </div>

            {/* Teal CTA */}
            <div className="mt-8">
              <a
                href="#/avgc-jh"
                onClick={(e) => {
                  if (onNavigateAvgc) {
                    e.preventDefault();
                    onNavigateAvgc();
                  }
                }}
                className="inline-flex items-center gap-2 rounded-md bg-[#0f766e] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#149e96]"
              >
                <span>&rarr; Read AVGC-JH Mandate</span>
              </a>
            </div>
          </div>

          {/* Right Studio Visual (Image 3 + Image 4) */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#08050b] shadow-2xl shadow-black/50">
              <img
                src="/assets/avgc-studio.jpg"
                alt="AVGC-JH LED volume virtual production and animation studio"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.16em] uppercase text-stone-400">
              <span>ANIMATION / VFX / GAMING / COMICS / XR</span>
              <span className="text-amber-300/80">AVGC-JH SPOTLIGHT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
