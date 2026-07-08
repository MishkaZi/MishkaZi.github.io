import { useState } from 'react'
import { roles } from '../data/experience'
import { projects } from '../data/projects'
import styles from './Experience.module.css'

function formatRange(start: string, end: string | null) {
  return end ? `${start} - ${end}` : `${start} - Present`
}

export default function Experience({ onShowProject }: { onShowProject: (id: string) => void }) {
  const [activeId, setActiveId] = useState(roles[0].id)
  const active = roles.find((r) => r.id === activeId) ?? roles[0]

  const builtHere = active.projectIds
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <section className={`section ${styles.experience}`} id="experience">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Experience</p>
          <h2>Where this was built.</h2>
        </div>

        <div className={styles.layout}>
          <div className={styles.rail} aria-label="Roles">
            {roles.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`${styles.railItem} ${r.id === activeId ? styles.railActive : ''}`}
                aria-current={r.id === activeId}
                onClick={() => setActiveId(r.id)}
              >
                <span className={styles.railDot} aria-hidden="true" />
                <span className={styles.railText}>
                  <span className={styles.railCompany}>{r.company}</span>
                  <span className={styles.railDates}>{formatRange(r.start, r.end)}</span>
                </span>
              </button>
            ))}
          </div>

          <div className={styles.panel}>
            <p className={styles.role}>
              {active.title} · {active.company}
            </p>
            <p className={styles.oneLiner}>{active.oneLiner}</p>
            <ul className={styles.highlights}>
              {active.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
            <ul className={styles.stack} aria-label="Tech stack">
              {active.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            {builtHere.length > 0 && (
              <div className={styles.builtHere}>
                <p className={styles.builtLabel}>Built here</p>
                <div className={styles.builtChips}>
                  {builtHere.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={styles.builtChip}
                      onClick={() => onShowProject(p.id)}
                    >
                      {p.title} →
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <figure className={styles.quote}>
          <blockquote>
            "Gets the job done no matter the obstacles… progressed far beyond the course
            content independently. An asset in every workspace."
          </blockquote>
          <figcaption>- Simon Key, instructor, John Bryce</figcaption>
        </figure>
      </div>
    </section>
  )
}
