import TerminalWidget from './widgets/TerminalWidget'
import styles from './Hero.module.css'

const terminalLines = [
  '$ problem: weekly muscle coverage, per machine swap',
  '→ activation vectors × session → heatmap',
  '✓ shipped: fullcoverage.app',
]

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="eyebrow">// problem solver · full-stack developer</p>
          <h1 className={styles.headline}>I turn complex problems into working solutions.</h1>
          <p className={styles.lead}>
            Algorithms, automation scripts, APIs and AI systems - from a{' '}
            <b>muscle-coverage engine</b> that recalculates in real time to{' '}
            <b>WordPress platforms</b> serving live search traffic. If it needs real
            logic, I'm interested.
          </p>
          <div className={styles.cta}>
            <a className={`${styles.btn} ${styles.primary}`} href="#skills">What I do</a>
            <a className={styles.btn} href="#work">See the proof</a>
          </div>
        </div>

        <div className={styles.cardWrap}>
          <TerminalWidget lines={terminalLines} title="fullcoverage.app" />
        </div>
      </div>
    </section>
  )
}
