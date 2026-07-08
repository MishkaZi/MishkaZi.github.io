import { skills, alsoWorkingWith } from '../data/skills'
import type { SkillId } from '../data/types'
import CapabilityCard from './CapabilityCard'
import styles from './Capabilities.module.css'

export default function Capabilities({
  activeSkill,
  onExplore,
}: {
  activeSkill: SkillId | null
  onExplore: (id: SkillId) => void
}) {
  return (
    <section className={`section ${styles.capabilities}`} id="skills">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">What I do</p>
          <h2>Four things I'm actually good at.</h2>
          <span className="count">{skills.length} core skills</span>
        </div>

        <div className={styles.grid}>
          {skills.map((skill) => (
            <CapabilityCard
              key={skill.id}
              skill={skill}
              active={activeSkill === skill.id}
              onExplore={onExplore}
            />
          ))}
        </div>

        <div className={styles.also}>
          <p className={styles.alsoLabel}>Also working with</p>
          <ul className={styles.chips}>
            {alsoWorkingWith.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
