import Roll from './Roll.jsx'
import { Link } from 'react-router'

// Cierre de cada página interna: una sola acción clara.
export default function CtaBand({ title = '¿Querés verlo funcionando?', text = 'Te mostramos la app con equipos reales y vemos juntos qué necesita tu instalación.', to = '/contacto', label = 'Pedí una demo' }) {
  return (
    <section className="band deep ctaband">
      <div className="wrap">
        <div><h2>{title}</h2><p>{text}</p></div>
        <Link className="btn pri" to={to}><Roll>{label}</Roll></Link>
      </div>
    </section>
  )
}
