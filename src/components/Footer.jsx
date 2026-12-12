import { Link } from 'react-router'
import Logo from './Logo.jsx'

const COLS = [
  ['Producto', [['/equipos', 'Equipos'], ['/servicios', 'Servicios'], ['/soluciones', 'Soluciones']]],
  ['Empresa', [['/nosotros', 'Quiénes somos'], ['/contacto', 'Contacto']]],
  ['Ayuda', [['/soporte', 'Soporte'], ['/soporte#preguntas', 'Preguntas frecuentes']]],
]

export default function Footer() {
  return (
    <footer className="band">
      <div className="wrap foot">
        <div className="foot-brand">
          <Link className="logo" to="/" aria-label="isOnDu, inicio"><Logo size={26} /></Link>
          <p>isOnDu, antes SF LightBug. Tu energía, en el celular.</p>
        </div>
        {COLS.map(([t, links]) => (
          <nav key={t} aria-label={t}>
            <h2>{t}</h2>
            <ul>{links.map(([to, l]) => <li key={to}><Link to={to}>{l}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className="wrap foot-legal"><span>© {new Date().getFullYear()} isOnDu</span></div>
    </footer>
  )
}
