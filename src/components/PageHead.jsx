import { Link } from 'react-router'

// Encabezado de las páginas internas: miga de pan, título y bajada sobre el verde profundo del sitio.
export default function PageHead({ crumbs = [], title, lead, children }) {
  return (
    <section className="band pagehead">
      <div className="wrap">
        <nav className="crumbs" aria-label="Estás en">
          <ol>
            <li><Link to="/">Inicio</Link></li>
            {crumbs.map(([to, label], i) => (
              <li key={label}>{i === crumbs.length - 1 ? <span aria-current="page">{label}</span> : <Link to={to}>{label}</Link>}</li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
