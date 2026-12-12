import { useRef, useState } from 'react'
import { AnimatePresence, m, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import { serviceIcons } from '../data/art.js'
import { ServiceDetail } from './ServiceExplorer.jsx'
import { jumpTo } from '../scrollTo.js'

const STEP = 30 // grados entre un servicio y el siguiente sobre el arco
const SEG = 100 // cuánto scroll (en svh) ocupa cada servicio
const RAD = Math.PI / 180
const pad = (n) => String(n).padStart(2, '0')

// Selector de media esfera: los servicios están sobre un arco de 180° que gira con el scroll.
// El que llega al frente (0°) se agranda y su detalle aparece a la derecha.
// La sección queda anclada (sticky) mientras se recorre; clic o flechas llevan el scroll a cada servicio.
// Con movimiento reducido o en el celular se usa ServiceExplorer (pestañas comunes).
export default function ServiceDial({ services }) {
  const ref = useRef(null)
  const tabs = useRef([])
  const n = services.length
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const raw = useTransform(scrollYProgress, [0, 1], [0, n - 1])
  const f = useSpring(raw, { stiffness: 170, damping: 30, mass: 0.4 })
  const [cur, setCur] = useState(0)
  useMotionValueEvent(raw, 'change', (v) => setCur(Math.min(n - 1, Math.max(0, Math.round(v)))))
  const ring = useTransform(f, (v) => `rotate(${-v * STEP}deg)`)
  const fill = useTransform(scrollYProgress, (v) => `${(v * 100).toFixed(2)}%`)

  const go = (i) => jumpTo(ref.current, i, (innerHeight * SEG) / 100)
  const onKey = (e) => {
    let k = null
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') k = Math.min(n - 1, cur + 1)
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') k = Math.max(0, cur - 1)
    if (e.key === 'Home') k = 0
    if (e.key === 'End') k = n - 1
    if (k === null) return
    e.preventDefault(); go(k); tabs.current[k]?.focus({ preventScroll: true })
  }
  const s = services[cur]

  // Arrastre con mouse o dedo: el ángulo del puntero alrededor del centro de la rueda se traduce en scroll,
  // así rueda, panel y barra lateral siguen sincronizados. Al soltar encaja en el servicio más cercano.
  const drag = useRef(null)
  const angleAt = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const R = parseFloat(getComputedStyle(e.currentTarget).getPropertyValue('--R')) || r.height / 3
    const cx = r.left - 0.3 * R, cy = r.top + r.height / 2
    return Math.atan2(e.clientY - cy, e.clientX - cx) / RAD
  }
  const onDown = (e) => {
    if (e.button !== 0) return
    drag.current = { a0: angleAt(e), y0: scrollY, moved: false, id: e.pointerId }
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const da = angleAt(e) - d.a0
    if (!d.moved && Math.abs(da) < 3) return
    if (!d.moved) { d.moved = true; e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.dataset.drag = '' }
    const per = (innerHeight * SEG) / 100
    const top = ref.current.getBoundingClientRect().top + scrollY
    const y = Math.min(top + (n - 1) * per, Math.max(top, d.y0 - (da / STEP) * per))
    scrollTo({ top: y, behavior: 'instant' })
  }
  const onUp = (e) => {
    const d = drag.current
    drag.current = null
    if (!d || !d.moved) return
    const el = e.currentTarget
    delete el.dataset.drag
    const k = Math.min(n - 1, Math.max(0, Math.round(raw.get())))
    go(k)
    // El clic que sigue al arrastre no debe seleccionar otro servicio.
    const stop = (ev) => { ev.stopPropagation(); ev.preventDefault() }
    el.addEventListener('click', stop, { capture: true, once: true })
    setTimeout(() => el.removeEventListener('click', stop, { capture: true }), 0)
  }

  return (
    <section ref={ref} className="dial split" aria-label="Servicios" style={{ height: `${(n - 1) * SEG + 100}svh` }}>
      {/* Marcas para la línea de progreso de la derecha: una por servicio. */}
      {services.map((x, i) => <i key={x.name} className="dial-mk" data-rail={x.name} style={{ top: `${Math.max(0, i * SEG - 10)}svh` }} />)}
      <div className="dial-stage">
        <div
          className="dial-arc"
          role="tablist"
          aria-label="Servicios (también se puede girar arrastrando)"
          aria-orientation="vertical"
          onKeyDown={onKey}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <m.svg className="dial-ring" viewBox="-100 -100 200 200" style={{ transform: ring }} aria-hidden="true">
            <circle r="99" className="r1" />
            <circle r="74" className="r2" />
            {Array.from({ length: 72 }, (_, k) => {
              const a = k * 5 * RAD, long = k % 6 === 0
              return <line key={k} x1={Math.cos(a) * (long ? 88 : 93)} y1={Math.sin(a) * (long ? 88 : 93)} x2={Math.cos(a) * 99} y2={Math.sin(a) * 99} />
            })}
          </m.svg>
          <span className="dial-lens" aria-hidden="true" />
          {services.map((x, i) => (
            <DialItem key={x.name} i={i} s={x} f={f} on={i === cur} refFn={(el) => { tabs.current[i] = el }} onClick={() => go(i)} />
          ))}
        </div>
        <div className="svx-panel dial-panel" id="svx-panel" role="tabpanel" aria-labelledby={`svx-t-${cur}`}>
          <div className="dial-count" aria-hidden="true"><b>{pad(cur + 1)}</b><span>/ {pad(n)}</span><i><m.span style={{ height: fill }} /></i></div>
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={cur}
              className="svx-in"
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            >
              <ServiceDetail s={s} />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function DialItem({ i, s, f, on, refFn, onClick }) {
  // a = ángulo sobre el arco (0° = al frente). Rotar, salir al borde y volver a rotar deja el texto derecho;
  // rotateX inclina los que se alejan, como si estuvieran sobre una esfera.
  const transform = useTransform(f, (v) => {
    const a = (i - v) * STEP
    const c = Math.max(0, Math.cos(Math.min(Math.abs(a), 90) * RAD))
    const sc = 0.66 + 0.64 * c * c
    return `rotate(${a}deg) translateX(var(--R)) rotate(${-a}deg) rotateX(${(-a * 0.5).toFixed(2)}deg) scale(${sc.toFixed(3)})`
  })
  const opacity = useTransform(f, (v) => {
    const a = Math.abs(i - v) * STEP
    return a > 75 ? 0 : 0.2 + 0.8 * Math.cos(a * RAD) ** 2
  })
  return (
    <m.button
      ref={refFn}
      type="button"
      role="tab"
      id={`svx-t-${i}`}
      aria-selected={on}
      aria-controls="svx-panel"
      tabIndex={on ? 0 : -1}
      className="dial-item"
      style={{ transform, opacity }}
      onClick={onClick}
    >
      <span className="ic" dangerouslySetInnerHTML={{ __html: serviceIcons[s.icon] }} />
      <span className="svx-tt"><b>{s.name}</b><small>{s.mode}</small></span>
    </m.button>
  )
}
