import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { m, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import { art } from '../data/art.js'
import { jumpTo } from '../scrollTo.js'
import Name from './Name.jsx'

const pad = (n) => String(n).padStart(2, '0')
const short = (name) => name

// Recorrido panorámico de equipos: la sección queda anclada y el scroll vertical mueve una pista
// horizontal de diapositivas a pantalla completa. Cada equipo tiene su nombre gigante de fondo
// (capa lenta), el render grande con parallax propio y el texto que entra cuando llega al centro.
// Con movimiento reducido o en el celular se usa el carrusel Embla (Catalog).
export default function Panorama({ items, filter }) {
  const ref = useRef(null)
  const n = items.length
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const ps = useSpring(p, { stiffness: 160, damping: 32, mass: 0.4 })
  const x = useTransform(ps, [0, 1], ['0vw', `${-(n - 1) * 100}vw`])
  const bar = useTransform(ps, (v) => `scaleX(${v})`)
  const [cur, setCur] = useState(0)
  useMotionValueEvent(p, 'change', (v) => setCur(Math.min(n - 1, Math.max(0, Math.round(v * (n - 1))))))
  const go = (i) => jumpTo(ref.current, i, innerHeight)

  return (
    <section ref={ref} className="pan split" aria-label="Recorrido de modelos" style={{ height: `${n * 100}svh` }}>
      {items.map((it, i) => <i key={it.id} className="dial-mk" data-rail={short(it.name)} style={{ top: `${Math.max(0, i * 100 - 10)}svh` }} />)}
      <div className="pan-stage">
        <m.ol className="pan-track" style={{ x, width: `${n * 100}vw` }}>
          {items.map((it, i) => <PanSlide key={it.id} it={it} i={i} n={n} p={ps} on={i === cur} onFocus={() => i !== cur && go(i)} />)}
        </m.ol>
        <div className="pan-top">{filter}</div>
        <div className="pan-ui">
          <span className="pan-count" aria-live="polite"><b>{pad(cur + 1)}</b> / {pad(n)}</span>
          <span className="pan-bar" aria-hidden="true"><m.i style={{ transform: bar }} /></span>
          <nav aria-label="Modelos">
            {items.map((it, i) => <button key={it.id} type="button" aria-current={i === cur || undefined} onClick={() => go(i)}><Name>{it.name}</Name></button>)}
          </nav>
        </div>
      </div>
    </section>
  )
}

function PanSlide({ it, i, n, p, on, onFocus }) {
  const d = useTransform(p, (v) => v * (n - 1) - i) // 0 = al centro, negativo = viene, positivo = se fue
  const artX = useTransform(d, (v) => `${(v * 24).toFixed(2)}vw`)
  const word = useTransform(d, (v) => `${(v * 48).toFixed(2)}vw`)
  const sc = useTransform(d, (v) => 1.08 - 0.3 * Math.min(1, Math.abs(v)))
  const rot = useTransform(d, (v) => `${(v * -14).toFixed(2)}deg`)
  const tO = useTransform(d, (v) => Math.max(0, 1 - Math.abs(v) * 1.8))
  const tY = useTransform(d, (v) => Math.abs(v) * 70)
  return (
    <li className="pan-slide" data-on={on || undefined} onFocus={onFocus} aria-roledescription="modelo" aria-label={`${i + 1} de ${n}: ${it.name}`}>
      <m.span className="pan-word" style={{ x: word }} aria-hidden="true"><Name>{it.name}</Name></m.span>
      <m.div className="pan-art" style={{ x: artX, scale: sc, rotateY: rot }}>
        {it.src ? <img src={it.src} alt={it.name} /> : <span className="pan-svg" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art[it.kind] }} />}
        <span className="pan-floor" aria-hidden="true" />
      </m.div>
      <m.div className="pan-copy" style={{ opacity: tO, y: tY }}>
        <span className="pan-n" aria-hidden="true">{pad(i + 1)}</span>
        <span className="for">Para {it.for.toLowerCase()}</span>
        <h2><Name>{it.name}</Name></h2>
        <p>{it.text}</p>
        <ul className="chips">{it.specs.map((s) => <li key={s}>{s}</li>)}</ul>
        <Link className="btn pri" to={`/equipos/${it.id}`} tabIndex={on ? 0 : -1}>Conocelo <span aria-hidden="true">→</span></Link>
      </m.div>
    </li>
  )
}
