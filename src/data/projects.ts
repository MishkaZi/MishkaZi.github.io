export type ProjectStatus = 'live' | 'private' | 'client'

export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  /** short slug, also used as the anchor id */
  id: string
  /** catalogue tag shown as an eyebrow, e.g. "OWN PRODUCT", "AI", "SEO" */
  kind: string
  title: string
  year: string
  status: ProjectStatus
  /** one-line summary for cards */
  summary: string
  /** fuller description for the featured/expanded view */
  description: string
  stack: string[]
  links: ProjectLink[]
  /** true = renders as the large featured card */
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'full-coverage',
    kind: 'Own product',
    title: 'Full Coverage',
    year: '2026',
    status: 'live',
    summary:
      'A workout tracker built on a transparent muscle-coverage engine - live per-muscle coverage that recalculates as you swap machines.',
    description:
      'My own SaaS, live in production. Every exercise variant carries a muscle-activation vector, and the app sums activation across your session to project weekly per-muscle coverage on a body heatmap. A training mode walks you through a session, remembers where you left off, and greedily suggests swaps to patch any muscle coming up short. Bilingual EN/RU.',
    stack: ['Node.js', 'Canvas', 'Multi-user', 'i18n'],
    links: [{ label: 'fullcoverage.app', url: 'https://fullcoverage.app' }],
    featured: true,
  },
  {
    id: 'ai-content-creator',
    kind: 'AI',
    title: 'AI Content Creator',
    year: '2026',
    status: 'private',
    summary:
      'Chat-based content tool over Claude & OpenAI, built as a clean, domain-driven TypeScript system.',
    description:
      'A full-stack content-creation app with real-time streaming. The backend is Clean / Hexagonal Architecture with Domain-Driven Design - rich domain entities, repository and provider patterns, dependency injection, Zod-validated boundaries. React + Vite + Zustand feature-based frontend. MongoDB.',
    stack: ['Node.js', 'Express', 'TypeScript', 'DDD', 'React', 'MongoDB'],
    links: [],
  },
  {
    id: 'affiliate-pipeline',
    kind: 'AI',
    title: 'Affiliate Content Pipeline',
    year: '2026',
    status: 'private',
    summary:
      'Queue-driven system that generates branded, platform-ready affiliate posts with AI copy and composed images.',
    description:
      'An automated affiliate-content system: ranks AliExpress products, generates platform-optimized copy with Groq LLaMA 3.3 70B, and composes branded post images on the fly with Canvas. Background jobs run through a BullMQ + Redis queue with a live job dashboard; output is tuned per platform (Instagram, Facebook, TikTok).',
    stack: ['Next.js 15', 'React 19', 'BullMQ', 'Redis', 'Groq', 'MongoDB'],
    links: [],
  },
  {
    id: 'seo-blog-platform',
    kind: 'SEO',
    title: 'SEO Blog Platform',
    year: '2025',
    status: 'client',
    summary:
      'A reusable multi-client WordPress SEO platform - one theme, many branded sites - plus a World Cup 2026 data plugin.',
    description:
      'Built at Hitsearch: a reusable WordPress theme powering casino & sports affiliate SEO blogs, where every client gets its own install configured entirely through the admin (brand colors, logos, SEO, on-page section builder), with automatic RTL. A companion World Cup 2026 plugin auto-generates 32 team, 8 group, and 64 match pages from live football data, each with full Schema.org / Open Graph / JSON-LD markup and configurable affiliate CTAs.',
    stack: ['WordPress', 'PHP 8', 'Schema.org', 'RTL', 'Polylang'],
    links: [
      { label: 'hard-rock-blog', url: 'https://hard-rock-blog.hitsearch.biz/' },
      { label: 'World Cup 2026', url: 'https://hard-rock-blog.hitsearch.biz/copa-mundial-2026/' },
      { label: '888 casino SEO', url: 'https://888gcc.hitsearch.biz/' },
    ],
  },
  {
    id: 'akko-kiosk',
    kind: 'Payments',
    title: 'Akko Ticketing Kiosk',
    year: '2023',
    status: 'client',
    summary:
      'Self-service ticketing kiosk for Akko tourism - museums and guided tours - with card payments.',
    description:
      'A Laravel kiosk system for selling tickets to Akko (Acre) museums and guided tours. Per-terminal configuration, ticket and visitor types, digital waiver signing, and full Pelecard payment integration (success / failure / cancel flows). Hebrew + English, managed through a custom admin.',
    stack: ['Laravel', 'PHP', 'Pelecard', 'MySQL'],
    links: [],
  },
  {
    id: 'lab-admin',
    kind: 'Systems',
    title: 'Lab Admin - Technion EE Labs',
    year: '2023',
    status: 'client',
    summary:
      'A lab-management system for Technion electrical-engineering labs, deployed as a dockerized multi-container stack.',
    description:
      'A complex management system for Technion electrical-engineering labs, used by students and teachers. Deployed as a five-container Docker stack - React client, Node API, nginx, PostgreSQL, pgAdmin - following 12-factor principles with all production config kept out of code and orchestrated via docker-compose.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'nginx'],
    links: [],
  },
]

export const stackTop: string[] = [
  'PHP', 'Next.js', 'React', 'Laravel', 'Node.js', 'TypeScript', 'Vue 3', 'WordPress', 'MongoDB', 'MySQL', 'Docker',
]
