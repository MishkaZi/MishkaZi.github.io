import { projects, type Project, type ProjectStatus } from '../data/projects'
import styles from './Work.module.css'

const statusText: Record<ProjectStatus, string> = {
  live: 'Live',
  private: 'Private code',
  client: 'Client work',
}

function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      {status === 'live' && <i className={styles.dot} aria-hidden="true" />}
      {statusText[status]}
    </span>
  )
}

function Links({ p }: { p: Project }) {
  if (p.links.length === 0) return null
  return (
    <div className={styles.links}>
      {p.links.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className={styles.link}>
          {l.label} ↗
        </a>
      ))}
    </div>
  )
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className={styles.stack} aria-label="Tech stack">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  )
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <article className={styles.featured} id={p.id}>
      <div className={styles.featuredHead}>
        <span className={styles.kind}>{p.kind}</span>
        <StatusBadge status={p.status} />
      </div>
      <h3 className={styles.featuredTitle}>{p.title}</h3>
      <p className={styles.featuredDesc}>{p.description}</p>
      <Stack items={p.stack} />
      <Links p={p} />
    </article>
  )
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className={styles.card} id={p.id}>
      <div className={styles.cardHead}>
        <span className={styles.kind}>{p.kind}</span>
        <StatusBadge status={p.status} />
      </div>
      <h3 className={styles.cardTitle}>{p.title}</h3>
      <p className={styles.cardDesc}>{p.summary}</p>
      <Stack items={p.stack} />
      <Links p={p} />
    </article>
  )
}

export default function Work() {
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section className={`section ${styles.work}`} id="work">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2>Things I've built and shipped.</h2>
          <span className="count">{projects.length} projects</span>
        </div>

        {featured && <FeaturedCard p={featured} />}

        <div className={styles.grid}>
          {rest.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </div>

        <p className={styles.footnote}>
          Some projects are client or commercial work - described in full, but the code stays private.
          More on <a href="https://github.com/MishkaZi" target="_blank" rel="noreferrer">GitHub ↗</a>.
        </p>
      </div>
    </section>
  )
}
