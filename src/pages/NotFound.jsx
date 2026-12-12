import { Link } from 'react-router'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <>
      <Seo title="Página no encontrada" />
      <meta name="robots" content="noindex" />
      <section className="band pagehead nf">
        <div className="wrap">
          <h1>Esta página no existe</h1>
          <p className="lead">Puede que el link esté mal escrito o que la hayamos movido.</p>
          <div className="ctas"><Link className="btn pri" to="/">Ir al inicio</Link><Link className="btn ghost" to="/equipos">Ver equipos</Link></div>
        </div>
      </section>
    </>
  )
}
