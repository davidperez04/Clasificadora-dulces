# Clasificador de Dulces — App Web

Dashboard en tiempo real para el proyecto del clasificador de dulces por colores.

## Requisitos

- [Node.js](https://nodejs.org/) v18 o superior

## Instalación y uso

```bash
# 1. Instalar dependencias (solo la primera vez)
npm install

# 2. Correr la app en modo desarrollo
npm run dev
```

Luego abres `http://localhost:5173` en el navegador.

---

## Conectar al Arduino

Cuando tu compañero tenga lista la IP del módulo WiFi, abre el archivo `.env` y cámbiala:

```
VITE_ARDUINO_URL=http://192.168.X.X
```

Guarda el archivo y la app se reconecta sola. Sin tocar código.

### Endpoints que debe exponer el Arduino

| Endpoint      | Qué devuelve                                      |
|---------------|--------------------------------------------------|
| `GET /ultimo` | `{ "ultimo_color": "rojo" }`                     |
| `GET /estado` | `{ "rojo": 5, "azul": 3, "verde": 2, ... }`     |

> ⚠️ El Arduino debe tener CORS habilitado. El header necesario es:
> `Access-Control-Allow-Origin: *`

---

## Estructura del proyecto

```
src/
├── components/
│   ├── ColorCard.jsx       Tarjeta de conteo por color
│   ├── ColorCard.module.css
│   ├── CandyChart.jsx      Gráfica de barras
│   ├── HistoryList.jsx     Historial de dulces
│   └── HistoryList.module.css
├── hooks/
│   └── useArduino.js       Toda la lógica de conexión al Arduino
├── App.jsx                 Componente principal
├── App.module.css
├── index.css               Estilos globales y variables de color
└── main.jsx                Entrada de la app
```

## Colores soportados

`rojo`, `naranja`, `amarillo`, `verde`, `azul`, `morado`

Si el Arduino maneja otros nombres, edita `COLOR_KEYS` en `src/hooks/useArduino.js`.
