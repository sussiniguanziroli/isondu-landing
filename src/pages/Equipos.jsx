import { useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import Seo from '../components/Seo.jsx'
import PageHead from '../components/PageHead.jsx'
import Catalog from '../components/Catalog.jsx'
import Panorama from '../components/Panorama.jsx'
import { useMedia } from '../motion.js'
import CtaBand from '../components/CtaBand.jsx'
import { models, uses } from '../data/content.js'
import Name from '../components/Name.jsx'

// Filas de la tabla comparativa: se arman con las especificaciones de cada modelo.
// Filas de la tabla comparativa: salen del campo `compare` de cada modelo (en palabras simples, sin datos técnicos).
const ROWS = [
  ['Qué es', (m) => (m.cat === 'gateway' ? 'Gateway' : 'Accesorio')],
  ['Ideal para', (m) => m.for],
  ['Dónde va', (m) => m.compare?.donde],
  ['Se conecta a internet por', (m) => m.compare?.internet],
  ['Guarda datos sin internet', (m) => m.compare?.historial],
  ['Se conecta a equipos que ya tenés', (m) => m.compare?.existentes],
  ['Equipos que maneja', (m) => m.compare?.equipos],
  ['Pantalla', (m) => m.compare?.pantalla],
]

export default function Equipos() {
  const [use, setUse] = useState('todos')
  const items = use === 'todos' ? models : models.filter((m) => m.uses.includes(use))
  // En pantallas grandes, recorrido panorámico anclado al scroll; en el celular o con movimiento reducido, carrusel.
  const wide = useMedia('(min-width: 761px)')
  const reduce = useReducedMotion()
  const rich = wide && !reduce
  const pick = (id) => {
    setUse(id)
    // Al cambiar el filtro el recorrido cambia de largo: volvemos a su inicio para no quedar a mitad de camino.
    const el = document.querySelector('section.pan')
    if (rich && el && el.getBoundingClientRect().top < 0) scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: 'instant' })
  }
  const filter = (
    <div className="seg" role="group" aria-label="Filtrar por uso">
      {[{ id: 'todos', label: 'Todos' }, ...uses].map((u) => (
        <button key={u.id} type="button" aria-pressed={use === u.id} onClick={() => pick(u.id)}>
          {u.label}<span className="n">{u.id === 'todos' ? models.length : models.filter((m) => m.uses.includes(u.id)).length}</span>
        </button>
      ))}
    </div>
  )

  return (
    <>
      <Seo title="Equipos" description="Equipos isOnDu para ver tu consumo y manejar tu tablero desde el celular: gateways Bichiot, la Llave Tendy para cortar la luz a distancia y el Multimedidor Yvy. Para casas, comercios, empresas y cooperativas." />
      <PageHead crumbs={[['/equipos', 'Equipos']]} title="Un equipo para cada tablero" lead="El Bichiot es el gateway: se conecta a tus medidores, motores y reconectadores, incluso a los que ya tenés, y te manda todo a la app. La llave y el multimedidor se suman para cortar la luz a distancia y medir más." />

      {rich ? <Panorama key={use} items={items} filter={filter} /> : (
        <section className="band deep cat" aria-label="Recorrido de modelos">
          <div className="wrap">
            {filter}
            <Catalog key={use} items={items} />
          </div>
        </section>
      )}

      <section className="band" id="comparar">
        <div className="wrap">
          <div className="head">
            <h2>Compará los modelos</h2>
            <p>Lo que hace cada uno, en una tabla. Entrá a cada equipo para ver fotos y más detalle.</p>
          </div>
          <div className="cmp-scroll" tabIndex={0} role="region" aria-label="Tabla comparativa de modelos">
            <table className="cmp">
              <thead>
                <tr><th scope="col"><span className="sr">Característica</span></th>{models.map((m) => <th key={m.id} scope="col"><Link to={`/equipos/${m.id}`}><Name>{m.name}</Name></Link></th>)}</tr>
              </thead>
              <tbody>
                {ROWS.map(([label, get]) => (
                  <tr key={label}><th scope="row">{label}</th>{models.map((m) => <td key={m.id}>{get(m) || '—'}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand title="¿No sabés cuál te conviene?" text="Contanos qué tenés en el tablero y te decimos qué equipo va. Revisamos tus medidores antes de instalar." label="Consultá por tu instalación" />
    </>
  )
}
