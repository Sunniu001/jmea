import { useEffect, useRef } from 'react';
import { JMEABannerScene } from '../three/JMEABannerScene';

interface SohraiBannerCtaProps {
  onNavigateHome?: (sectionId?: string) => void;
}

export function SohraiBannerCta({ onNavigateHome }: SohraiBannerCtaProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let bannerScene: JMEABannerScene | null = null;
    try {
      bannerScene = new JMEABannerScene(container, canvas);
    } catch {
      // Graceful fallback to dark gradient background if WebGL fails
    }

    return () => {
      bannerScene?.dispose();
    };
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(sectionId);
    }
  };

  return (
    <section
      ref={containerRef}
      aria-label="JMEA Creative Future Call to Action"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#06030d] min-h-[360px] sm:min-h-[390px] lg:h-[420px]"
    >
      {/* Super-wide WebGL Canvas (passive, non-blocking for touch scroll) */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-[1] block h-full w-full"
      />

      {/* Side contrast gradients so left copy & right buttons stay crisp over the 3D scene */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'linear-gradient(90deg, rgba(6,3,12,0.88) 0%, rgba(6,3,12,0.52) 28%, rgba(6,3,12,0.08) 50%, rgba(6,3,12,0.55) 74%, rgba(6,3,12,0.88) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Foreground Content: Left Copy, Right Action Buttons */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between gap-8 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:px-10 lg:py-0">
        {/* Left Copy */}
        <div className="max-w-sm lg:max-w-[380px]">
          <h2 className="font-sans text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl">
            From the Forests of
            <span className="block">
              Jharkhand, <span className="text-[#f59e0b]">to the World.</span>
            </span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-300/90">
            A vibrant community of creators, storytellers and studios shaping media,
            entertainment and creative technology from Jharkhand.
          </p>
        </div>

        {/* Right Buttons */}
        <div className="flex flex-col items-start gap-3 sm:flex-row lg:flex-col lg:items-end">
          <a
            href="#membership"
            onClick={(e) => handleNav(e, 'membership')}
            className="inline-flex min-w-[210px] items-center justify-center gap-2.5 rounded-full bg-[#f97316] px-6 py-3 text-[13px] font-semibold text-stone-950 shadow-lg shadow-orange-500/20 transition-all hover:bg-[#fb923c]"
          >
            <span>Become a Member</span>
            <span aria-hidden="true">&rarr;</span>
          </a>

          <a
            href="#about"
            onClick={(e) => handleNav(e, 'about')}
            className="inline-flex min-w-[210px] items-center justify-center gap-2.5 rounded-full border border-white/30 bg-[#0d0814]/65 px-6 py-3 text-[13px] font-medium text-white backdrop-blur-sm transition-all hover:border-white/60 hover:bg-white/10"
          >
            <span>Explore JMEA</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
