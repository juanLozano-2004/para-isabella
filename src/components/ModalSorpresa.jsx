import { useState, useEffect, useMemo } from 'react'
import Carta from './juegos/Carta'
import RascaGana from './juegos/RascaGana'
import Memoria from './juegos/Memoria'
import Constelacion from './juegos/Constelacion'
import Palabra from './juegos/Palabra'
import AtrapaCorazones from './juegos/AtrapaCorazones'
import Burbujas from './juegos/Burbujas'
import MaratonVideos from './juegos/MaratonVideos'

const JUEGOS = {
  carta: Carta, rasca: RascaGana, memoria: Memoria, constelacion: Constelacion,
  palabra: Palabra, atrapa: AtrapaCorazones, burbujas: Burbujas,
  maraton: MaratonVideos
}

function MensajeFinal({ texto }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    if (n >= texto.length) return
    const t = setTimeout(() => setN(n + 1), 40)
    return () => clearTimeout(t)
  }, [n, texto])

  let k = 0
  const palabras = texto.split(' ')

  return (
    <p className="mensaje-final">
      {palabras.map((p, wi) => {
        const ini = k
        k += p.length + 1
        if (ini >= n) return null
        return (
          <span key={wi}>
            <span className="palabra">
              {p.slice(0, n - ini).split('').map((c, ci) => (
                <span key={ci} className="letra">{c}</span>
              ))}
            </span>{' '}
          </span>
        )
      })}
      {n < texto.length && <span className="cursor">|</span>}
    </p>
  )
}

function Lluvia() {
  const items = useMemo(() => Array.from({ length: 35 }, (_, i) => ({
    i,
    x: Math.random() * 100,
    d: Math.random() * 1.5,
    t: 2 + Math.random() * 2.5,
    s: 0.8 + Math.random() * 1.4,
    e: ['💖', '💗', '💕', '🌸', '✨'][i % 5]
  })), [])

  return (
    <div className="lluvia">
      {items.map((c) => (
        <span key={c.i} style={{
          left: c.x + '%', animationDelay: c.d + 's',
          animationDuration: c.t + 's', fontSize: c.s + 'rem'
        }}>{c.e}</span>
      ))}
    </div>
  )
}

export default function ModalSorpresa({ sorpresa, onCerrar }) {
  const lista = Array.isArray(sorpresa) ? sorpresa : [sorpresa]
  const [indice, setIndice] = useState(0)
  const activa = lista[indice] || lista[0]
  const Juego = JUEGOS[activa.tipo] || Carta
  const [ganado, setGanado] = useState(false)

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onCerrar()
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [onCerrar])

  return (
    <div className="modal-fondo" onClick={onCerrar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="cerrar" onClick={onCerrar} aria-label="Cerrar">×</button>
        {lista.length > 1 && (
          <div className="selector-sorpresas" aria-label="Elegir sorpresa">
            {lista.map((item, i) => (
              <button
                key={item.fecha + item.titulo}
                className={i === indice ? 'activa' : ''}
                onClick={() => {
                  setIndice(i)
                  setGanado(false)
                }}
              >
                Sorpresa {i + 1}
              </button>
            ))}
          </div>
        )}
        <h2 className="modal-titulo">{activa.titulo}</h2>
        <Juego key={activa.fecha + activa.titulo} sorpresa={activa} onGanar={() => setGanado(true)} />
        {ganado && <MensajeFinal texto={activa.mensaje} />}
      </div>
      {ganado && <Lluvia />}
    </div>
  )
}