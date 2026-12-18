import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { serviceIcons } from '../data/art.js'

// Una escena chica por servicio, dibujada con el mismo lenguaje de la app (datos de ejemplo).
export const SCENES = {
  tool: () => (
    <ol className="sc-steps">
      <li data-done><b>Relevamiento</b><span>Martes 10:00 · tablero principal</span></li>
      <li data-done><b>Instalación</b><span>1 Bichiot + 3 medidores, 2 h</span></li>
      <li data-now><b>App configurada</b><span>Usuarios y alarmas listos</span></li>
    </ol>
  ),
  pulse: () => (
    <div className="sc-stack">
      <div className="msg al"><b>Tensión baja en L2</b>Menos de 198 V durante 2 minutos. Avisamos a mantenimiento.</div>
      <div className="msg"><b>Pico del mes</b>482 kW el jueves a las 11:40. Todavía por debajo de lo contratado.</div>
    </div>
  ),
  switch: () => (
    <div className="sc-dev">
      <div className="sc-dev-top"><span><b>Reconectador LMT</b><small>Salida norte · 13,2 kV</small></span><span className="state on">Cerrado</span></div>
      <div className="sc-dev-btn">Abrir</div>
      <p className="sc-note">Pide confirmación · queda registrado quién y cuándo</p>
    </div>
  ),
  chat: () => (
    <div className="sc-chat">
      <p className="me">La bomba 2 no arranca desde la app.</p>
      <p className="them">Ya lo vemos. El equipo no recibe la orden desde las 9:12; te paso los pasos para revisar el contactor.</p>
      <p className="them small">Soporte · respondió en 4 min</p>
    </div>
  ),
  chart: () => (
    <div className="sc-bars" role="img" aria-label="Energía reactiva por mes, de ejemplo: baja de 31 a 9 por ciento después de la compensación.">
      {[31, 28, 26, 14, 10, 9].map((v, i) => <span key={i} style={{ '--h': `${v * 2.6}%` }} data-good={i > 2 || undefined}><i>{v}%</i></span>)}
      <small>Reactiva sobre activa · antes y después de compensar</small>
    </div>
  ),
  plug: () => (
    <pre className="sc-code"><code>{`GET /v1/sitios/planta-norte/medidas
{
  "kw": 412,
  "fp": 0.97,
  "alarmas": ["tension_baja_L2"]
}`}</code></pre>
  ),
}

// Detalle de un servicio (texto + escena de ejemplo). Lo usan el explorador y el dial.
export function ServiceDetail({ s }) {
  const Scene = SCENES[s.icon]
  return (
    <>
      <div className="svx-copy">
        <h2>{s.name}</h2>
        <span className="mode">{s.mode}</span>
        <p>{s.text}</p>
        <ul className="ticks">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className="svx-scene" aria-label="Ejemplo">{Scene && <Scene />}</div>
    </>
  )
}

// Servicios como explorador: arriba las pestañas grandes, abajo el detalle panorámico con su escena.
// En el celular la lista pasa a ser una tira de pestañas deslizables arriba del detalle.
export default function ServiceExplorer({ services }) {
  const [cur, setCur] = useState(0)
  const list = useRef(null)
  const touch = useRef(null)
  // En el celular la tira de pestañas se desliza sola para dejar la activa a la vista.
  useEffect(() => {
    const l = list.current, t = tabs.current[cur]
    if (!l || !t || l.scrollWidth <= l.clientWidth) return
    l.scrollTo({ left: t.offsetLeft - (l.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' })
  }, [cur])
  // Deslizar el detalle a los costados pasa al servicio anterior o siguiente.
  const onTouchStart = (e) => { const p = e.touches[0]; touch.current = { x: p.clientX, y: p.clientY } }
  const onTouchEnd = (e) => {
    const s0 = touch.current; touch.current = null
    if (!s0) return
    const p = e.changedTouches[0], dx = p.clientX - s0.x, dy = p.clientY - s0.y
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return
    setCur((c) => Math.min(services.length - 1, Math.max(0, c + (dx < 0 ? 1 : -1))))
  }
  const reduce = useReducedMotion()
  const tabs = useRef([])
  const s = services[cur]
  const onKey = (e) => {
    const n = services.length
    let k = null
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') k = (cur + 1) % n
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') k = (cur - 1 + n) % n
    if (e.key === 'Home') k = 0
    if (e.key === 'End') k = n - 1
    if (k === null) return
    e.preventDefault(); setCur(k); tabs.current[k]?.focus()
  }

  return (
    <div className="svx">
      <div className="svx-list" ref={list} role="tablist" aria-label="Servicios" aria-orientation="horizontal" onKeyDown={onKey}>
        {services.map((x, i) => (
          <button
            key={x.name}
            ref={(el) => { tabs.current[i] = el }}
            role="tab"
            id={`svx-t-${i}`}
            aria-selected={i === cur}
            aria-controls="svx-panel"
            tabIndex={i === cur ? 0 : -1}
            className="svx-tab"
            onClick={() => setCur(i)}
          >
            <span className="ic" dangerouslySetInnerHTML={{ __html: serviceIcons[x.icon] }} />
            <span className="svx-tt"><b>{x.name}</b><small>{x.mode}</small></span>
          </button>
        ))}
      </div>

      <div className="svx-panel" id="svx-panel" role="tabpanel" aria-labelledby={`svx-t-${cur}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={cur}
            className="svx-in"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <ServiceDetail s={s} />
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
