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

// Filas de la tabla comparativa: se arman con las especificaciones de cada modelo.
const ROWS = [
  ['Tipo', (m) => (m.cat === 'gateway' ? 'Gateway' : 'Accesorio')],
  ['Para', (m) => m.for],
  ['Formato', (m) => find(m, 'Formato')],
  ['Se comunica por', (m) => find(m, 'Bus de campo') || find(m, 'Bus') || find(m, 'Salida')],
  ['Sube los datos por', (m) => [find(m, 'Red cableada') && 'Ethernet', find(m, 'Inalámbrica') && find(m, 'Inalámbrica').split(' y ')[0]].filter(Boolean).join(' o ') || 'A través de un gateway'],
  ['Guarda historial', (m) => find(m, 'Registro de datos') || (m.cat === 'gateway' ? '' : '—')],
  ['Alimentación', (m) => find(m, 'Entrada') || find(m, 'Tensión')],
]
function find(m, label) {
  for (const [, rows] of m.groups) for (const [k, v] of rows) if (k === label) return v
  return ''
}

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
      <Seo title="Equipos" description="Gateways Bichiot y accesorios isOnDu (llave con corte remoto y multimedidor trifásico) para casas, plantas y cooperativas eléctricas. Compará modelos y descargá la ficha técnica." />
      <PageHead crumbs={[['/equipos', 'Equipos']]} title="Un equipo para cada tablero" lead="Un gateway Bichiot lee tus equipos y sube los datos a la app. La llave y el multimedidor se suman para cortar y medir. Elegí dónde lo vas a usar." />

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
            <p>Lo básico de cada uno en una tabla. El detalle completo está en su ficha técnica.</p>
          </div>
          <div className="cmp-scroll" tabIndex={0} role="region" aria-label="Tabla comparativa de modelos">
            <table className="cmp">
              <thead>
                <tr><th scope="col"><span className="sr">Característica</span></th>{models.map((m) => <th key={m.id} scope="col"><Link to={`/equipos/${m.id}`}>{m.name}</Link></th>)}</tr>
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
