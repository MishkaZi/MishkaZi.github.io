import type { KeyboardEvent } from 'react'
import { projects, type Project, type ProjectStatus } from '../data/projects'
import { skills } from '../data/skills'
import type { SkillId } from '../data/types'
import CaseStudy from './CaseStudy'
import styles from './Work.module.css'

const statusText: Record<ProjectStatus, string> = {
  live: 'Live',
  private: 'Private code',
  client: 'Client work',
}

function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      {status === 'live' && <i className={styles.dot} aria-hidden="true" />}
      {statusText[status]}
    </span>
  )
}

function Links({ p }: { p: Project }) {
  if (p.links.length === 0) return null
  return (
    <div className={styles.links}>
      {p.links.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className={styles.link}>
          {l.label} ↗
        </a>
      ))}
    </div>
  )
}

function TechStack({ items }: { items: string[] }) {
  return (
    <ul className={styles.stack} aria-label="Tech stack">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  )
}

function SkillChips({
  ids,
  activeSkill,
  onSelect,
}: {
  ids: SkillId[]
  activeSkill: SkillId | null
  onSelect: (id: SkillId) => void
}) {
  return (
    <div className={styles.skillChips}>
      {ids.map((id) => {
        const skill = skills.find((s) => s.id === id)
        if (!skill) return null
        return (
          <button
            key={id}
            type="button"
            className={`${styles.skillChip} ${activeSkill === id ? styles.skillChipActive : ''}`}
            onClick={() => onSelect(id)}
          >
            {skill.short}
          </button>
        )
      })}
    </div>
  )
}

interface CardProps {
  p: Project
  activeSkill: SkillId | null
  onSelectSkill: (id: SkillId) => void
  expanded: boolean
  onToggleProject: (id: string) => void
  dimmed?: boolean
}

function ProjectBody({ p, activeSkill, onSelectSkill, expanded, onToggleProject }: CardProps) {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && expanded) {
      e.stopPropagation()
      onToggleProject(p.id)
    }
  }

  return (
    <>
      <div className={styles.cardFooter}>
        <SkillChips ids={p.skills} activeSkill={activeSkill} onSelect={onSelectSkill} />
        <button
          type="button"
          className={styles.caseToggle}
          aria-expanded={expanded}
          aria-controls={`${p.id}-case`}
          onClick={() => onToggleProject(p.id)}
        >
          {expanded ? 'Close case study' : 'Case study →'}
        </button>
      </div>
      <div
        className={`${styles.reveal} ${expanded ? styles.open : ''}`}
        id={`${p.id}-case`}
        aria-hidden={!expanded}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.revealInner}>
          <CaseStudy data={p.caseStudy} active={expanded} />
        </div>
      </div>
      <Links p={p} />
    </>
  )
}

function FeaturedCard(props: CardProps) {
  const { p, expanded, dimmed } = props
  return (
    <article
      className={`${styles.featured} ${expanded ? styles.expanded : ''} ${dimmed ? styles.dimmed : ''}`}
      id={p.id}
    >
      <div className={styles.featuredHead}>
        <span className={styles.kind}>{p.kind}</span>
        <StatusBadge status={p.status} />
      </div>
      <h3 className={styles.featuredTitle}>{p.title}</h3>
      <p className={styles.featuredDesc}>{p.description}</p>
      <TechStack items={p.stack} />
      <ProjectBody {...props} />
    </article>
  )
}

function ProjectCard(props: CardProps) {
  const { p, expanded } = props
  return (
    <article className={`${styles.card} ${expanded ? styles.expanded : ''}`} id={p.id}>
      <div className={styles.cardHead}>
        <span className={styles.kind}>{p.kind}</span>
        <StatusBadge status={p.status} />
      </div>
      <h3 className={styles.cardTitle}>{p.title}</h3>
      <p className={styles.cardDesc}>{p.summary}</p>
      <TechStack items={p.stack} />
      <ProjectBody {...props} />
    </article>
  )
}

export default function Work({
  activeSkill,
  onClearSkill,
  onSelectSkill,
  openProject,
  onToggleProject,
}: {
  activeSkill: SkillId | null
  onClearSkill: () => void
  onSelectSkill: (id: SkillId) => void
  openProject: string | null
  onToggleProject: (id: string) => void
}) {
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  const matches = (p: Project) => !activeSkill || p.skills.includes(activeSkill)
  const visibleRest = rest.filter(matches)
  const totalMatching = projects.filter(matches).length
  const activeSkillData = activeSkill ? skills.find((s) => s.id === activeSkill) : null

  return (
    <section className={`section ${styles.work}`} id="work">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2>Proof, not promises.</h2>
        </div>

        <div className={styles.filterBar} aria-live="polite">
          {activeSkillData ? (
            <>
              <span className={styles.filterStatus}>
                Showing {totalMatching} of {projects.length} · {activeSkillData.short}
              </span>
              <button type="button" className={styles.clearFilter} onClick={onClearSkill}>
                Show all ×
              </button>
            </>
          ) : (
            <span className={styles.filterStatus}>{projects.length} projects</span>
          )}
        </div>

        {featured && (
          <FeaturedCard
            p={featured}
            activeSkill={activeSkill}
            onSelectSkill={onSelectSkill}
            expanded={openProject === featured.id}
            onToggleProject={onToggleProject}
            dimmed={!matches(featured)}
          />
        )}

        <div className={styles.grid}>
          {visibleRest.map((p) => (
            <ProjectCard
              key={p.id}
              p={p}
              activeSkill={activeSkill}
              onSelectSkill={onSelectSkill}
              expanded={openProject === p.id}
              onToggleProject={onToggleProject}
            />
          ))}
        </div>

        <p className={styles.footnote}>
          Some projects are client or commercial work - described in full, but the code stays private.
          More on <a href="https://github.com/MishkaZi" target="_blank" rel="noreferrer">GitHub ↗</a>.
        </p>
      </div>
    </section>
  )
}
