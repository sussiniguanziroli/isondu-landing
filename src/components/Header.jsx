import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { m, useScroll } from 'motion/react'
import Logo from './Logo.jsx'

// Páginas del sitio, en el orden del menú. En el celular, la barra muestra en cuál estás y abre este índice.
const PAGINAS = [
  ['/', 'Inicio'],
  ['/equipos', 'Equipos'],
  ['/servicios', 'Servicios'],
  ['/soluciones', 'Soluciones'],
  ['/nosotros', 'Nosotros'],
  ['/soporte', 'Soporte'],
  ['/contacto', 'Contacto'],
]

const activa = (pathname) => {
  const i = PAGINAS.findIndex(([to]) => to !== '/' && (pathname === to || pathname.startsWith(to + '/')))
  return i < 0 ? 0 : i
}

export default function Header() {
  // Al bajar, la barra pasa a ser una capa translúcida separada del contenido.
  const [up, setUp] = useState(false)
  const [deep, setDeep] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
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

  const idx = activa(pathname)
  const label = PAGINAS[idx][1]

  // Al navegar se cierra el índice.
  useEffect(() => { setOpen(false) }, [pathname])

  return (
<header className="band" data-scrolled={up || undefined} data-deep={deep || open || undefined} style={{paddingBlock:"0"}}>
  <div className="wrap bar">
    <Link className="logo" to="/" aria-label="isOnDu, inicio"><Logo size={32} /></Link>
    <div className="where">
      <button
        ref={btn}
        type="button"
        className="where-btn"
        aria-expanded={open}
        aria-controls="indice"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="where-n" aria-hidden="true">{idx + 1}/{PAGINAS.length}</span>
        <span className="where-l" key={label}><span className="sr">Estás en: </span>{label}</span>
        <svg className="where-c" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
    <nav aria-label="Principal">
      {PAGINAS.slice(1, -1).map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}
      <Link className="btn pri" to="/contacto">Pedí una demo</Link>
    </nav>
  </div>
  <m.span className="prog" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
  <nav id="indice" ref={menu} className="index" data-open={open || undefined} aria-label="Páginas del sitio" inert={!open}>
    <ol>
      {PAGINAS.map(([to, t], i) => (
        <li key={to}>
          <Link to={to} aria-current={i === idx ? 'page' : undefined} onClick={() => setOpen(false)}>
            <span className="n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{t}
          </Link>
        </li>
      ))}
    </ol>
  </nav>
</header>
  )
}
