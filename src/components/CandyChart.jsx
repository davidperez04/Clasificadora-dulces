import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { COLOR_KEYS } from '../hooks/useArduino'

const COLOR_HEX = {
  rojo: '#e8473f', naranja: '#f5891e', amarillo: '#f5d000',
  verde: '#4caf50', morado: '#9b6dff',
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  return (
    <div style={{
      background: '#222', border: '1px solid #333', borderRadius: 4,
      padding: '6px 12px', fontSize: 12, fontFamily: 'var(--font-mono)',
    }}>
      <span style={{ color: COLOR_HEX[name] }}>■</span>
      {' '}{name}: <strong>{value}</strong>
    </div>
  )
}

export default function CandyChart({ counts }) {
  const data = COLOR_KEYS.map(k => ({ name: k, cantidad: counts[k] }))

  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} barSize={28} margin={{ top: 4, right: 4, bottom: 4, left: -20 }}>
        <XAxis
          dataKey="name"
          tick={{ fill: '#666', fontSize: 11, fontFamily: 'var(--font-mono)' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          allowDecimals={false}
          tick={{ fill: '#444', fontSize: 11, fontFamily: 'var(--font-mono)' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <Bar dataKey="cantidad" radius={[3, 3, 0, 0]}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={COLOR_HEX[entry.name]} opacity={0.85} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
