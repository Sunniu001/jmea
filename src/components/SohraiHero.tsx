import { useEffect, useRef, useState } from 'react';
import { JMEACinematicHero } from '../three/JMEACinematicHero';

export function SohraiHero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<JMEACinematicHero | null>(null);

  const [isLoaded, setIsLoaded] = useState(false);
  const [isCloseUp, setIsCloseUp] = useState(false);
  const [webglError, setWebglError] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let hero: JMEACinematicHero | null = null;
    try {
      hero = new JMEACinematicHero(container, canvas, {
        onReady: () => setIsLoaded(true),
      });
      engineRef.current = hero;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to initialize WebGL 3D scene.';
      setWebglError(message);
      setIsLoaded(true);
    }

    return () => {
      engineRef.current = null;
      hero?.dispose();
    };
  }, []);

  const handleToggleView = () => {
    if (!engineRef.current) return;
    const nextCloseUp = engineRef.current.toggleView();
    setIsCloseUp(nextCloseUp);
  };

  const handleIgniteEmbers = () => {
    engineRef.current?.igniteEmbers();
  };

  return (
    <section
      ref={containerRef}
      id="hero-container"
      aria-label="JMEA Sohrai Monumental 3D Hero"
    >
      {/* Loading Screen Overlay */}
      <div
        id="loader-screen"
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06030c] ${
          isLoaded ? 'fade-out pointer-events-none' : ''
        }`}
      >
        <div className="relative flex items-center justify-center w-20 h-20 mb-6">
          <div className="absolute inset-0 rounded-full border border-amber-500/20 animate-ping" />
          <div className="w-14 h-14 rounded-full border-2 border-t-amber-400 border-r-sky-400 border-b-orange-600 border-l-transparent animate-spin" />
          <span className="absolute font-display text-xs tracking-widest text-amber-300">
            JMEA
          </span>
        </div>
        <p className="font-display text-sm tracking-[0.28em] uppercase text-stone-300">
          Jharkhand Media &amp; Entertainment
        </p>
        <p id="loader-status" className="mt-2 text-xs text-stone-500 tracking-wider">
          Preparing Interactive Sohrai Sculpture...
        </p>
      </div>

      {/* Real-Time WebGL Canvas */}
      <canvas ref={canvasRef} id="webgl-canvas" />

      {/* Graceful WebGL Fallback */}
      {webglError && (
        <div className="absolute inset-0 z-[1] flex items-center justify-end px-10 pointer-events-none">
          <div className="glass-panel rounded-2xl p-6 max-w-sm text-xs text-stone-300">
            <p className="font-display text-amber-300 uppercase tracking-widest mb-1">
              3D Renderer Unavailable
            </p>
            <p className="text-stone-400">{webglError}</p>
          </div>
        </div>
      )}

      {/* Atmospheric Vignette & Contrast Masks */}
      <div className="cinematic-vignette" />
      <div className="film-grain" />

      {/* Website UI Overlay */}
      <div className="ui-layer mx-auto flex max-w-7xl flex-col justify-between px-5 pt-24 pb-6 sm:px-8 sm:pt-28 sm:pb-8 lg:px-10">
        <div aria-hidden="true" />

        {/* Main Hero Content (Image 2 — Left-Aligned Negative Space) */}
        <main className="my-auto max-w-xl lg:max-w-[600px]">
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#ef6c22]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-stone-300">
              JHARKHAND MEDIA &amp; ENTERTAINMENT ASSOCIATION
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-sans text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.15rem] drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)]">
            The Unified Voice of Jharkhand&apos;s Media &amp; Entertainment Industry
          </h1>

          {/* Supporting Copy */}
          <p className="mt-5 max-w-xl text-sm font-normal leading-relaxed text-stone-300/90 sm:text-[15px]">
            Bringing together Animation, VFX, Gaming, Comics, Film, Music, Performing Arts,
            Broadcasting, Radio, Events, and emerging creative technologies. Through policy
            advocacy, industry–academia collaboration, talent development, and technological
            innovation, we celebrate Jharkhand&apos;s cultural heritage while creating equal
            opportunities, fostering entrepreneurship, and attracting national and international
            partnerships.
          </p>

          {/* Primary & Secondary Call-To-Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8">
            <a
              href="#membership"
              className="interactive-el inline-flex items-center justify-center rounded-md bg-[#8b2612] px-6 py-3 text-[13px] font-semibold text-white shadow-lg shadow-[#8b2612]/25 transition-all hover:bg-[#a22f18]"
            >
              Become a Member
            </a>

            <a
              href="#industries"
              className="interactive-el inline-flex items-center justify-center rounded-md border border-white/20 bg-white/[0.04] px-6 py-3 text-[13px] font-medium text-stone-100 backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/[0.09]"
            >
              Explore Industries
            </a>
          </div>
        </main>

        {/* Subtle Bottom Scene Controls & Interaction Guide */}
        <footer className="flex w-full flex-col items-start justify-between gap-3 text-xs text-stone-400 sm:flex-row sm:items-end">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleView}
              className="interactive-el glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-stone-300 transition-colors hover:border-sky-400/50 hover:text-white cursor-pointer"
              title="Switch camera framing"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 ember-dot" />
              <span>{isCloseUp ? 'Monument View' : 'Close-Up View'}</span>
            </button>

            <button
              type="button"
              onClick={handleIgniteEmbers}
              className="interactive-el glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-stone-300 transition-colors hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
              title="Pulse ambient embers"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span>Pulse Embers</span>
            </button>
          </div>

          <div className="text-[11px] tracking-[0.14em] uppercase text-stone-400/80">
            <span className="hidden md:inline">
              Move cursor for parallax &bull; Drag to orbit gently
            </span>
            <span className="md:hidden">Drag to orbit &bull; Tap controls</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
