import { useEffect, useRef } from 'react'
import { m as motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import Illustration from './Illustration.jsx'
import { useLiveKw } from '../hooks.js'
import { useMedia, usePointer } from '../motion.js'

function Sparkline({ hist }) {
  const mn = 350, mx = 450
  const d = hist
    .map((v, i) => `${i ? 'L' : 'M'}${((i / (hist.length - 1)) * 260).toFixed(1)} ${(54 - ((v - mn) / (mx - mn)) * 50).toFixed(1)}`)
    .join('')
  return (
    <svg viewBox="0 0 260 54" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="spk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8c93a" stopOpacity=".45" />
          <stop offset="1" stopColor="#a8c93a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d}L260 54L0 54Z`} fill="url(#spk)" />
      <path d={d} fill="none" stroke="#3d6b48" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  )
}

export default function Hero() {
  const { kw, hist } = useLiveKw()
  const hero = useRef(null)
  const board = useRef(null)
  const reduce = useReducedMotion()
  const wide = useMedia('(min-width: 601px)')
  const { sx, sy } = usePointer(hero)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })

  // El display del medidor dibujado en el tablero muestra el mismo valor que el celular.
  useEffect(() => {
    const lcd = board.current?.querySelector('#lcd')
    if (lcd) lcd.textContent = String(kw)
  }, [kw])

  // Profundidad: el tablero queda atrás y gira hacia el celular; el celular está más cerca.
  // El puntero inclina las dos capas (más la cercana) y el scroll las separa (parallax).
  const bBase = wide ? 6 : 0
  const pBase = wide ? -9 : 0
  const boardRY = useTransform(sx, (v) => bBase + v * 5)
  const boardRX = useTransform(sy, (v) => v * -3)
  const phoneRY = useTransform(sx, (v) => pBase + v * 9)
  const phoneRX = useTransform(sy, (v) => v * -5)
  const glareX = useTransform(sx, (v) => `${v * 60}%`)
  const glareY = useTransform(sy, (v) => `${v * 40}%`)
  const boardY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 36])
  const phoneY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -56])

  return (
    <section className="band hero" id="inicio" ref={hero}>
      <div className="hero-bg" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-top">
          <h1 className="in-1">Tu tablero eléctrico, en el celular.</h1>
          <div>
            <p className="lead in-2">Ponemos un equipo chico en tu tablero. Desde ese día ves cuánto consumís, manejás tus equipos desde el celular, y te avisamos si algo falla.</p>
            <div className="ctas in-3">
              <a className="btn pri" href="#contacto">Pedí una demo</a>
              <a className="btn ghost" href="#como">Cómo funciona</a>
            </div>
          </div>
        </div>
        <ul className="facts in-4">
          <li>No cambiás tus medidores</li>
          <li>Se instala en una visita</li>
          <li>Soporte por chat y videollamada</li>
        </ul>
        <div className="stage">
          <div className="lyr lyr-board in-5">
            <motion.figure className="board shot" ref={board} style={{ rotateY: boardRY, rotateX: boardRX, y: boardY }}>
              <Illustration name="tablero" />
              <motion.span className="glare" aria-hidden="true" style={{ x: glareX, y: glareY }} />
              <span className="cap">Tu tablero</span>
            </motion.figure>
          </div>
          <div className="link in-5" aria-hidden="true">
            <svg viewBox="0 0 120 60" preserveAspectRatio="none">
              <path d="M0 30H120" stroke="#a8c93a" strokeOpacity=".22" strokeWidth="8" fill="none" strokeLinecap="round" />
              <path className="flow" d="M0 30H120" stroke="#a8c93a" strokeWidth="3" fill="none" strokeLinecap="round" />
              <circle className="pkt" cx="0" cy="30" r="5" fill="#d9ef7a" />
            </svg>
            <span>Wi‑Fi</span>
          </div>
          <div className="lyr lyr-phone in-6">
            <motion.div
              className="phone"
              style={{ rotateY: phoneRY, rotateX: phoneRX, y: phoneY }}
              role="img"
              aria-label={`La app de isOnDu en un celular: consumo ahora ${kw} kW, tensión por fase, una alarma en L2 y el botón de ayuda.`}
            >
              <div className="screen">
                <span className="island" aria-hidden="true" />
                <div className="sb"><span>10:24</span><span>● ● ●</span></div>
                <div className="apph"><b>Planta Norte</b><span className="pill live">En línea</span></div>
                <div className="big"><small>Consumo ahora</small><div className="kw">{kw} kW</div><Sparkline hist={hist} /></div>
                <div className="rows">
                  <div><small>L1</small><b>231 V</b></div>
                  <div className="al"><small>L2</small><b>196 V</b></div>
                  <div><small>L3</small><b>229 V</b></div>
                </div>
                <div className="alert"><b>Tensión baja en L2</b>Te avisamos por email a las 10:21.</div>
                <div className="tabs"><span>Inicio</span><span>Equipos</span><span>Alarmas</span><span>Cuenta</span></div>
                <span className="bubble" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="#a8c93a" strokeWidth="2.2" strokeLinejoin="round" /></svg></span>
                <motion.span className="glare" aria-hidden="true" style={{ x: glareX, y: glareY }} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
