import { Children, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

// En escritorio es la misma grilla de siempre. En el celular (hasta 760 px) el CSS la convierte
// en un carrusel horizontal con scroll-snap nativo, y estos puntos muestran en cuál tarjeta estás.
export default function Rail({ className, label, children }) {
  const track = useRef(null)
  const [cur, setCur] = useState(0)
  const reduce = useReducedMotion()
  const n = Children.count(children)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setCur([...el.children].indexOf(e.target))
      }),
      { root: el, threshold: 0.6 }
    )
    ;[...el.children].forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [])

  const go = (k) => {
    const el = track.current
    const c = el?.children[k]
    if (!c) return
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0
    el.scrollTo({ left: c.offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div className={`${className} rail`} ref={track} role="group" aria-label={label}>
        {children}
      </div>
      <div className="rail-nav">
        <span className="rail-count" aria-live="polite">{cur + 1} de {n}</span>
        <span className="rail-dots">
          {Array.from({ length: n }, (_, k) => (
            <button key={k} type="button" aria-label={`Ver ${k + 1} de ${n}`} aria-current={k === cur || undefined} onClick={() => go(k)} />
          ))}
        </span>
      </div>
    </>
  )
}
