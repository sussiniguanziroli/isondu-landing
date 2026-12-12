import { services } from '../data/content.js'
import { serviceIcons } from '../data/art.js'

export default function Services() {
  return (
<section className="band" id="servicios">
  <div className="wrap">
    <div className="head">
      <div><span className="kind sv"><i><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8c93a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg></i> Servicios</span><h2>Y el servicio que los hace andar</h2></div>
      <div><p>El equipo es la mitad. La otra mitad es lo que hacemos nosotros: instalar, mirar, responder y mejorar.</p><span className="todo">Lista de ejemplo</span></div>
    </div>
    <div className="svc">
      {services.map((s) => (
        <article className="service" key={s.name}>
          <span className="ic" dangerouslySetInnerHTML={{ __html: serviceIcons[s.icon] }} />
          <h3>{s.name}</h3>
          <p>{s.text}</p>
          <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
          <span className="mode">{s.mode}</span>
        </article>
      ))}
    </div>
  </div>
</section>
  )
}
