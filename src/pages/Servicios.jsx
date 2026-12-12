import Seo from '../components/Seo.jsx'
import PageHead from '../components/PageHead.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { services } from '../data/content.js'
import { useReducedMotion } from 'motion/react'
import ServiceExplorer from '../components/ServiceExplorer.jsx'
import ServiceDial from '../components/ServiceDial.jsx'
import { useMedia } from '../motion.js'

// El proceso sí es una secuencia: el orden le dice al cliente qué pasa primero.
const PASOS = [
  ['Relevamiento', 'Vemos tu tablero, tus medidores y la conexión disponible. Sin cargo.'],
  ['Propuesta', 'Te decimos qué equipos van, qué servicio conviene y cuánto cuesta.'],
  ['Instalación', 'Instalamos en una visita y te dejamos la app configurada.'],
  ['Acompañamiento', 'Te atendemos por chat y videollamada, y el equipo se actualiza solo.'],
]

export default function Servicios() {
  // En pantallas grandes, el dial anclado al scroll; en el celular o con movimiento reducido, pestañas.
  const wide = useMedia('(min-width: 761px)')
  const reduce = useReducedMotion()
  const rich = wide && !reduce
  return (
    <>
      <Seo title="Servicios" description="Instalación, monitoreo y alarmas, telecontrol, soporte, estudios de calidad de energía e integración a medida. Qué incluye cada servicio isOnDu y cómo se contrata." />
      <PageHead crumbs={[['/servicios', 'Servicios']]} title="El servicio que hace andar a los equipos" lead="El equipo es la mitad. La otra mitad es lo que hacemos nosotros: instalar, mirar tus datos con vos, responder y mejorar.">
        <span className="todo">Lista y modalidades de ejemplo</span>
      </PageHead>

      {rich ? <ServiceDial services={services} /> : (
        <section className="band" data-rail="Servicios">
          <div className="wrap">
            <ServiceExplorer services={services} />
          </div>
        </section>
      )}

      <section className="band paper" id="como-trabajamos">
        <div className="wrap">
          <div className="head"><h2>Cómo trabajamos</h2><p>De la primera charla a la app andando, en cuatro pasos.</p></div>
          {/* Paneles apilados: cada paso queda pegado arriba y el siguiente lo tapa al scrollear. */}
          <ol className="stack">
            {PASOS.map(([t, p], i) => (
              <li key={t} style={{ '--i': i }}>
                <span className="stack-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{t}</h3><p>{p}</p></div>
                <span className="stack-of" aria-hidden="true">{String(i + 1).padStart(2, '0')} / {String(PASOS.length).padStart(2, '0')}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Empecemos por el relevamiento" text="Contanos dónde está tu tablero y coordinamos una visita o una videollamada." label="Pedí el relevamiento" />
    </>
  )
}
