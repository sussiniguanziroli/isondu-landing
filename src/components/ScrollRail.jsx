import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

// Nombres cortos para las secciones del inicio. En el resto se usa data-rail o el título de la sección.
const LABELS = { inicio: 'Inicio', como: 'Cómo funciona', ves: 'La app', control: 'Control remoto', equipo: 'El equipo', para: 'Para quién', soporte: 'Soporte', contacto: 'Pedí una demo', preguntas: 'Preguntas' }

const labelFor = (el) => {
  const raw = el.dataset.rail || LABELS[el.id] || el.querySelector('h1,h2')?.textContent || el.getAttribute('aria-label') || ''
  const t = raw.replace(/[.:]$/, '').trim()
  return t.length > 26 ? t.slice(0, 25).trimEnd() + '…' : t
}

// Línea de lectura: un poco por encima del medio de la pantalla. Al llegar al final de la página
// baja hasta el borde inferior, así la última sección también se enciende.
const READ = 0.38

// La línea del costado: el mismo cable que une el tablero con el celular, ahora recorriendo la página.
// Cada sección es un borne ubicado donde empieza esa sección en la página; la corriente (lima) llega
// hasta la línea de lectura, así el borne encendido es siempre la sección que estás viendo.
// Arriba, un display marca el porcentaje leído.
export default function ScrollRail() {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const [marks, setMarks] = useState([])
  const [active, setActive] = useState(0)
  const [pct, setPct] = useState(0)
  const [moving, setMoving] = useState(false)
  const idle = useRef(0)
  const marksRef = useRef([])
  const reading = useMotionValue(0)
  const smooth = useSpring(reading, { stiffness: 420, damping: 44, mass: 0.35 })
  const pos = reduce ? reading : smooth
  const fill = useTransform(pos, (v) => `scaleY(${v})`)
  const top = useTransform(pos, (v) => `${v * 100}%`)

  useEffect(() => {
    let raf = 0, first = true

    const update = () => {
      const H = document.documentElement.scrollHeight
      const vh = innerHeight
      const max = Math.max(1, H - vh)
      const prog = Math.min(1, Math.max(0, scrollY / max))
      const readY = scrollY + vh * (READ + (1 - READ) * prog)
      const r = Math.min(1, Math.max(0, readY / H))
      reading.set(r)
      if (first) { smooth.jump(r); first = false }
      let a = 0
      marksRef.current.forEach((mk, i) => { if (readY >= mk.y) a = i })
      setActive(a)
      setPct(Math.round(prog * 100))
    }

    const measure = () => {
      const H = document.documentElement.scrollHeight
      const els = [...document.querySelectorAll('main > section:not(.split), main .split [data-rail]')]
      const list = els
        .map((el) => {
          const y = el.getBoundingClientRect().top + scrollY
          return { el, label: labelFor(el), y, at: Math.min(1, Math.max(0, y / H)) }
        })
        .filter((x) => x.label)
      marksRef.current = list
      setMarks(list)
      update()
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; update() })
      setMoving(true)
      clearTimeout(idle.current)
      idle.current = setTimeout(() => setMoving(false), 900)
    }

    let mraf = 0
    const remeasure = () => { cancelAnimationFrame(mraf); mraf = requestAnimationFrame(measure) }
    remeasure()
    // Re-medir cuando algo cambia de alto: imágenes que cargan, páginas a demanda, cambio de tamaño.
    const ro = new ResizeObserver(remeasure)
    ro.observe(document.body)
    const main = document.querySelector('main')
    if (main) { ro.observe(main); [...main.children].forEach((c) => ro.observe(c)) }
    const mo = new MutationObserver(() => { if (main) [...main.children].forEach((c) => ro.observe(c)); remeasure() })
    if (main) mo.observe(main, { childList: true })
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', remeasure)
    addEventListener('load', remeasure)
    document.fonts?.ready.then(remeasure)
    return () => {
      ro.disconnect(); mo.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(mraf); clearTimeout(idle.current)
      removeEventListener('scroll', onScroll); removeEventListener('resize', remeasure); removeEventListener('load', remeasure)
    }
  }, [pathname, reading, smooth])

  if (marks.length < 2) return null
  const go = (el) => el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })

  return (
    <nav className="srail" aria-label="Recorrido de esta página" data-moving={moving || undefined}>
      <span className="srail-pct" aria-hidden="true"><b>{pct}</b>%</span>
      <div className="srail-line">
        <m.span className="srail-fill" style={{ transform: fill }} />
        <m.span className="srail-pkt" style={{ top }} aria-hidden="true" />
        <ol>
          {marks.map((mk, i) => (
            <li key={i} style={{ top: `${mk.at * 100}%` }} data-on={i <= active || undefined} data-active={i === active || undefined}>
              <button type="button" onClick={() => go(mk.el)} aria-current={i === active ? 'step' : undefined}>
                <span className="srail-l">{mk.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <span className="sr">{pct}% leído</span>
    </nav>
  )
}
