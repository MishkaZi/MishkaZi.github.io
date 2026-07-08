import avatar from '../assets/circle-cropped.png'
import styles from './About.module.css'

const facts = [
  'Haifa District, Israel',
  'Coding professionally since 2021',
  'Lead Full-Stack Developer @ Hitsearch',
  'Hebrew · English · Russian',
]

export default function About() {
  return (
    <section className={`section ${styles.about}`} id="about">
      <div className="container">
        <div className={styles.header}>
          <img
            className={styles.photo}
            src={avatar}
            alt="Michael Zinoviev"
            width={64}
            height={64}
            loading="lazy"
          />
          <div>
            <p className="eyebrow">About</p>
            <h2 className={styles.h2}>An experienced full-stack developer who solves the hard part.</h2>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className={styles.body}>
              I'm a full-stack developer who thinks in terms of what a problem actually
              requires - the algorithm, the data model, the integration - not just the
              interface on top of it. My range runs from PHP and WordPress to Node, React,
              and Next.js, with AI APIs wired in wherever they solve a real problem.
            </p>
            <p className={styles.body}>
              My process is the same regardless of stack: pull the problem apart, find the
              logic that actually solves it, ship it, and keep it working once it's live.
              That shows up as a muscle-coverage algorithm, a streaming filter bot, a
              multi-client WordPress platform, and AI pipelines running unattended in
              production.
            </p>
          </div>

          <ul className={styles.facts}>
            {facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
