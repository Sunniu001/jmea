export type TeamGroupId = 'founders' | 'governing-council' | 'core-members';

export interface TeamMember {
  id: string;
  group: TeamGroupId;
  name: string;
  role: string;
  affiliation: string;
  bio: string;
  photo?: string;
}

export interface TeamGroupMeta {
  id: TeamGroupId;
  label: string;
  description: string;
}

export const TEAM_GROUPS: TeamGroupMeta[] = [
  {
    id: 'founders',
    label: 'Founders',
    description:
      'Founding members who established JMEA to unite Jharkhand\u2019s media, entertainment, and creative technology ecosystem.',
  },
  {
    id: 'governing-council',
    label: 'Governing Council',
    description:
      'Elected leadership guiding association governance, state policy advocacy, and institutional partnerships.',
  },
  {
    id: 'core-members',
    label: 'Core Members',
    description:
      'Domain specialists and studio leaders driving JMEA\u2019s sector committees across Animation, VFX, Gaming, Film, Music, and Events.',
  },
];

/**
 * Placeholder entries ready to be replaced with official names, portraits,
 * designations, and biographies once supplied.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'founder-1',
    group: 'founders',
    name: 'Founder Name',
    role: 'Co-Founder & President',
    affiliation: 'Film, VFX & Creative Technology',
    bio: 'Profile details, studio background, and leadership bio to be updated with official JMEA announcement.',
  },
  {
    id: 'founder-2',
    group: 'founders',
    name: 'Founder Name',
    role: 'Co-Founder & General Secretary',
    affiliation: 'Animation & Digital Media',
    bio: 'Profile details, studio background, and leadership bio to be updated with official JMEA announcement.',
  },
  {
    id: 'founder-3',
    group: 'founders',
    name: 'Founder Name',
    role: 'Co-Founder & Treasurer',
    affiliation: 'Broadcasting, Events & Production',
    bio: 'Profile details, studio background, and leadership bio to be updated with official JMEA announcement.',
  },
  {
    id: 'council-1',
    group: 'governing-council',
    name: 'Council Member',
    role: 'Governing Council \u2014 Policy & Industry',
    affiliation: 'Studio & Enterprise Representative',
    bio: 'Leads state-level AVGC-XR policy consultations, co-production frameworks, and investor outreach.',
  },
  {
    id: 'council-2',
    group: 'governing-council',
    name: 'Council Member',
    role: 'Governing Council \u2014 Academia & Skills',
    affiliation: 'Educational & Training Institutions',
    bio: 'Coordinates curriculum alignment, campus-to-studio pipelines, and faculty development across Jharkhand.',
  },
  {
    id: 'council-3',
    group: 'governing-council',
    name: 'Council Member',
    role: 'Governing Council \u2014 Heritage & Culture',
    affiliation: 'Performing Arts, Music & Regional IP',
    bio: 'Guides authentic cultural representation across Sohrai, Khovar, folk music, and performing arts.',
  },
  {
    id: 'core-1',
    group: 'core-members',
    name: 'Core Member',
    role: 'Sector Lead \u2014 Animation, VFX & Gaming',
    affiliation: 'Interactive & Post-Production',
    bio: 'Coordinates studio showcases, game jams, and technical workshops for regional artists and developers.',
  },
  {
    id: 'core-2',
    group: 'core-members',
    name: 'Core Member',
    role: 'Sector Lead \u2014 Film, Broadcast & Radio',
    affiliation: 'Cinema & Media Networks',
    bio: 'Supports regional filmmakers, festival partnerships, and production clearances across Jharkhand.',
  },
  {
    id: 'core-3',
    group: 'core-members',
    name: 'Core Member',
    role: 'Sector Lead \u2014 Events & Community',
    affiliation: 'Festivals, Design & New Media',
    bio: 'Manages member onboarding, regional meetups across Ranchi, Jamshedpur, Dhanbad, and Bokaro.',
  },
];
