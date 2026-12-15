import { useState } from 'react';
import { TEAM_GROUPS, TEAM_MEMBERS, TeamGroupId } from '../data/team';

export function TeamSection() {
  const [activeGroup, setActiveGroup] = useState<'all' | TeamGroupId>('all');

  const visibleMembers =
    activeGroup === 'all'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.group === activeGroup);

  const activeMeta = TEAM_GROUPS.find((g) => g.id === activeGroup);

  return (
    <section
      id="team"
      className="border-t border-[#eadfd5] bg-[#FBF5ED] text-[#1c1614]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#eadfd5] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
              LEADERSHIP &amp; GOVERNANCE
            </p>
            <h2 className="mt-2.5 font-sans text-3xl font-bold leading-[1.14] tracking-[-0.02em] sm:text-4xl">
              Founders, Governing Council &amp; Core Members
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5c514b]">
              {activeMeta
                ? activeMeta.description
                : 'Meet the founders, council leaders, and sector specialists stewarding Jharkhand\u2019s unified Media & Entertainment ecosystem.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter team members by group"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === 'all'}
              onClick={() => setActiveGroup('all')}
              className={`rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                activeGroup === 'all'
                  ? 'bg-[#8b2612] text-white'
                  : 'border border-[#dfd0c1] bg-[#fffcf9] text-[#5c514b] hover:border-[#bba693] hover:text-[#1c1614]'
              }`}
            >
              All
            </button>
            {TEAM_GROUPS.map((group) => {
              const isSelected = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGroup(group.id)}
                  className={`rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#8b2612] text-white'
                      : 'border border-[#dfd0c1] bg-[#fffcf9] text-[#5c514b] hover:border-[#bba693] hover:text-[#1c1614]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Team Member Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleMembers.map((member) => {
            const groupLabel =
              TEAM_GROUPS.find((g) => g.id === member.group)?.label ?? '';

            return (
              <article
                key={member.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#e4d5c7] bg-[#fffcf9] transition-all duration-300 hover:-translate-y-1 hover:border-[#cdb59f] hover:shadow-lg hover:shadow-[#1c1614]/[0.05]"
              >
                {/* Portrait Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#efe4d8]">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#f3e8dc] to-[#e6d6c6] text-[#8d7968]">
                      <svg
                        className="h-14 w-14 opacity-55"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="8.5" r="3.5" />
                        <path d="M5 20c0-3.8 3.1-6.5 7-6.5s7 2.7 7 6.5" strokeLinecap="round" />
                      </svg>
                      <span className="mt-2 font-mono text-[10px] tracking-[0.16em] uppercase opacity-75">
                        Portrait Pending
                      </span>
                    </div>
                  )}

                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#140f0d]/85 px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-amber-300 backdrop-blur-sm">
                    {groupLabel}
                  </span>
                </div>

                {/* Member Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-sans text-lg font-bold text-[#1c1614]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-[13px] font-semibold text-[#992d17]">
                      {member.role}
                    </p>
                    <p className="mt-0.5 font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#7a6d65]">
                      {member.affiliation}
                    </p>
                    <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#5c514b]">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
