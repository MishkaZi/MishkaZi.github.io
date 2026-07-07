import styles from './Contact.module.css'

const socials = [
  { label: 'GitHub', url: 'https://github.com/MishkaZi' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/michaelzinoviev-webdev/' },
]

export default function Contact() {
  return (
    <section className={`section ${styles.contact}`} id="contact">
      <div className={`container ${styles.inner}`}>
        <p className="eyebrow">Contact</p>
        <h2 className={styles.h2}>Have something to build?</h2>
        <p className={styles.sub}>
          Open to interesting projects and collaborations. The fastest way to reach me is email.
        </p>
        <a className={styles.email} href="mailto:mikezinodev@gmail.com">mikezinodev@gmail.com</a>
        <div className={styles.socials}>
          {socials.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a>
          ))}
        </div>
      </div>
    </section>
  )
}
