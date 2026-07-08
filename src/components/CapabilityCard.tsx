import type { Skill } from '../data/skills'
import type { SkillId } from '../data/types'
import { projects } from '../data/projects'
import CoverageWidget from './widgets/CoverageWidget'
import ThemeWidget from './widgets/ThemeWidget'
import PipelineWidget from './widgets/PipelineWidget'
import TerminalWidget from './widgets/TerminalWidget'
import styles from './CapabilityCard.module.css'

const backendLines = [
  '$ pelecard charge --amount 42.00',
  '→ auth ok · capturing',
  '✓ 200 success',
]

function renderWidget(skill: Skill) {
  switch (skill.widget) {
    case 'coverage':
      return <CoverageWidget />
    case 'theme':
      return <ThemeWidget />
    case 'pipeline':
      return <PipelineWidget />
    case 'terminal':
      return <TerminalWidget lines={backendLines} />
  }
}

export default function CapabilityCard({
  skill,
  active,
  onExplore,
}: {
  skill: Skill
  active: boolean
  onExplore: (id: SkillId) => void
}) {
  const proof = skill.projectIds
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <article className={`${styles.card} ${active ? styles.active : ''}`}>
      <div className={styles.head}>
        <h3 className={styles.title}>{skill.title}</h3>
        {skill.major && <span className={styles.majorBadge}>Major experience</span>}
      </div>
      <p className={styles.strapline}>{skill.strapline}</p>

      <div className={styles.widgetSlot}>{renderWidget(skill)}</div>

      <p className={styles.blurb}>{skill.blurb}</p>

      <p className={styles.proof}>
        Proves it:{' '}
        {proof.map((p, i) => (
          <span key={p.id}>
            {i > 0 && ' · '}
            {p.title}
          </span>
        ))}
      </p>

      <button
        type="button"
        className={styles.explore}
        aria-pressed={active}
        onClick={() => onExplore(skill.id)}
      >
        {active ? 'Showing in Work ✓' : `Explore projects (${skill.projectIds.length})`}
      </button>
    </article>
  )
}
