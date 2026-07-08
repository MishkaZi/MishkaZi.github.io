import styles from './CoverageWidget.module.css'

const bars = [
  { label: 'Quads', from: 62, to: 100 },
  { label: 'Glutes', from: 90, to: 78 },
  { label: 'Back', from: 40, to: 64 },
  { label: 'Chest', from: 70, to: 52 },
]

export default function CoverageWidget() {
  return (
    <div className={styles.widget} aria-hidden="true">
      <div className={styles.rows}>
        {bars.map((b, i) => (
          <div
            className={styles.row}
            key={b.label}
            style={{ ['--delay' as string]: `${i * 0.4}s` }}
          >
            <span className={styles.label}>{b.label}</span>
            <span className={styles.track}>
              <span
                className={styles.fill}
                style={{
                  ['--from' as string]: `${b.from}%`,
                  ['--to' as string]: `${b.to}%`,
                }}
              />
            </span>
          </div>
        ))}
      </div>
      <p className={styles.caption}>swap leg press → hack squat · recalculating</p>
    </div>
  )
}
