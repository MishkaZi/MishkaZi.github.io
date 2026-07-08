import { useEffect, useRef } from 'react'
import type { CaseStudy as CaseStudyData } from '../data/projects'
import styles from './CaseStudy.module.css'

export default function CaseStudy({ data, active }: { data: CaseStudyData; active: boolean }) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (active) headingRef.current?.focus()
  }, [active])

  return (
    <div className={styles.caseStudy}>
      <h4 className={styles.heading} tabIndex={-1} ref={headingRef}>
        Case study
      </h4>

      <div className={styles.block}>
        <p className={styles.label}>Problem</p>
        <p className={styles.text}>{data.problem}</p>
      </div>

      <div className={styles.block}>
        <p className={styles.label}>Approach</p>
        <ul className={styles.list}>
          {data.approach.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </div>

      <div className={styles.block}>
        <p className={styles.label}>Hard parts</p>
        <ul className={styles.list}>
          {data.hardParts.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      </div>

      {data.outcome && (
        <div className={styles.block}>
          <p className={styles.label}>Outcome</p>
          <p className={styles.text}>{data.outcome}</p>
        </div>
      )}
    </div>
  )
}
