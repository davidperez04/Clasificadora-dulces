import { useEffect, useRef } from 'react'
import styles from './ColorCard.module.css'

const COLOR_META = {
  rojo:     { label: 'Rojo',     cssVar: '--c-rojo' },
  naranja:  { label: 'Naranja',  cssVar: '--c-naranja' },
  amarillo: { label: 'Amarillo', cssVar: '--c-amarillo' },
  verde:    { label: 'Verde',    cssVar: '--c-verde' },
  
  morado:   { label: 'Morado',   cssVar: '--c-morado' },
}

export default function ColorCard({ color, count, total, isActive }) {
  const meta = COLOR_META[color]
  const pct = total > 0 ? Math.round((count / total) * 100) : 0
  const cardRef = useRef(null)

  useEffect(() => {
    if (isActive && cardRef.current) {
      cardRef.current.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }],
        { duration: 300, easing: 'ease-out' }
      )
    }
  }, [count, isActive])

  return (
    <div
      ref={cardRef}
      className={`${styles.card} ${isActive ? styles.active : ''}`}
      style={{ '--accent': `var(${meta.cssVar})` }}
    >
      <div className={styles.topRow}>
        <span className={styles.dot} />
        <span className={styles.label}>{meta.label}</span>
      </div>
      <div className={styles.count}>{count}</div>
      <div className={styles.barWrap}>
        <div className={styles.bar} style={{ width: `${pct}%` }} />
      </div>
      <div className={styles.pct}>{pct}%</div>
    </div>
  )
}
