import type { ReactNode } from 'react';

interface InitiativePillar {
  title: string;
  summary: string;
  accentColor: string;
  icon: ReactNode;
}

const PILLARS: InitiativePillar[] = [
  {
    title: 'Industry Development',
    summary:
      'Advocating for studio-friendly infrastructure, single-window production clearances, and regional export incentives.',
    accentColor: '#992d17',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Creative Education',
    summary:
      'Partnering with universities and design institutes to modernize curricula across animation, game art, and spatial computing.',
    accentColor: '#d98a2b',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 4L2 9l10 5 10-5-10-5z" />
        <path d="M6 11.5v4.5c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" />
      </svg>
    ),
  },
  {
    title: 'Skill Development',
    summary:
      'Hands-on masterclasses in Unreal Engine, Blender pipelines, motion capture, and AI-assisted post-production.',
    accentColor: '#0f766e',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: 'Global Networking',
    summary:
      'Leading Jharkhand delegations to international film commissions, Annecy, SIGGRAPH, and global game markets.',
    accentColor: '#5b3cc4',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 000 18M12 3a14 14 0 010 18" />
      </svg>
    ),
  },
  {
    title: 'Cross-Studio Collaboration',
    summary:
      'Connecting indigenous folk artists, musicians, and writers with VFX, animation, and interactive studios.',
    accentColor: '#ef6c22',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="18" cy="18" r="3" />
        <path d="M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4" />
      </svg>
    ),
  },
  {
    title: 'Creative Entrepreneurship',
    summary:
      'Incubating founder-led studios with seed mentorship, legal IP clinics, and investor pitch forums.',
    accentColor: '#2563eb',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
      </svg>
    ),
  },
];

interface EventItem {
  date: string;
  location: string;
  type: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  url?: string;
  ctaLabel?: string;
}

const EVENTS: EventItem[] = [
  {
    date: '18–20 DEC 2026',
    location: 'RANCHI',
    type: 'FILM FESTIVAL',
    title: 'MERATV Film Festival 2026',
    description:
      'Independent cinema showcase at Audrey House celebrating regional stories, features, shorts, documentaries, mobile & AI films, with filmmaker masterclasses and MERATV OTT streaming opportunities.',
    image: '/assets/event-meratv.png',
    imageAlt: 'MERATV Film Festival 2026 at Audrey House, Ranchi',
    url: 'https://www.meratvfilmfestival.com',
    ctaLabel: 'Visit Festival Site',
  },
  {
    date: 'MARCH 2027',
    location: 'RANCHI',
    type: 'GAME JAM',
    title: 'Chotanagpur Indie Game & Interactive Jam',
    description:
      '48-hour rapid prototyping sprint in Ranchi building playable prototypes rooted in regional folklore and environmental storytelling.',
    image: '/assets/event-game-jam.jpg',
    imageAlt: 'Game developers collaborating at Chotanagpur Indie Game & Interactive Jam',
  },
  {
    date: 'DECEMBER 2027',
    location: 'RANCHI',
    type: 'FLAGSHIP SUMMIT',
    title: 'Jharkhand AVGC-XR & Heritage IP Conclave',
    description:
      'Three days of studio showcases, real-time Unreal/Blender masterclasses, investor roundtables, and tribal art-to-IP exhibitions.',
    image: '/assets/event-avgc-conclave.jpg',
    imageAlt: 'Jharkhand AVGC-XR & Heritage IP Conclave auditorium',
  },
];

interface InitiativesAndEventsProps {
  onNavigateContact?: () => void;
}

export function InitiativesAndEvents({ onNavigateContact }: InitiativesAndEventsProps) {
  return (
    <>
      {/* Six Pillars (Image 3 Bottom Half) */}
      <section id="initiatives" className="bg-[#FBF5ED] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
              OUR INITIATIVES
            </p>
            <h2 className="mt-2.5 font-sans text-3xl font-bold leading-[1.14] tracking-[-0.02em] sm:text-4xl">
              Six Pillars Strengthening Jharkhand&apos;s Creative Capacity
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((item) => (
              <div key={item.title} className="border-t border-[#e4d5c7] pt-5">
                <div className="flex items-center gap-2.5">
                  <span style={{ color: item.accentColor }} className="shrink-0">
                    {item.icon}
                  </span>
                  <h3 className="font-sans text-[15.5px] font-bold text-[#1c1614]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[#5c514b]">
                  {item.summary}
                </p>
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
              href="#/contact"
              onClick={(e) => {
                if (onNavigateContact) {
                  e.preventDefault();
                  onNavigateContact();
                }
              }}
              className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#992d17] hover:underline"
            >
              Submit an Event &rarr;
            </a>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch">
            {EVENTS.map((ev) => (
              <article
                key={ev.title}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#e4d5c7] bg-[#fffcf9] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#cdb59f] hover:shadow-xl hover:shadow-[#1c1614]/[0.08] lg:flex-1 lg:hover:flex-[1.45]"
              >
                <div>
                  <div className="h-44 w-full overflow-hidden bg-[#efe4d8] transition-all duration-500 ease-out group-hover:h-56">
                    <img
                      src={ev.image}
                      alt={ev.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#7a6d65]">
                      <span>
                        {ev.date} &bull; {ev.location}
                      </span>
                      <span className="shrink-0 rounded bg-[#992d17]/10 px-2 py-0.5 text-[#992d17]">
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
                </div>

                <div className="p-6 pt-5">
                  <div className="border-t border-[#eadfd5] pt-4">
                    <a
                      href={ev.url ?? '#membership'}
                      target={ev.url ? '_blank' : undefined}
                      rel={ev.url ? 'noopener noreferrer' : undefined}
                      className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#1c1614] transition-colors hover:text-[#992d17]"
                    >
                      {ev.ctaLabel ?? 'Register Interest'} &rarr;
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
