import styles from './HistoryList.module.css'

const COLOR_HEX = {
  rojo: '#e8473f', naranja: '#f5891e', amarillo: '#f5d000',
  verde: '#4caf50', azul: '#4a90d9', morado: '#9b6dff',
}

export default function HistoryList({ history }) {
  if (!history.length) {
    return <div className={styles.empty}>Sin registros aún...</div>
  }

  return (
    <div className={styles.list}>
      {history.slice(0, 12).map((entry) => (
        <div key={entry.id} className={styles.row}>
          <span className={styles.dot} style={{ background: COLOR_HEX[entry.color] }} />
          <span className={styles.color}>{entry.color}</span>
          <span className={styles.time}>{entry.time}</span>
        </div>
      ))}
    </div>
  )
}
