import { useState, useEffect, useRef, useCallback } from 'react'

// ── Colores del proyecto ──────────────────────────────────────────
const COLOR_KEYS = ['rojo', 'naranja', 'amarillo', 'verde', 'morado']

// Segundos sin recibir dulces para considerar que se acabaron
const SIN_DULCES_TIMEOUT = 10

const EMPTY_COUNTS = () => Object.fromEntries(COLOR_KEYS.map(k => [k, 0]))

function simulateCandy() {
  return COLOR_KEYS[Math.floor(Math.random() * COLOR_KEYS.length)]
}

export function useArduino() {
  const API_URL = import.meta.env.VITE_ARDUINO_URL || null
  const isSimulated = !API_URL

  const [counts, setCounts]         = useState(EMPTY_COUNTS())
  const [history, setHistory]       = useState([])
  const [connected, setConnected]   = useState(isSimulated)
  const [lastColor, setLastColor]   = useState(null)
  const [simRunning, setSimRunning] = useState(true)
  const [sinDulces, setSinDulces]   = useState(false) // ← NUEVO

  const lastCandyTime = useRef(null)  // timestamp del último dulce recibido
  const sinDulcesTimer = useRef(null) // timeout activo

  // Agrega un dulce y reinicia el temporizador de "sin dulces"
  const addCandy = useCallback((color) => {
    if (!COLOR_KEYS.includes(color)) return

    // Llegó un dulce → ya no están vacíos
    setSinDulces(false)
    lastCandyTime.current = Date.now()

    // Reinicia el temporizador
    if (sinDulcesTimer.current) clearTimeout(sinDulcesTimer.current)
    sinDulcesTimer.current = setTimeout(() => {
      setSinDulces(true)
    }, SIN_DULCES_TIMEOUT * 1000)

    setCounts(prev => ({ ...prev, [color]: prev[color] + 1 }))
    setLastColor(color)
    setHistory(prev => {
      const entry = {
        color,
        time: new Date().toLocaleTimeString('es-CO', {
          hour: '2-digit', minute: '2-digit', second: '2-digit'
        }),
        id: Date.now()
      }
      return [entry, ...prev].slice(0, 50)
    })
  }, [])

  const reset = useCallback(() => {
    setCounts(EMPTY_COUNTS())
    setHistory([])
    setLastColor(null)
    setSinDulces(false)
    lastCandyTime.current = null
    if (sinDulcesTimer.current) clearTimeout(sinDulcesTimer.current)
  }, [])

  // Polling al Arduino real
  useEffect(() => {
    if (isSimulated) return
    let lastSeen = null

    const poll = async () => {
      try {
        const res = await fetch(`${API_URL}/ultimo`, { signal: AbortSignal.timeout(2000) })
        const data = await res.json()
        setConnected(true)
        if (data.ultimo_color && data.ultimo_color !== lastSeen) {
          lastSeen = data.ultimo_color
          addCandy(data.ultimo_color)
        }
      } catch {
        setConnected(false)
      }
    }

    poll()
    const interval = setInterval(poll, 2000)
    return () => clearInterval(interval)
  }, [API_URL, isSimulated, addCandy])

  // Modo simulado — se detiene solo después de ~15 dulces para demostrar la alerta
  useEffect(() => {
    if (!isSimulated || !simRunning) return
    const interval = setInterval(() => {
      addCandy(simulateCandy())
    }, 1500)
    return () => clearInterval(interval)
  }, [isSimulated, simRunning, addCandy])

  // Limpieza del timer al desmontar
  useEffect(() => {
    return () => { if (sinDulcesTimer.current) clearTimeout(sinDulcesTimer.current) }
  }, [])

  const total = Object.values(counts).reduce((a, b) => a + b, 0)

  return {
    counts, history, connected, lastColor,
    total, isSimulated, simRunning, setSimRunning,
    reset, sinDulces,
  }
}

export { COLOR_KEYS }
