import styles from './Hero.module.css'

const coverage = [
  { label: 'Quads', pct: 100 },
  { label: 'Glutes', pct: 78 },
  { label: 'Back', pct: 64 },
  { label: 'Chest', pct: 52 },
  { label: 'Calves', pct: 31 },
]

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="eyebrow">// full-stack developer</p>
          <h1 className={styles.headline}>I build software that stays online.</h1>
          <p className={styles.lead}>
            AI content tools, multi-client <b>SEO platforms</b> at Hitsearch, and{' '}
            <b>Full Coverage</b> - my own live SaaS. From PHP and Laravel to Next.js,
            from job queues to payments.
          </p>
          <div className={styles.cta}>
            <a className={`${styles.btn} ${styles.primary}`} href="#work">View work</a>
            <a
              className={styles.btn}
              href="https://fullcoverage.app"
              target="_blank"
              rel="noreferrer"
            >
              fullcoverage.app ↗
            </a>
          </div>
        </div>

        <figure className={styles.card} aria-label="Full Coverage - live product preview">
          <div className={styles.bar}>
            <span /><span /><span />
            <span className={styles.url}>fullcoverage.app</span>
          </div>
          <div className={styles.body}>
            <div className={styles.cardHead}>
              <span className={styles.cardTitle}>Weekly muscle coverage</span>
              <span className={styles.liveTag}>● live</span>
            </div>
            <div className={styles.cov}>
              {coverage.map((c) => (
                <div className={styles.row} key={c.label}>
                  <span className={styles.covLabel}>{c.label}</span>
                  <span className={styles.track}>
                    <span
                      className={styles.fill}
                      style={{ ['--w' as string]: `${c.pct}%` }}
                    />
                  </span>
                  <span className={styles.pct}>{c.pct}%</span>
                </div>
              ))}
            </div>
            <p className={styles.note}>
              Swap a machine → coverage recalculates instantly, muscle by muscle.
            </p>
          </div>
        </figure>
      </div>
    </section>
  )
}
