import type { ReactNode } from 'react';
import { SohraiBranchSvg } from './sohrai/SohraiBranchSvg';
import { SohraiVillageSvg } from './sohrai/SohraiVillageSvg';

interface DisciplineItem {
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  icon: ReactNode;
}

const DISCIPLINES: DisciplineItem[] = [
  {
    title: 'Animation',
    subtitle: '2D, 3D & Stop Motion',
    description:
      'Original episodic IP, feature animation, and tactile stop-motion craft inspired by regional storytelling.',
    accentColor: '#6b42c8',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18M8 5l2 5M14 5l2 5" />
      </svg>
    ),
  },
  {
    title: 'VFX & CGI',
    subtitle: 'Post-Production & Compositing',
    description:
      'High-end visual effects, photoreal environments, and global post-production delivery pipelines.',
    accentColor: '#df6b26',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="7" y="7" width="13" height="13" rx="2" />
        <path d="M4 15V5a2 2 0 012-2h10" />
      </svg>
    ),
  },
  {
    title: 'Gaming',
    subtitle: 'Interactive Entertainment',
    description:
      'Indie studios, real-time game engines, narrative design, and interactive cross-platform worlds.',
    accentColor: '#1a9b8e',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="2" y="7" width="20" height="11" rx="5" />
        <path d="M6 12h4M8 10v4M15.5 11.5h.01M17.5 13.5h.01" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Comics & Illustration',
    subtitle: 'Graphic Novels & Visual IP',
    description:
      'Sequential art, graphic novels, and contemporary illustration translating Jharkhand folklore for global readers.',
    accentColor: '#2b6cb0',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      </svg>
    ),
  },
  {
    title: 'XR & Immersive',
    subtitle: 'AR, VR & Spatial Media',
    description:
      'Extended reality experiences, cultural heritage preservation, and spatial computing installations.',
    accentColor: '#1a9b8e',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M4 8V6a2 2 0 012-2h2M4 16v2a2 2 0 002 2h2M16 4h2a2 2 0 012 2v2M16 20h2a2 2 0 002-2v-2" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: 'Film & Virtual Production',
    subtitle: 'Cinema, TV & Mocap',
    description:
      'Feature film, television, LED volume virtual production, and motion capture stage infrastructure.',
    accentColor: '#6b42c8',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="2" y="6" width="14" height="12" rx="2" />
        <path d="M16 10l6-3v10l-6-3v-4z" />
      </svg>
    ),
  },
  {
    title: 'New Media',
    subtitle: 'Digital Culture & Interactive Storytelling',
    description:
      'Web, mobile, and experiential media that blend storytelling, technology, and participatory audiences.',
    accentColor: '#2b6cb0',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M3 13l9 5 9-5" />
        <path d="M3 17l9 5 9-5" />
      </svg>
    ),
  },
  {
    title: 'Theatre',
    subtitle: 'Stagecraft & Live Production',
    description:
      'Contemporary, folk, and experimental theatre that nurtures local talent and new narratives.',
    accentColor: '#8b2c15',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M4 5h7v5a3.5 3.5 0 01-7 0V5z" />
        <path d="M13 8h7v5a3.5 3.5 0 01-7 0V8z" />
        <path d="M6.5 8.5h2M15.5 11.5h2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Performing Arts',
    subtitle: 'Dance, Music & Folk Traditions',
    description:
      'Classical, contemporary, and indigenous performance forms that celebrate Jharkhand\u2019s living cultural heritage.',
    accentColor: '#c0266a',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="5" r="2" />
        <path d="M8 10c2-1 6-1 8 0l2 3M12 9v6l-3 5M12 15l3 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Music',
    subtitle: 'Production, Composition & Sound',
    description:
      'Original music, composition, sound design, and cross-media scoring for film, games, and digital content.',
    accentColor: '#d99326',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M4 12v2M8 8v8M12 4v16M16 7v10M20 11v2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Education',
    subtitle: 'Skills, Training & Creative Learning',
    description:
      'Capacity building, industry-aligned programs, and creative education for the next generation of talent.',
    accentColor: '#558b2f',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 4L2 9l10 5 10-5-10-5z" />
        <path d="M6 11.5v4.5c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" />
      </svg>
    ),
  },
  {
    title: 'Broadcast',
    subtitle: 'Television, Radio & Digital Channels',
    description:
      'Content creation, production, and distribution for television, radio, and digital broadcasting platforms.',
    accentColor: '#2b6cb0',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="2" />
        <path d="M16.24 7.76a6 6 0 010 8.49m-8.48-.01a6 6 0 010-8.49m11.31-2.82a10 10 0 010 14.14m-14.14 0a10 10 0 010-14.14" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Events',
    subtitle: 'Festivals, Industry Meets & Showcases',
    description:
      'Film festivals, gaming events, creative summits, and showcases that connect talent, industry, and audiences.',
    accentColor: '#6b42c8',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function IndustryEcosystemSection() {
  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-[#FBF5ED] text-[#1c1614]"
    >
      {/* Upper-Left Animated Sohrai Tree Branch */}
      <div
        className="pointer-events-none absolute left-0 top-0 z-0 w-36 opacity-90 sm:w-44 lg:w-52"
        aria-hidden="true"
      >
        <SohraiBranchSvg className="h-auto w-full" />
      </div>

      {/* Top Strip Bar */}
      <div className="relative z-10 border-b border-[#eadfd5]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#5b3cc4]" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#ef6c22]" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#149e96]" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#2563eb]" />
            </div>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#5c514b]">
              AVGC-JH VERTICAL &bull; POLICY &bull; INCUBATION &bull; GLOBAL CO-PRODUCTION
            </span>
          </div>

          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#7a6d65]">
            RANCHI &bull; JAMSHEDPUR &bull; DHANBAD &bull; BOKARO
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-14 pb-8 sm:px-8 sm:pt-20 lg:px-10">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 lg:pl-16 xl:pl-20">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
              INDUSTRY ECOSYSTEM
            </p>
            <h2 className="mt-2.5 font-sans text-3xl font-bold leading-[1.14] tracking-[-0.02em] text-[#1c1614] sm:text-4xl">
              Representing the Full Creative &amp; Digital Media Spectrum
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md border-l border-[#d7c8b8] pl-5 text-sm leading-relaxed text-[#5c514b] lg:ml-auto">
              JMEA champions studios, independent creators, and technology pipelines across
              thirteen interconnected media disciplines.
            </p>
          </div>
        </div>

        {/* 13-Card Grid (4 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DISCIPLINES.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col justify-between rounded-xl border border-[#e8dcd1] bg-[#fffcf9] p-6 transition-all duration-200 hover:border-[#d3c1b0] hover:shadow-md hover:shadow-[#1c1614]/[0.04]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-sans text-[16px] font-bold text-[#1c1614]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[12px] font-medium text-[#7a6d65]">
                      {item.subtitle}
                    </p>
                  </div>
                  <span style={{ color: item.accentColor }} className="shrink-0 pt-0.5">
                    {item.icon}
                  </span>
                </div>

                <p className="mt-5 text-[13px] leading-relaxed text-[#5c514b]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom-Right Animated Sohrai Village Illustration
            - On desktop (lg): sits in the empty columns 2-4 area beside/below Events without overlapping column 1
            - Generous negative space preserved on the bottom-left */}
        <div className="pointer-events-none mt-8 flex justify-end lg:-mt-28">
          <div className="w-full max-w-[540px] sm:w-[82%] lg:w-[62%] lg:max-w-[660px]">
            <SohraiVillageSvg className="block h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
