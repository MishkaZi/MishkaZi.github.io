export interface Role {
  id: string
  company: string
  title: string
  start: string
  end: string | null
  oneLiner: string
  highlights: string[]
  projectIds: string[]
  stack: string[]
}

export const roles: Role[] = [
  {
    id: 'hitsearch',
    company: 'Hitsearch',
    title: 'Lead Full-Stack Developer',
    start: 'Feb 2024',
    end: null,
    oneLiner: 'End-to-end technical ownership: architecture, infrastructure, and every production system, from AI tooling to the servers underneath.',
    highlights: [
      'Architect and run the company\'s entire technical infrastructure - servers, deployments, and every production system.',
      'Built an AI content-creation tool over Claude and OpenAI on a clean, domain-driven backend.',
      'Designed and run a reusable WordPress theme powering multiple branded client SEO sites from one codebase.',
      'Shipped a World Cup 2026 plugin that auto-generates hundreds of SEO-structured pages from live sports data.',
      'Built a queue-driven affiliate content pipeline: AI-generated copy, composed images, multi-platform output.',
    ],
    projectIds: ['seo-blog-platform', 'ai-content-creator', 'affiliate-pipeline'],
    stack: ['PHP', 'WordPress', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB'],
  },
  {
    id: 'web3d',
    company: 'Web3D',
    title: 'Web Developer',
    start: 'Apr 2022',
    end: 'Feb 2024',
    oneLiner: 'WordPress builds from scratch, a self-service payment kiosk, and a dockerized lab-management system.',
    highlights: [
      'Intensively built WordPress websites from scratch for clients, theme and functionality included.',
      'Worked in support - fixing live issues and delivering solutions for client sites.',
      'Built a self-service ticketing kiosk end to end, including full Pelecard payment integration.',
      'Delivered a multi-container lab-management system for Technion electrical-engineering labs.',
    ],
    projectIds: ['akko-kiosk', 'lab-admin'],
    stack: ['Laravel', 'PHP', 'MySQL', 'React', 'Docker'],
  },
  {
    id: 'sea-of-spa',
    company: 'Sea of Spa',
    title: 'Webmaster',
    start: 'May 2021',
    end: 'Dec 2021',
    oneLiner: 'Ran the WordPress e-commerce store for a Dead Sea cosmetics manufacturer - where the WordPress work started.',
    highlights: [
      'Managed the full product catalog, checkout flow, and theme customization for a live e-commerce store.',
      'First production WordPress work - the starting point for everything built on WordPress since.',
    ],
    projectIds: [],
    stack: ['WordPress', 'WooCommerce', 'PHP'],
  },
]
