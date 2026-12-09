import { useEffect, useRef, useState } from 'react'
import { m, useScroll } from 'motion/react'
import Logo from './Logo.jsx'

// Secciones de la página, en orden. En el celular, la barra muestra en cuál estás y abre este índice.
const SECCIONES = [
  ['inicio', 'Inicio'],
  ['como', 'Cómo funciona'],
  ['ves', 'Qué ves'],
  ['control', 'Control'],
  ['soporte', 'Soporte'],
  ['para', 'Para quién es'],
  ['equipo', 'El equipo'],
  ['preguntas', 'Preguntas'],
  ['contacto', 'Pedí una demo'],
]

// Sección activa: la que cruza una franja angosta cerca del tercio superior de la pantalla.
function useActiveSection() {
  const [id, setId] = useState('inicio')
  useEffect(() => {
    const els = SECCIONES.map(([s]) => document.getElementById(s)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setId(e.target.id) }),
      { rootMargin: '-30% 0px -65% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return id
}

export default function Header() {
  // Al bajar, la barra pasa a ser una capa translúcida separada del contenido.
  const [up, setUp] = useState(false)
  const [deep, setDeep] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const { scrollYProgress } = useScroll()
  const btn = useRef(null)
  const menu = useRef(null)

  useEffect(() => {
    const on = () => { setUp(window.scrollY > 8); setDeep(window.scrollY > 320) }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus() } }
    const out = (e) => { if (!menu.current?.contains(e.target) && !btn.current?.contains(e.target)) setOpen(false) }
    window.addEventListener('keydown', key)
    window.addEventListener('pointerdown', out)
    menu.current?.querySelector('[aria-current]')?.focus({ preventScroll: true })
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('pointerdown', out) }
  }, [open])

  const idx = Math.max(0, SECCIONES.findIndex(([s]) => s === active))
  const label = SECCIONES[idx][1]

  return (
<header className="band" data-scrolled={up || undefined} data-deep={deep || open || undefined} style={{paddingBlock:"0"}}>
  <div className="wrap bar">
    <a className="logo" href="#inicio" aria-label="isOnDu, inicio"><Logo size={32} /></a>
    <div className="where">
      <button
        ref={btn}
        type="button"
        className="where-btn"
        aria-expanded={open}
        aria-controls="indice"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="where-n" aria-hidden="true">{idx + 1}/{SECCIONES.length}</span>
        <span className="where-l" key={label}><span className="sr">Estás en: </span>{label}</span>
        <svg className="where-c" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
    <nav aria-label="Secciones">
      <a href="#como">Cómo funciona</a>
      <a href="#ves">Qué ves</a>
      <a href="#control">Control</a>
      <a href="#soporte">Soporte</a>
      <a href="#preguntas">Preguntas</a>
      <a className="btn pri" href="#contacto">Pedí una demo</a>
    </nav>
  </div>
  <m.span className="prog" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
  <nav id="indice" ref={menu} className="index" data-open={open || undefined} aria-label="Índice de la página" inert={!open}>
    <ol>
      {SECCIONES.map(([s, t], i) => (
        <li key={s}>
          <a href={`#${s}`} aria-current={s === active ? 'location' : undefined} onClick={() => setOpen(false)}>
            <span className="n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{t}
          </a>
        </li>
      ))}
    </ol>
  </nav>
</header>
  )
}
