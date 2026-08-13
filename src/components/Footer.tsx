import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.brand}>Michael Zinoviev</span>
        <span className={styles.meta}>
          © {__BUILD_YEAR__} · Built with React &amp; Vite · Tirat Carmel, Israel
        </span>
      </div>
    </footer>
  )
}
