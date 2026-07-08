import { useEffect, useState } from 'react'
import styles from './ThemeWidget.module.css'

const brands = [
  { name: 'Hard Rock Blog', color: '#e6555f' },
  { name: '888 Casino SEO', color: '#f0a24b' },
  { name: 'World Cup 2026', color: '#3fb950' },
]

export default function ThemeWidget() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return
    const id = setInterval(() => setI((n) => (n + 1) % brands.length), 2600)
    return () => clearInterval(id)
  }, [])

  const brand = brands[i]

  return (
    <div className={styles.widget} aria-hidden="true">
      <div className={styles.mock} style={{ ['--brand' as string]: brand.color }}>
        <div className={styles.chrome}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
        <div className={styles.mockHead}>
          <span className={styles.logo} />
          <span className={styles.mockName}>{brand.name}</span>
        </div>
        <div className={styles.mockBody}>
          <span className={styles.line} />
          <span className={styles.line} />
          <span className={styles.btn} />
        </div>
      </div>
      <p className={styles.caption}>one theme · configured per client in admin</p>
    </div>
  )
}
