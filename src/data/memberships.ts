export type MembershipSlug =
  | 'corporate'
  | 'educational'
  | 'professional'
  | 'student'
  | 'lifetime';

export interface MembershipBenefit {
  title: string;
  description: string;
}

export interface MembershipCategory {
  slug: MembershipSlug;
  name: string;
  shortLabel: string;
  fee: string;
  billingCycle: string;
  audience: string;
  whoShouldApply: string;
  summary: string;
  votingRights: string;
  votingHighlight: string;
  highlights: string[];
  benefits: MembershipBenefit[];
}

export const MEMBERSHIP_CATEGORIES: MembershipCategory[] = [
  {
    slug: 'corporate',
    name: 'Corporate Membership',
    shortLabel: 'CORPORATE',
    fee: 'INR 20,000',
    billingCycle: '+ Applicable Taxes / Year',
    audience: 'For Studios, Companies and Industry Organisations',
    whoShouldApply:
      'Animation, VFX and Gaming Studios, Film Production Houses, Broadcasting Networks, Music Labels, Event Management Companies, Media Houses, Technology Companies, Production Houses and other organizations operating in the Media & Entertainment sector.',
    summary:
      "Corporate Members become part of Jharkhand's collective industry network, gaining opportunities for business networking, industry partnerships, government engagement, policy advocacy, talent sourcing, institutional collaborations and participation in industry events, delegations and initiatives. Members can contribute to shaping the state's creative economy, access industry insights and connect with national and international business opportunities.",
    votingRights: '2 votes during Association Elections.',
    votingHighlight: '2 Voting Rights',
    highlights: [
      'Representation in policy consultations & government engagement',
      'National & international studio, investor & co-production networking',
      'Priority access to delegations, talent pipelines & sector committees',
    ],
    benefits: [
      {
        title: 'Industry Representation',
        description:
          "Representation of corporate interests within Jharkhand's Media & Entertainment ecosystem.",
      },
      {
        title: 'Policy Advocacy',
        description:
          'Opportunities to participate in industry consultations and policy recommendations with government bodies.',
      },
      {
        title: 'Business Networking',
        description:
          'Connect with national and international studios, production houses, technology providers and investors.',
      },
      {
        title: 'Talent Acquisition',
        description:
          'Access to industry-ready talent, skilled professionals and institutional talent pipelines.',
      },
      {
        title: 'Institutional Partnerships',
        description:
          'Collaboration opportunities with universities, colleges, schools and training institutes.',
      },
      {
        title: 'Business Development',
        description:
          'Opportunities to explore new projects, outsourcing partnerships, co-productions and business engagements.',
      },
      {
        title: 'Industry Events',
        description:
          'Priority participation in JMEA conferences, seminars, exhibitions, trade delegations and networking events.',
      },
      {
        title: 'Knowledge & Research',
        description:
          'Access to industry reports, market insights, emerging technology trends and sector updates.',
      },
      {
        title: 'Committee Participation',
        description:
          'Opportunities to contribute to sector-specific working groups and industry development initiatives.',
      },
    ],
  },
  {
    slug: 'educational',
    name: 'Educational Organization Membership',
    shortLabel: 'EDUCATIONAL',
    fee: 'INR 15,000',
    billingCycle: '+ Applicable Taxes / Year',
    audience: 'For Universities, Colleges, Schools and Institutes',
    whoShouldApply:
      'Universities, Colleges, Schools, Technical Institutes, Skill Development Centres, Vocational Training Institutes and other educational organizations offering or aspiring to offer Media & Entertainment, Creative Arts and Technology programmes.',
    summary:
      'Educational Members gain access to an industry-led academic ecosystem through collaborations with studios, industry experts and technology partners. Benefits include opportunities for curriculum development, internships, industry projects, faculty development, student placements, workshops, masterclasses, skill development initiatives and institutional partnerships to develop a future-ready talent pipeline for Jharkhand.',
    votingRights: '1 vote during Association Elections.',
    votingHighlight: '1 Voting Right',
    highlights: [
      'Curriculum alignment with studios & emerging production pipelines',
      'Student internships, placements, live projects & competitions',
      'Faculty development, workshops & institutional recognition',
    ],
    benefits: [
      {
        title: 'Industry–Academia Collaboration',
        description:
          'Direct engagement with studios, production houses and industry experts.',
      },
      {
        title: 'Curriculum Development',
        description:
          'Opportunities to align academic programmes with evolving industry requirements and emerging technologies.',
      },
      {
        title: 'Internships & Placements',
        description:
          'Access to industry connections for student internships, projects and employment opportunities.',
      },
      {
        title: 'Faculty Development',
        description:
          'Participation in faculty training, workshops, masterclasses and industry orientation programmes.',
      },
      {
        title: 'Industry Projects',
        description:
          'Opportunities for students and faculty to collaborate on live projects and practical assignments.',
      },
      {
        title: 'Skill Development',
        description:
          'Access to specialised training initiatives, industry certifications and capacity-building programmes.',
      },
      {
        title: 'Technology Exposure',
        description:
          'Engagement with emerging technologies, creative software, production pipelines and industry practices.',
      },
      {
        title: 'Student Engagement',
        description:
          'Opportunities for students to participate in competitions, festivals, showcases and industry events.',
      },
      {
        title: 'Institutional Recognition',
        description:
          "Visibility within JMEA's network of industry and educational partners.",
      },
    ],
  },
  {
    slug: 'professional',
    name: 'Professional Membership',
    shortLabel: 'PROFESSIONAL',
    fee: 'INR 10,000',
    billingCycle: '+ Applicable Taxes / Year',
    audience: 'For Individual Industry Professionals and Entrepreneurs',
    whoShouldApply:
      'Individual professionals, entrepreneurs, artists, filmmakers, animators, VFX artists, game developers, designers, musicians, performers, writers, broadcasters, production specialists, technologists, consultants and other practitioners working across the Media & Entertainment industry.',
    summary:
      "Professional Members become part of a growing community of creative professionals, gaining opportunities for networking, industry recognition, knowledge exchange, professional development, mentorship, collaborations and participation in sector-specific committees. Members can contribute their expertise to JMEA's initiatives and represent their respective domains.",
    votingRights:
      '1 vote during Association Elections for professionals serving on the JMEA Core Committee or recognised sector-specific committees.',
    votingHighlight: '1 Vote (Committee)',
    highlights: [
      'Showcase portfolios & collaborate across studios and projects',
      'Sector committee participation & industry representation',
      'Mentorship, masterclasses & entrepreneurial partner networks',
    ],
    benefits: [
      {
        title: 'Professional Networking',
        description:
          'Connect with artists, filmmakers, entrepreneurs, studios and industry leaders.',
      },
      {
        title: 'Industry Recognition',
        description:
          'Opportunities to showcase professional work, expertise, achievements and creative portfolios.',
      },
      {
        title: 'Career Development',
        description:
          'Access to industry knowledge, professional development programmes, workshops and masterclasses.',
      },
      {
        title: 'Collaboration Opportunities',
        description:
          'Connect with companies and professionals for projects, partnerships and freelance assignments.',
      },
      {
        title: 'Mentorship & Knowledge Sharing',
        description:
          'Participate in knowledge-sharing initiatives and mentor emerging creative talent.',
      },
      {
        title: 'Industry Representation',
        description:
          'Opportunities to contribute to sector-specific discussions and represent professional interests.',
      },
      {
        title: 'Committee Participation',
        description:
          "Opportunities to join relevant sector committees and contribute to JMEA's initiatives.",
      },
      {
        title: 'Events & Conferences',
        description:
          'Participation in industry events, networking sessions, seminars and knowledge forums.',
      },
      {
        title: 'Entrepreneurial Support',
        description:
          'Opportunities to connect with potential partners, investors and business networks.',
      },
    ],
  },
  {
    slug: 'student',
    name: 'Student Membership',
    shortLabel: 'STUDENT',
    fee: 'INR 1,000',
    billingCycle: '/ Year',
    audience: 'For Students Pursuing Media, Entertainment & Creative Tech',
    whoShouldApply:
      'Students pursuing education in Animation, VFX, Gaming, Comics, Film, Media, Journalism, Music, Performing Arts, Broadcasting, Design, Technology and other related creative disciplines.',
    summary:
      'Student Members get an opportunity to connect with the professional Media & Entertainment ecosystem while still pursuing their education—gaining access to selected industry events, workshops, masterclasses, mentorship, career guidance, emerging technologies, and internship or project opportunities.',
    votingRights: 'No independent voting rights.',
    votingHighlight: 'Youth Track',
    highlights: [
      'Direct exposure to studios, mentors & career guidance',
      'Workshops, masterclasses, competitions & festival showcases',
      'Internship openings, live projects & emerging tech awareness',
    ],
    benefits: [
      {
        title: 'Industry Exposure',
        description:
          'Opportunities to interact with studios, production houses, artists and industry professionals.',
      },
      {
        title: 'Career Guidance',
        description:
          'Access to career orientation, industry insights and professional guidance.',
      },
      {
        title: 'Workshops & Masterclasses',
        description:
          'Participation in selected workshops, seminars and knowledge-sharing sessions.',
      },
      {
        title: 'Mentorship Opportunities',
        description:
          'Interaction with experienced professionals and creative industry mentors.',
      },
      {
        title: 'Internship Opportunities',
        description:
          'Exposure to internship openings, live projects and industry engagement opportunities.',
      },
      {
        title: 'Creative Showcases',
        description:
          'Opportunities to present projects, portfolios, films, artwork and creative innovations.',
      },
      {
        title: 'Competitions & Festivals',
        description:
          'Participation in student competitions, creative festivals and industry events.',
      },
      {
        title: 'Emerging Technology Awareness',
        description:
          'Exposure to developments in Animation, VFX, Gaming, AI, XR, Film and other creative technologies.',
      },
      {
        title: 'Professional Networking',
        description:
          'Build connections with fellow students, educators, entrepreneurs and industry professionals.',
      },
    ],
  },
  {
    slug: 'lifetime',
    name: 'Lifetime Membership',
    shortLabel: 'LIFETIME',
    fee: 'INR 55,000',
    billingCycle: '+ Applicable Taxes | One-Time Membership',
    audience: 'For Industry Veterans, Entrepreneurs & Thought Leaders',
    whoShouldApply:
      "Industry veterans, established entrepreneurs, senior professionals, distinguished artists, creative leaders, academicians and individuals who wish to make a long-term commitment towards the development of Jharkhand's Media & Entertainment ecosystem.",
    summary:
      "Lifetime Members become long-term stakeholders in JMEA's vision and mission, contributing to strategic consultations, leadership and advisory initiatives, policy discussions, mentorship, and ecosystem-building activities positioning Jharkhand as a national and international Media & Entertainment destination.",
    votingRights: '1 vote during Association Elections.',
    votingHighlight: '1 Voting Right',
    highlights: [
      'Permanent stakeholder association & strategic leadership participation',
      'Policy & government consultations + national/international networking',
      'Mentorship leadership & creative cluster development legacy',
    ],
    benefits: [
      {
        title: 'Lifetime Association',
        description:
          'Permanent membership and long-term association with JMEA, subject to its governing rules.',
      },
      {
        title: 'Strategic Participation',
        description:
          'Opportunities to contribute to the long-term vision, policies and strategic direction of the Association.',
      },
      {
        title: 'Leadership Engagement',
        description:
          'Opportunities to participate in leadership, advisory and ecosystem development initiatives, subject to appointment.',
      },
      {
        title: 'Policy & Government Engagement',
        description:
          "Participation in discussions and consultations concerning the development of Jharkhand's Media & Entertainment sector.",
      },
      {
        title: 'National & International Networking',
        description:
          'Connect with industry leaders, investors, institutions and creative organisations.',
      },
      {
        title: 'Mentorship & Knowledge Leadership',
        description:
          'Contribute to mentoring emerging entrepreneurs, professionals and students.',
      },
      {
        title: 'Industry Development Initiatives',
        description:
          'Participate in building infrastructure, talent pipelines, creative clusters and industry opportunities.',
      },
      {
        title: 'Recognition & Legacy',
        description:
          "Be recognised as a long-term stakeholder contributing to the growth of Jharkhand's creative economy.",
      },
      {
        title: 'Exclusive Networking',
        description:
          'Opportunities to participate in selected strategic meetings, leadership interactions and association gatherings.',
      },
    ],
  },
];

export function getMembershipBySlug(slug: string): MembershipCategory | undefined {
  return MEMBERSHIP_CATEGORIES.find((m) => m.slug === slug);
}
