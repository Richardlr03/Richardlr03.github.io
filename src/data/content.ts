/**
 * All site text, transcribed from content.md (the single source of truth).
 * Edit content.md first, then mirror the change here. Components hold no facts.
 *
 * Any "TODO ..." or "(TODO ...)" text is highlighted automatically by <RichText>.
 * Never add an email address or phone number.
 */

export interface Highlight {
  value: string;
  label: string;
}

export interface Experience {
  company: string;
  role: string;
  dates: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface Project {
  name: string;
  subtitle: string;
  /** Short accent label shown beside the name. */
  accent: string;
  problem: string;
  built: string;
  result: string;
  /** The first link is shown as the primary button. */
  links: { label: string; url: string }[];
  /** Real screenshot in /public, e.g. { src: '/votora.webp', alt: '...' }. */
  image?: { src: string; alt: string };
  tags: string[];
}

export interface SocietyRole {
  title: string;
  dates: string;
  current?: boolean;
}

export interface Society {
  short: string;
  name: string;
  description: string;
  impact: string;
  roles: SocietyRole[];
  bullets: string[];
  tags: string[];
}

export interface Involvement {
  short: string;
  name: string;
  role: string;
  dates: string;
  note?: string;
}

export interface Award {
  title: string;
  detail?: string;
}

export interface Education {
  institution: string;
  qualification: string;
  dates?: string;
  note?: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export const identity = {
  name: 'Richard Tam',
  tagline: 'Software engineer · Competitive programmer · Community builder',
  intro:
    'Software Engineering student at the University of Sydney who builds full-stack and AI systems and grows programming communities.',
  status: 'Co-President @ SYNCS · President @ SCPC',
  github: 'https://github.com/Richardlr03',
  linkedin: 'https://linkedin.com/in/li-zhang-tam/',
};

export const cv = {
  url: '/cv.pdf',
  /** Set to true once public/cv.pdf exists and contains no phone number or email address. */
  available: false,
  note: '(TODO: export a version WITHOUT phone/email for the public site)',
};

export const highlights: Highlight[] = [
  { value: '92.1 WAM', label: 'High Distinction' },
  { value: '1st at USYD · Top 20 overall', label: 'ICPC South Pacific Preliminary 2025' },
  {
    value: '220 participants',
    label: 'co-organised the first SYNCS × SCPC Programming Competition',
  },
  { value: '2', label: 'software engineering internships' },
];

export const experience: Experience[] = [
  {
    company: 'Jacaranda Flame Consulting × Hanlon Industries',
    role: 'Software Engineering Consultant Intern — Technical Lead',
    dates: 'Jun 2026 – Jul 2026',
    summary:
      'Led a 4-person team building an LLM-powered AI agent that gives natural-language access to manufacturing data.',
    bullets: [
      'Technical Lead for a 4-person team building an LLM-powered AI agent in C# and .NET, integrated with the Tekla PowerFab API and a Telegram interface for natural-language access to real-time manufacturing data.',
      "Led architecture and API design decisions and ran the team's workflow — sprints, Git branching and code reviews — while communicating technical trade-offs to non-technical Hanlon Industries stakeholders over a 6-week placement.",
    ],
    tags: [
      'C#',
      '.NET',
      'LLM agents',
      'REST APIs',
      'Tekla PowerFab API',
      'Telegram Bot API',
      'Technical leadership',
    ],
  },
  {
    company: 'Techtics Solutions',
    role: 'Software Engineer Intern (Full-Stack & Blockchain)',
    dates: 'Dec 2025 – Jan 2026',
    summary:
      'Built unified crypto trading bots with real-time exchange sync and automated execution.',
    bullets: [
      'Built unified trading bots (Zenbot, Techzen) with AdonisJS and Vue.js, centralising Binance and Bybit portfolio management and cutting platform-switching time by 40%.',
      'Developed real-time REST/WebSocket data sync and automated trade execution for Spot, Margin and Futures markets, with 100% order transmission success.',
      'Authored Solidity smart contracts with Hardhat for on-chain data verification, and improved rendering of high-frequency price updates by 25% using Tailwind CSS and Daisy UI.',
    ],
    tags: [
      'AdonisJS',
      'Vue.js',
      'TypeScript',
      'WebSockets',
      'REST APIs',
      'Solidity',
      'Hardhat',
      'Tailwind CSS',
    ],
  },
];

export const projects: Project[] = [
  {
    name: 'Votora',
    subtitle: 'Voting Platform',
    accent: 'votora.me',
    problem:
      'Running fair elections with different voting systems usually means different tools and manual tallying.',
    built:
      'A full-stack voting platform supporting 5 election systems with configurable rules, deterministic ballot-tallying algorithms in Python/Flask, and a normalised 10-table MySQL schema.',
    result:
      'Independently deployed and maintained live in production; responsive UI tested with 5 users.',
    links: [
      { label: 'Live', url: 'https://www.votora.me/' },
      { label: 'Code', url: 'https://github.com/Richardlr03/Votora' },
    ],
    image: { src: '/votora.webp', alt: 'Votora home page' },
    tags: ['Python', 'Flask', 'MySQL', 'Bootstrap', 'JavaScript', 'Render'],
  },
  {
    name: 'Finvolution',
    subtitle: 'USYD Game Jam 2026',
    accent: 'Best Fishing Game',
    problem: 'Build a complete, fun game from scratch in 72 hours.',
    built:
      'One of 3 programmers on a fishing-themed game; implemented the UI and core gameplay logic in Godot.',
    result: 'Won "Best Fishing Game".',
    links: [{ label: 'itch.io', url: 'https://richardlr03.itch.io/finvolution' }],
    image: { src: '/finvolution.webp', alt: 'Finvolution title screen' },
    tags: ['Godot', 'GDScript', 'Game jam', 'Teamwork'],
  },
];

export const societies: Society[] = [
  {
    short: 'SYNCS',
    name: 'Sydney Computing Society',
    description:
      "The University of Sydney's largest student tech society.",
    impact: 'Undergraduate Rep → Co-President in 12 months',
    roles: [
      { title: 'Co-President', dates: 'Sep 2026 – present', current: true },
      {
        title: 'Competition Events Director',
        dates: 'Mar 2026 – Aug 2026',
      },
      { title: 'Undergraduate Representative', dates: 'Sep 2025 – Apr 2026' },
    ],
    bullets: [
      'Lead a society of 5,000+ members as Co-President, organising a team of 60 executives and committee members.',
      'Initiated the first SYNCS Tech Fest, planned for 2027.',
      'Ran 4 flagship coding competitions, including the Front-end Development Race (50+ participants), helping lift overall society engagement by 10%.',
      'Designed and taught crash courses for INFO1110, COMP2123 and ISYS2120 (20–30 students each) and turned a weekly study help desk into a Leetcoding Club averaging 20 students per session.',
      'Liaised between students, School of Computer Science staff and the society, lifting undergraduate event participation by 10%.',
    ],
    tags: ['Leadership', 'Events', 'Teaching'],
  },
  {
    short: 'SCPC',
    name: 'Sydney Competitive Programming Club',
    description: "The University of Sydney's competitive programming club.",
    impact: '220 participants · first SYNCS × SCPC Programming Competition',
    roles: [
      { title: 'President', dates: 'Mar 2026 – present', current: true },
      { title: 'Events Committee', dates: 'Apr 2025 – Mar 2026' },
    ],
    bullets: [
      'Lead weekly Codeforces sessions with solution walkthroughs and the algorithmic reasoning behind each problem for ~20 regular attendees.',
      'Run crash courses on advanced algorithms for upper-level CS units.',
      'Co-organised the first joint SYNCS × SCPC Programming Competition with 220 participants.',
    ],
    tags: ['Leadership', 'Competitive Programming', 'Partnerships'],
  },
];

export const alsoInvolved: Involvement[] = [
  {
    short: 'SUAMS',
    name: 'Sydney University Association of Malaysian Students',
    role: 'Secretary',
    dates: 'Nov 2025 – Oct 2026',
    note: 'Initiated operational changes to improve internal workflow.',
  },
];

export const awards: Award[] = [
  { title: "Dean's List of Excellence in Academic Performance", detail: '2025' },
  { title: 'University of Sydney Academic Merit Prize', detail: '2025' },
  { title: 'Dalyell Scholar' },
  {
    title: 'Sydney International Undergraduate Academic Excellence Scholar',
    detail: 'SIUAES',
  },
  { title: 'Perfect 100 in INFO1113, SOFT2201 and MATH1061' },
  {
    title: '1st at USYD, Top 20 overall',
    detail: '2025 ICPC South Pacific Preliminary Round',
  },
];

export const education: Education[] = [
  {
    institution: 'University of Sydney',
    qualification: 'Bachelor of Engineering (Honours), Software',
    dates: '2024 – present',
    note: 'WAM 92.1.',
  },
  {
    institution: 'Chong Hwa Independent High School, Kuala Lumpur',
    qualification: 'UEC 6A1 2A2 (equivalent to ATAR 99.95).',
  },
];

export const skills: SkillGroup[] = [
  {
    name: 'Languages',
    items: ['Python', 'Java', 'C', 'C++', 'TypeScript', 'JavaScript', 'SQL', 'HTML/CSS', 'Solidity'],
  },
  {
    name: 'Frameworks & libraries',
    items: ['React', 'Vue.js', 'AdonisJS', 'Flask', 'Hardhat', 'Tailwind CSS', 'Daisy UI', 'Godot'],
  },
  {
    name: 'Tools',
    items: ['Git/GitHub', 'Docker', 'Jenkins', 'MySQL', 'PostgreSQL', 'VS Code'],
  },
  {
    name: 'Practices',
    items: ['Agile/Scrum', 'Object-Oriented Design', 'code review', 'Git workflows'],
  },
];

export const spokenLanguages = {
  label: 'Spoken languages',
  items: ['English', 'Malay', 'Mandarin', 'Cantonese'],
};

export const about = {
  paragraphs: [
    "I'm a Software Engineering student at the University of Sydney, focused on building high-performance systems where finance meets code. As a SIUAES and Dalyell Scholar, I thrive on interdisciplinary challenges and on engineering scalable solutions to real-world problems.",
    "My recent work has centred on the intersection of fintech and Web3: architecting real-time trading bots, managing complex data synchronisation over WebSockets, and exploring on-chain logic through Solidity smart contracts.",
    "I'm particularly passionate about backend engineering and the potential of decentralised finance (DeFi). Long term, I want to combine my technical skills with my love of sport to create a next-generation sports platform.",
    "I'm always keen to collaborate on impactful projects or talk about the future of Web3. Let's connect!",
  ],
  /** Real portrait in /public, e.g. { src: '/portrait.webp', alt: 'Portrait of Richard Tam' }. */
  photo: undefined as { src: string; alt: string } | undefined,
};

export const contact = {
  heading: "Let's build something",
  /** Form service URL that accepts a standard POST (e.g. Formspree). The form stays disabled until set. */
  formEndpoint: undefined as string | undefined,
  formNote:
    'Contact form: TODO — choose a static form service (e.g. Formspree) or link to LinkedIn only',
};
