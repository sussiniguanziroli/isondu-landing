import Seo from '../components/Seo.jsx'
import PageHead from '../components/PageHead.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { services } from '../data/content.js'
import { serviceIcons } from '../data/art.js'

// El proceso sí es una secuencia: el orden le dice al cliente qué pasa primero.
const PASOS = [
  ['Relevamiento', 'Vemos tu tablero, tus medidores y la conexión disponible. Sin cargo.'],
  ['Propuesta', 'Te decimos qué equipos van, qué servicio conviene y cuánto cuesta.'],
  ['Instalación', 'Instalamos en una visita y te dejamos la app configurada.'],
  ['Acompañamiento', 'Te atendemos por chat y videollamada, y el equipo se actualiza solo.'],
]

export default function Servicios() {
  return (
    <>
      <Seo title="Servicios" description="Instalación, monitoreo y alarmas, telecontrol, soporte, estudios de calidad de energía e integración a medida. Qué incluye cada servicio isOnDu y cómo se contrata." />
      <PageHead crumbs={[['/servicios', 'Servicios']]} title="El servicio que hace andar a los equipos" lead="El equipo es la mitad. La otra mitad es lo que hacemos nosotros: instalar, mirar tus datos con vos, responder y mejorar.">
        <span className="todo">Lista y modalidades de ejemplo</span>
      </PageHead>

      <section className="band">
        <div className="wrap">
          <ul className="svc-list">
            {services.map((s) => (
              <li key={s.name} className="service">
                <div className="svc-name">
                  <span className="ic" dangerouslySetInnerHTML={{ __html: serviceIcons[s.icon] }} />
                  <div><h2>{s.name}</h2><span className="mode">{s.mode}</span></div>
                </div>
                <p>{s.text}</p>
                <ul className="ticks">{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band paper" id="como-trabajamos">
        <div className="wrap">
          <div className="head"><h2>Cómo trabajamos</h2><p>De la primera charla a la app andando, en cuatro pasos.</p></div>
          <ol className="process">
            {PASOS.map(([t, p], i) => <li key={t}><span className="pn" aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{p}</p></li>)}
          </ol>
        </div>
      </section>

      <CtaBand title="Empecemos por el relevamiento" text="Contanos dónde está tu tablero y coordinamos una visita o una videollamada." label="Pedí el relevamiento" />
    </>
  )
}
