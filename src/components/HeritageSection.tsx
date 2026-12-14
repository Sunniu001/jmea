export function HeritageSection() {
  return (
    <section
      id="heritage"
      className="relative overflow-hidden bg-[#0a0612] text-stone-100"
    >
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[480px] w-[480px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(217,138,43,0.45) 0%, rgba(139,38,18,0.2) 45%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#ef6c22]">
              JHARKHAND CREATIVE IDENTITY
            </p>
            <h2 className="mt-3 font-sans text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.65rem]">
              From Hazaribagh Mud Walls to Real-Time Virtual Worlds
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-stone-300/90">
              Jharkhand carries millennia of visual grammar—Sohrai harvest murals, Khovar
              comb-cut monochrome geometry, lost-wax Dokra metallurgy, and Chhau kinetic
              storytelling. JMEA treats this living heritage not as museum archive, but as
              foundational design language for animation, games, and spatial media.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-7">
              <div>
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-amber-400">
                  01 / Sohrai &amp; Khovar
                </span>
                <p className="mt-2 text-xs leading-relaxed text-stone-400">
                  Procedural shaders, stylized character silhouettes, and vector-to-3D motif
                  libraries derived with community consent.
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-sky-400">
                  02 / Dokra &amp; Chhau
                </span>
                <p className="mt-2 text-xs leading-relaxed text-stone-400">
                  Motion-captured folk choreography and oxidized bronze material studies for
                  feature VFX and interactive worlds.
                </p>
              </div>
            </div>
          </div>

          {/* Right Art-Directed Geometric Motif Panel */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#160d24] via-[#0e0919] to-[#08050f] p-8 sm:p-10">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-stone-400">
                  VISUAL LINEAGE STUDY
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-amber-300">
                  HAZARIBAGH &bull; SERAIKELA
                </span>
              </div>

              {/* Stylized Sohrai Geometric SVG Plate */}
              <div className="my-8 flex items-center justify-center">
                <svg
                  viewBox="0 0 360 180"
                  className="w-full max-w-md"
                  fill="none"
                  aria-label="Contemporary Sohrai geometric line study"
                >
                  {/* Concentric Khovar-inspired arcs */}
                  <path
                    d="M40 150 C90 40, 270 40, 320 150"
                    stroke="#d98a2b"
                    strokeWidth="1.2"
                    strokeOpacity="0.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M75 150 C115 70, 245 70, 285 150"
                    stroke="#2596ff"
                    strokeWidth="1.2"
                    strokeOpacity="0.45"
                  />
                  {/* Twin facing stylized Sohrai motifs */}
                  <path
                    d="M110 135 L138 92 L152 104 L132 135 Z"
                    fill="#992d17"
                    fillOpacity="0.85"
                    stroke="#f0be59"
                    strokeWidth="1"
                  />
                  <path
                    d="M250 135 L222 92 L208 104 L228 135 Z"
                    fill="#d98a2b"
                    fillOpacity="0.85"
                    stroke="#f0be59"
                    strokeWidth="1"
                  />
                  {/* Central Botanical Axis */}
                  <line x1="180" y1="36" x2="180" y2="148" stroke="#149e96" strokeWidth="1.6" />
                  <path
                    d="M180 58 C165 68, 165 82, 180 92 C195 82, 195 68, 180 58 Z"
                    fill="#149e96"
                    fillOpacity="0.7"
                  />
                  <circle cx="180" cy="34" r="4" fill="#ef6c22" />
                  <line x1="30" y1="150" x2="330" y2="150" stroke="rgba(255,255,255,0.2)" />
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-stone-400">
                <span>Authentic Cultural Attribution</span>
                <span className="font-mono text-[11px] text-stone-300">
                  CRAFT &rarr; SPATIAL IP
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
