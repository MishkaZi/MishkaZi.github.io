import type { SkillId } from './types'

export type WidgetKind = 'coverage' | 'theme' | 'pipeline' | 'terminal'

export interface Skill {
  id: SkillId
  title: string
  /** short label for chips, e.g. "Algorithms" */
  short: string
  strapline: string
  blurb: string
  widget: WidgetKind
  projectIds: string[]
  major?: boolean
}

export const skills: Skill[] = [
  {
    id: 'algorithms',
    title: 'Complex solutions, algorithms & scripts',
    short: 'Algorithms & scripts',
    strapline: 'When the problem is the logic itself.',
    blurb:
      'Muscle-activation math that recalculates a training plan in real time, a streaming filter bot that separates signal from noise in a live feed - the kind of work where the hard part is the algorithm, not the UI.',
    widget: 'coverage',
    projectIds: ['full-coverage', 'twitter-bot', 'lab-admin'],
  },
  {
    id: 'wordpress',
    title: 'Complex WordPress themes & plugins',
    short: 'WordPress',
    strapline: 'Not page-builder WordPress - platform WordPress.',
    blurb:
      'One reusable theme powering many branded client sites, configured entirely from the admin - no per-client code. A companion plugin that generates hundreds of SEO-structured pages from live sports data. My deepest, most repeated area of work.',
    widget: 'theme',
    projectIds: ['seo-blog-platform'],
    major: true,
  },
  {
    id: 'ai',
    title: 'AI APIs & AI systems',
    short: 'AI systems',
    strapline: 'LLMs wired into real pipelines, not demos.',
    blurb:
      'Streaming chat over Claude and OpenAI inside a clean, domain-driven backend. A queue-driven pipeline that ranks products, generates copy with an LLM, and composes branded images - unattended, at scale.',
    widget: 'pipeline',
    projectIds: ['ai-content-creator', 'affiliate-pipeline'],
  },
  {
    id: 'backend',
    title: 'APIs & backend systems',
    short: 'Backend & APIs',
    strapline: 'The part users never see and always feel.',
    blurb:
      'Payment integrations with real success/failure/cancel flows, job queues, dockerized multi-container systems, clean architecture that survives contact with production.',
    widget: 'terminal',
    projectIds: ['akko-kiosk', 'lab-admin', 'ai-content-creator', 'affiliate-pipeline'],
  },
]

export const alsoWorkingWith: string[] = [
  'PHP', 'Next.js', 'React', 'Laravel', 'Node.js', 'TypeScript', 'Vue 3', 'MongoDB', 'MySQL', 'Docker',
]
