import styles from './TerminalWidget.module.css'

export default function TerminalWidget({
  lines,
  title = 'terminal',
}: {
  lines: string[]
  title?: string
}) {
  return (
    <div className={styles.widget} aria-hidden="true">
      <div className={styles.bar}>
        <span /><span /><span />
        <span className={styles.title}>{title}</span>
      </div>
      <div className={styles.body}>
        {lines.map((line, i) => (
          <p
            className={styles.line}
            key={i}
            style={{ ['--delay' as string]: `${i * 0.55}s` }}
          >
            {line}
            {i === lines.length - 1 && <span className={styles.cursor} />}
          </p>
        ))}
      </div>
    </div>
  )
}
