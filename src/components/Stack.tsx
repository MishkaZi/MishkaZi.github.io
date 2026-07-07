import { stackTop } from '../data/projects'
import styles from './Stack.module.css'

export default function Stack() {
  return (
    <section className={`section ${styles.stackSection}`} id="stack">
      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          <p className="eyebrow">Approach</p>
          <h2 className={styles.h2}>
            I like the boring parts — the ones that keep software running after launch.
          </h2>
          <p className={styles.body}>
            I'm a full-stack developer at <b>Hitsearch</b>, where I build AI content tooling
            and a multi-client WordPress SEO platform serving live search traffic. On the side
            I run <b>Full Coverage</b>, my own SaaS. I care about the details between an idea and
            something people actually use: clean architecture, real deployments, and code that
            holds up in production.
          </p>
          <figure className={styles.quote}>
            <blockquote>
              "Gets the job done no matter the obstacles… progressed far beyond the course content
              independently. An asset in every workspace."
            </blockquote>
            <figcaption>— Simon Key, instructor</figcaption>
          </figure>
        </div>

        <div className={styles.stackCol}>
          <p className={styles.stackLabel}>Working with</p>
          <ul className={styles.chips}>
            {stackTop.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
