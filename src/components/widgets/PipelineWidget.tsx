import styles from './PipelineWidget.module.css'

const nodes = ['prompt', 'queue', 'model', 'post']

export default function PipelineWidget() {
  return (
    <div className={styles.widget} aria-hidden="true">
      <div className={styles.track}>
        <span className={styles.pulse} />
        {nodes.map((n, i) => (
          <div
            className={styles.node}
            key={n}
            style={{ ['--delay' as string]: `${i * 0.5}s` }}
          >
            <span className={styles.dot} />
            <span className={styles.label}>{n}</span>
          </div>
        ))}
      </div>
      <p className={styles.caption}>prompt → queue → model → post · unattended</p>
    </div>
  )
}
