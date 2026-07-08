import type { SkillId } from './types'

export type ProjectStatus = 'live' | 'private' | 'client'

export interface ProjectLink {
  label: string
  url: string
}

export interface CaseStudy {
  problem: string
  approach: string[]
  hardParts: string[]
  outcome?: string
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
  /** skills this project is evidence for - drives the skill -> project explorer */
  skills: SkillId[]
  caseStudy: CaseStudy
  /** where it was built, shown as a plain fact, not a story */
  role?: string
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
    skills: ['algorithms'],
    role: 'Personal product',
    caseStudy: {
      problem:
        '"Which muscles did my week actually cover?" is a math problem that most trackers dodge by just logging sets.',
      approach: [
        'Gave every exercise variant a muscle-activation vector instead of a single body-part tag.',
        'Summed activation across a session to project a live weekly per-muscle coverage percentage.',
        'Rendered coverage on a body heatmap that updates the instant a set is logged.',
        'Built a training mode that remembers where you left off and greedily suggests a swap when a muscle is under-covered.',
        'Kept the stack intentionally minimal - plain Node `http`, no frontend framework - by design.',
      ],
      hardParts: [
        'Tuning activation weights until the numbers matched real training intuition, not just a formula.',
        'Making the recalculation feel instant on every swap, not a page reload.',
        'Shipping it bilingual (EN/RU) without forking the logic.',
      ],
      outcome: 'Live in production at fullcoverage.app.',
    },
    featured: true,
  },
  {
    id: 'twitter-bot',
    kind: 'Script',
    title: 'Twitter Stream Filter Bot',
    year: '2021',
    status: 'private',
    summary:
      'A streaming bot that filters a live Twitter firehose down to relevant stock-related tweets and acts on them automatically.',
    description:
      'A Node.js bot built on the Twitter streaming API: custom stream rules narrow a live tweet firehose to stock-related content, a custom repost filter strips out duplicates, and matches are emailed and retweeted automatically, unattended.',
    stack: ['Node.js', 'Twitter API', 'Streaming', 'Email'],
    links: [],
    skills: ['algorithms', 'backend'],
    role: 'Personal project',
    caseStudy: {
      problem:
        'A live tweet stream is mostly noise - the useful fraction has to be found in real time, not after the fact.',
      approach: [
        'Connected to the Twitter streaming API with custom stream rules to narrow the firehose to stock-related tweets.',
        'Wrote a custom filter to catch and drop reposts before they reached the output stage.',
        'Wired matches to two outputs: an email alert and an automatic retweet.',
      ],
      hardParts: [
        'Keeping a long-running stream connection alive and recovering cleanly from drops.',
        'Deduplicating reposts without a heavyweight matching approach.',
      ],
    },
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
    skills: ['ai', 'backend'],
    role: 'Built at Hitsearch',
    caseStudy: {
      problem:
        'Chat-based content generation is easy to prototype and easy to let rot into prompt spaghetti once it has to support more than one AI provider.',
      approach: [
        'Structured the backend as Clean / Hexagonal Architecture with Domain-Driven Design: rich domain entities, repository and provider patterns.',
        'Abstracted Claude and OpenAI behind a shared provider interface with dependency injection.',
        'Validated every boundary with Zod so bad input fails fast, not deep in the domain.',
        'Streamed responses through to a React + Vite + Zustand feature-based frontend in real time.',
      ],
      hardParts: [
        'Keeping streaming responses clean through multiple architectural layers instead of one giant handler.',
        'Designing a provider abstraction that would survive future API changes on either vendor.',
      ],
    },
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
    skills: ['ai', 'backend'],
    role: 'Built at Hitsearch',
    caseStudy: {
      problem:
        'Manually writing and designing affiliate posts for multiple platforms does not scale past a handful of products a day.',
      approach: [
        'Built a ranking step to surface which AliExpress products are worth posting.',
        'Generated platform-tuned copy with Groq LLaMA 3.3 70B for Instagram, Facebook, and TikTok separately.',
        'Composed branded post images on the fly with Canvas instead of static templates.',
        'Ran generation as BullMQ + Redis background jobs with a live dashboard to watch and retry them.',
      ],
      hardParts: [
        'Keeping an unattended job queue reliable - retries, failures, and backpressure all had to be handled, not assumed away.',
        'Making Canvas-composed images look designed, not generated.',
      ],
    },
  },
  {
    id: 'seo-blog-platform',
    kind: 'WordPress',
    title: 'SEO Blog Platform',
    year: '2025',
    status: 'client',
    summary:
      'A reusable multi-client WordPress SEO platform - one theme, many branded sites - plus a World Cup 2026 data plugin.',
    description:
      'A reusable WordPress theme powering casino & sports affiliate SEO blogs, where every client gets its own install configured entirely through the admin (brand colors, logos, SEO, on-page section builder), with automatic RTL. A companion World Cup 2026 plugin auto-generates 32 team, 8 group, and 64 match pages from live football data, each with full Schema.org / Open Graph / JSON-LD markup and configurable affiliate CTAs.',
    stack: ['WordPress', 'PHP 8', 'Schema.org', 'RTL', 'Polylang'],
    links: [],
    skills: ['wordpress'],
    role: 'Built at Hitsearch',
    caseStudy: {
      problem:
        'Every new affiliate client meant another WordPress install - the old way meant another set of one-off template edits per client too.',
      approach: [
        'Built one reusable theme where brand colors, logos, SEO settings, and an on-page section builder are all configured from the admin - zero per-client code.',
        'Added automatic RTL support so Hebrew and other RTL-language clients work out of the box.',
        'Shipped a companion World Cup 2026 plugin that auto-generates 32 team, 8 group, and 64 match pages from live football data.',
        'Gave every generated page full Schema.org, Open Graph, and JSON-LD markup plus configurable affiliate CTAs.',
      ],
      hardParts: [
        'Making "everything configured in admin" actually hold up across real, different client sites - not just the demo.',
        'Keeping structured SEO markup correct at generated-page scale (100+ pages from one data feed).',
      ],
    },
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
    skills: ['backend'],
    role: 'Built at Web3D',
    caseStudy: {
      problem:
        'An unattended kiosk selling real tickets for real money has nobody standing by to help when a payment fails.',
      approach: [
        'Built per-terminal configuration so each kiosk can be tuned to its location and ticket set.',
        'Modeled ticket types and visitor types to match how Akko actually sells tours.',
        'Added digital waiver signing directly on the kiosk.',
        'Integrated Pelecard payments end to end, with explicit success, failure, and cancel flows.',
        'Shipped Hebrew + English, run through a custom admin.',
      ],
      hardParts: [
        'Covering every payment edge case - declined cards, timeouts, cancellations - with no human in the loop to recover manually.',
      ],
    },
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
    skills: ['algorithms', 'backend'],
    role: 'Built at Web3D',
    caseStudy: {
      problem:
        'A university lab needs real role separation between students and teachers, and it needs to keep running without a dedicated ops team.',
      approach: [
        'Modeled the domain around distinct student and teacher roles and permissions.',
        'Deployed as a five-container Docker stack: React client, Node API, nginx, PostgreSQL, pgAdmin.',
        'Followed 12-factor principles, keeping all production config out of code.',
        'Orchestrated the whole stack with docker-compose for a repeatable deploy.',
      ],
      hardParts: [
        'Getting role and permission modeling right for a system with real students and real teachers using it daily.',
        'Running production infrastructure without a platform team behind it.',
      ],
    },
  },
]
