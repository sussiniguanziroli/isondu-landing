import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import Slot from './Slot.jsx'
import { art } from '../data/art.js'

const pad = (n) => String(n).padStart(2, '0')

// Recorrido de modelos: carrusel con scroll-snap nativo (táctil y trackpad) + flechas, puntos y teclado.
// El modelo del centro queda al frente; los de los costados se atenúan.
export default function Catalog({ items }) {
  const track = useRef(null)
  const [cur, setCur] = useState(0)

  const go = useCallback((i) => {
    const t = track.current
    const s = t?.children[Math.max(0, Math.min(items.length - 1, i))]
    if (s) t.scrollTo({ left: s.offsetLeft - (t.clientWidth - s.clientWidth) / 2 })
  }, [items.length])

  useEffect(() => {
    const t = track.current
    let raf = 0
    const mark = () => {
      const c = t.scrollLeft + t.clientWidth / 2
      let best = 0, bd = Infinity
      ;[...t.children].forEach((s, i) => {
        const d = Math.abs(s.offsetLeft + s.clientWidth / 2 - c)
        if (d < bd) { bd = d; best = i }
      })
      setCur(best)
    }
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(mark) }
    t.addEventListener('scroll', onScroll, { passive: true })
    mark()
    return () => { t.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  useEffect(() => {
    const onResize = () => go(cur)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [cur, go])

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1) }
  }

  return (
    <div className="car">
      <div className="car-track" ref={track} tabIndex={0} role="region" aria-roledescription="carrusel" aria-label="Modelos de equipos" onKeyDown={onKey}>
        {items.map((m, i) => (
          <article key={m.id} className={`model${i === cur ? ' on' : ''}`} aria-roledescription="modelo" aria-label={`${i + 1} de ${items.length}: ${m.name}`} onClick={() => i !== cur && go(i)}>
            <div style={{ position: 'relative' }}>
              <span className="tag">Modelo de ejemplo</span>
              <Slot src={m.src} alt={m.name} label="Render del modelo" path={m.img} art={art[m.kind]} />
            </div>
            <div className="body">
              <h3>{m.name}</h3>
              <span className="for">Para {m.for.toLowerCase()}</span>
              <p>{m.text}</p>
              <ul className="chips">{m.specs.map((s) => <li key={s}>{s}</li>)}</ul>
              <Link className="more" to={`/equipos/${m.id}`} tabIndex={i === cur ? 0 : -1}>Ver ficha técnica <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ))}
      </div>
      <div className="car-ui">
        <button className="car-btn" type="button" aria-label="Modelo anterior" disabled={cur === 0} onClick={() => go(cur - 1)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div className="car-dots">
          {items.map((m, i) => <button key={m.id} type="button" aria-label={`Ver ${m.name}`} aria-current={i === cur} onClick={() => go(i)} />)}
        </div>
        <span className="car-count" aria-live="polite">{pad(cur + 1)} / {pad(items.length)}</span>
        <button className="car-btn" type="button" aria-label="Modelo siguiente" disabled={cur === items.length - 1} onClick={() => go(cur + 1)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      </div>
    </div>
  )
}
