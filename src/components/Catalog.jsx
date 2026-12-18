import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import useEmblaCarousel from 'embla-carousel-react'
import Slot from './Slot.jsx'
import { art } from '../data/art.js'
import Name from './Name.jsx'

const pad = (n) => String(n).padStart(2, '0')
const TWEEN = 0.5
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Vitrina de modelos con Embla: el modelo del centro queda al frente, los vecinos se alejan
// (escala, giro y luz según qué tan lejos están del centro). Debajo, una tira de miniaturas
// sincronizada que funciona como índice. Táctil, trackpad, flechas, teclado y clic en miniatura.
export default function Catalog({ items }) {
  const [viewRef, api] = useEmblaCarousel({ align: 'center', containScroll: false, skipSnaps: false, duration: 28 })
  const [thumbRef, thumbs] = useEmblaCarousel({ dragFree: true, containScroll: 'keepSnaps' })
  const [cur, setCur] = useState(0)
  const tweenFactor = useRef(0)

  const tween = useCallback((emb) => {
    if (reduced()) return
    const progress = emb.scrollProgress()
    const slides = emb.slideNodes()
    emb.scrollSnapList().forEach((snap, i) => {
      const diff = snap - progress
      const t = Math.max(0, Math.min(1, 1 - Math.abs(diff * tweenFactor.current)))
      const side = Math.sign(diff)
      const card = slides[i]?.firstElementChild
      if (!card) return
      card.style.transform = `perspective(1400px) rotateY(${(-side * (1 - t) * 18).toFixed(2)}deg) scale(${(0.8 + 0.2 * t).toFixed(3)})`
      card.style.opacity = (0.35 + 0.65 * t).toFixed(3)
      card.style.setProperty('--lit', t.toFixed(3))
    })
  }, [])

  useEffect(() => {
    if (!api) return
    const setF = () => { tweenFactor.current = TWEEN * api.scrollSnapList().length }
    const onSelect = () => {
      const i = api.selectedScrollSnap()
      setCur(i)
      thumbs?.scrollTo(i)
    }
    setF(); tween(api); onSelect()
    api.on('reInit', setF).on('reInit', tween).on('scroll', tween).on('slideFocus', tween).on('select', onSelect)
    return () => { api.off('reInit', setF).off('reInit', tween).off('scroll', tween).off('slideFocus', tween).off('select', onSelect) }
  }, [api, thumbs, tween])

  const go = (i) => api?.scrollTo(i)
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); api?.scrollNext() }
    if (e.key === 'ArrowLeft') { e.preventDefault(); api?.scrollPrev() }
  }

  return (
    <div className="show">
      <div className="show-view" ref={viewRef} tabIndex={0} role="region" aria-roledescription="carrusel" aria-label="Modelos de equipos. Usá las flechas para recorrerlos." onKeyDown={onKey}>
        <div className="show-track">
          {items.map((m, i) => (
            <div className="show-slide" key={m.id} aria-roledescription="modelo" aria-label={`${i + 1} de ${items.length}: ${m.name}`}>
              <article className={`model${i === cur ? ' on' : ''}`} onClick={() => i !== cur && go(i)}>
                <div className="model-stage">
                  <span className="tag">{m.cat === 'gateway' ? 'Gateway' : 'Accesorio'}</span>
                  <Slot src={m.src} alt={m.name} label="Render del modelo" path={m.img} art={art[m.kind]} />
                </div>
                <div className="body">
                  <h3><Name>{m.name}</Name></h3>
                  <span className="for">Para {m.for.toLowerCase()}</span>
                  <p>{m.text}</p>
                  <ul className="chips">{m.specs.map((s) => <li key={s}>{s}</li>)}</ul>
                  <Link className="more" to={`/equipos/${m.id}`} tabIndex={i === cur ? 0 : -1}>Conocelo <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <div className="show-ui">
        <button className="car-btn" type="button" aria-label="Modelo anterior" disabled={cur === 0} onClick={() => api?.scrollPrev()}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div className="thumbs" ref={thumbRef}>
          <div className="thumbs-track">
            {items.map((m, i) => (
              <button key={m.id} type="button" className="thumb" aria-current={i === cur || undefined} aria-label={`Ver ${m.name}`} onClick={() => go(i)}>
                <span className="thumb-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art[m.kind] }} />
                <span className="thumb-t"><b><Name>{m.name}</Name></b><small>{m.for}</small></span>
              </button>
            ))}
          </div>
        </div>
        <span className="car-count" aria-live="polite">{pad(cur + 1)} / {pad(items.length)}</span>
        <button className="car-btn" type="button" aria-label="Modelo siguiente" disabled={cur === items.length - 1} onClick={() => api?.scrollNext()}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      </div>
    </div>
  )
}
