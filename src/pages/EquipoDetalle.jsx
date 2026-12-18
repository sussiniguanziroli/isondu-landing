import { Link, useParams } from 'react-router'
import Seo from '../components/Seo.jsx'
import PageHead from '../components/PageHead.jsx'
import Slot from '../components/Slot.jsx'
import ProductMedia from '../components/ProductMedia.jsx'
import CtaBand from '../components/CtaBand.jsx'
import NotFound from './NotFound.jsx'
import { models, uses } from '../data/content.js'
import { art } from '../data/art.js'
import Name from '../components/Name.jsx'

export default function EquipoDetalle() {
  const { slug } = useParams()
  const i = models.findIndex((m) => m.id === slug)
  if (i < 0) return <NotFound />
  const m = models[i]
  const prev = models[(i - 1 + models.length) % models.length]
  const next = models[(i + 1) % models.length]
  const works = m.works.map((id) => models.find((x) => x.id === id)).filter(Boolean)

  return (
    <>
      <Seo title={m.name} description={`${m.name}: ${m.text}`} />
      <PageHead crumbs={[['/equipos', 'Equipos'], [`/equipos/${m.id}`, m.name]]} title={<Name>{m.name}</Name>} lead={m.text} />

      {m.src && (
        <section className="band pdp-gal" data-rail="Galería" aria-label={`Fotos y modelo 3D del ${m.name}`}>
          <div className="wrap"><ProductMedia key={m.id} m={m} /></div>
        </section>
      )}

      <section className="band">
        <div className={`wrap pdp${m.src ? ' pdp-text' : ''}`}>
          {!m.src && <Slot className="pdp-img" src={m.src} alt={m.name} label="Render del modelo" path={m.img} art={art[m.kind]} />}
          <div className="pdp-info">
            <h2>Para qué sirve</h2>
            <ul className="ticks">{m.purpose.map((p) => <li key={p}>{p}</li>)}</ul>
            {m.note && <p className="note">{m.note}</p>}
            <p className="uses">Se usa en {m.uses.map((u, k) => <span key={u}>{k ? ', ' : ''}<Link to={`/soluciones#${u}`}>{uses.find((x) => x.id === u).label.toLowerCase()}</Link></span>)}.</p>
          </div>
          {m.src && (
            <aside className="pdp-card">
              <p className="pdp-for">{m.for}</p>
              <ul className="pdp-keys">{m.specs.map((s) => <li key={s}>{s}</li>)}</ul>
              <div className="ctas">
                <Link className="btn pri" to="/contacto">Pedí una cotización</Link>
                {m.datasheet && <a className="btn ghost" href={`/${m.datasheet}`} download>Descargar hoja de datos (PDF)</a>}
                <a className="btn ghost" href="#especificaciones">Ver en detalle</a>
              </div>
            </aside>
          )}
          {!m.src && (
            <div className="ctas">
              <Link className="btn pri" to="/contacto">Pedí una cotización</Link>
              <button className="btn ghost" type="button" disabled title="La hoja de datos todavía no está disponible">Hoja de datos (PDF) · pronto</button>
            </div>
          )}
        </div>
      </section>

      <section className="band paper" id="especificaciones">
        <div className="wrap">
          <div className="head"><h2>En detalle</h2><p>Lo que hace, cómo se conecta y dónde va. La hoja de datos en PDF tiene todo junto para imprimir o compartir.</p></div>
          <div className="specgrid">
            {m.groups.map(([g, rows]) => (
              <table className="spec" key={g}>
                <caption>{g}</caption>
                <tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
              </table>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap pdp-rel">
          <div>
            <h2>Funciona con</h2>
            <ul className="rel">
              {works.map((w) => <li key={w.id}><Link to={`/equipos/${w.id}`}><b><Name>{w.name}</Name></b><span>{w.for}</span></Link></li>)}
              {m.existing && <li className="rel-ext"><div><b>Y con lo que ya tenés</b><span>{m.existing}</span></div></li>}
            </ul>
          </div>
          <div>
            <h2>Servicios que lo acompañan</h2>
            <ul className="rel">
              {m.services.map((s) => <li key={s}><Link to="/servicios"><b>{s}</b><span>Ver el servicio</span></Link></li>)}
            </ul>
          </div>
        </div>
        <nav className="wrap pager" aria-label="Otros modelos">
          <Link to={`/equipos/${prev.id}`} rel="prev"><span aria-hidden="true">←</span> <Name>{prev.name}</Name></Link>
          <Link to="/equipos">Todos los equipos</Link>
          <Link to={`/equipos/${next.id}`} rel="next"><Name>{next.name}</Name> <span aria-hidden="true">→</span></Link>
        </nav>
      </section>

      <CtaBand title={<>¿El <Name>{m.name}</Name> va en tu tablero?</>} text="Te lo confirmamos antes de instalar: revisamos tu tablero y cómo llega internet al lugar." label="Consultá por tu instalación" />
    </>
  )
}
