import { useArduino, COLOR_KEYS } from './hooks/useArduino'
import ColorCard from './components/ColorCard'
import CandyChart from './components/CandyChart'
import HistoryList from './components/HistoryList'
import styles from './App.module.css'

export default function App() {
  const {
    counts, history, connected, lastColor,
    total, isSimulated, simRunning, setSimRunning, reset, sinDulces,
  } = useArduino()

  return (
    <div className={styles.layout}>

      {/* ── Alerta sin dulces ── */}
      {sinDulces && total > 0 && (
        <div className={styles.alerta}>
          <span className={styles.alertaIcon}>⚠</span>
          <div className={styles.alertaText}>
            <strong>Se acabaron los dulces</strong>
            <p>No se ha clasificado ningún dulce en los últimos 10 segundos.</p>
          </div>
          <button onClick={reset} className={styles.alertaBtn}>Reiniciar</button>
        </div>
      )}

      {/* ── Header ── */}
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Clasificador de dulces</h1>
          <p className={styles.subtitle}>Sensor de color · Arduino</p>
        </div>
        <div className={styles.statusGroup}>
          <span className={`${styles.statusDot} ${connected ? styles.on : styles.off}`} />
          <span className={styles.statusLabel}>
            {isSimulated ? 'modo simulado' : connected ? 'conectado' : 'sin conexión'}
          </span>
        </div>
      </header>

      {/* ── Stat rápida ── */}
      <div className={styles.totalBar}>
        <span className={styles.totalNum}>{total}</span>
        <span className={styles.totalLabel}>dulces clasificados</span>
        {lastColor && !sinDulces && (
          <span className={styles.lastBadge} style={{ '--accent': `var(--c-${lastColor})` }}>
            último: {lastColor}
          </span>
        )}
      </div>

      {/* ── Tarjetas por color ── */}
      <section>
        <p className={styles.sectionTitle}>Conteo por color</p>
        <div className={styles.cards}>
          {COLOR_KEYS.map(k => (
            <ColorCard
              key={k}
              color={k}
              count={counts[k]}
              total={total}
              isActive={lastColor === k}
            />
          ))}
        </div>
      </section>

      {/* ── Gráfica + Historial ── */}
      <div className={styles.bottom}>
        <section className={styles.chartSection}>
          <p className={styles.sectionTitle}>Distribución</p>
          <CandyChart counts={counts} />
        </section>

        <section className={styles.historySection}>
          <p className={styles.sectionTitle}>Historial reciente</p>
          <HistoryList history={history} />
        </section>
      </div>

      {/* ── Controles ── */}
      <footer className={styles.footer}>
        {isSimulated && (
          <button onClick={() => setSimRunning(r => !r)}>
            {simRunning ? '⏸ pausar sim' : '▶ reanudar sim'}
          </button>
        )}
        <button onClick={reset}>↺ reiniciar</button>
        {isSimulated && (
          <span className={styles.hint}>
            Para conectar el Arduino: agrega la IP en el archivo <code>.env</code>
          </span>
        )}
      </footer>

    </div>
  )
}
