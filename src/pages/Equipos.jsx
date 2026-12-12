import { useState } from 'react'
import { Link } from 'react-router'
import Seo from '../components/Seo.jsx'
import PageHead from '../components/PageHead.jsx'
import Catalog from '../components/Catalog.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { models, uses } from '../data/content.js'

// Filas de la tabla comparativa: se arman con las especificaciones de cada modelo.
const ROWS = [
  ['Para', (m) => m.for],
  ['Formato', (m) => find(m, 'Formato')],
  ['Conexión', (m) => find(m, 'Conexión a internet') || find(m, 'Conexión') || find(m, 'Salida')],
  ['Alimentación', (m) => find(m, 'Alimentación') || 'Desde el tablero'],
  ['Temperatura de uso', (m) => find(m, 'Temperatura de uso')],
]
function find(m, label) {
  for (const [, rows] of m.groups) for (const [k, v] of rows) if (k === label) return v
  return ''
}

export default function Equipos() {
  const [use, setUse] = useState('todos')
  const items = use === 'todos' ? models : models.filter((m) => m.uses.includes(use))

  return (
    <>
      <Seo title="Equipos" description="Gateways, módulos de maniobra y medidores isOnDu para casas, plantas y cooperativas eléctricas. Compará modelos y mirá la ficha técnica de cada uno." />
      <PageHead crumbs={[['/equipos', 'Equipos']]} title="Un equipo para cada tablero" lead="Todos usan la misma app. Elegí dónde lo vas a usar y recorré los modelos que sirven para eso.">
        <span className="todo">Modelos, datos y renders de ejemplo</span>
      </PageHead>

      <section className="band deep cat" aria-label="Recorrido de modelos">
        <div className="wrap">
          <div className="seg" role="group" aria-label="Filtrar por uso">
            {[{ id: 'todos', label: 'Todos' }, ...uses].map((u) => (
              <button key={u.id} type="button" aria-pressed={use === u.id} onClick={() => setUse(u.id)}>
                {u.label}<span className="n">{u.id === 'todos' ? models.length : models.filter((m) => m.uses.includes(u.id)).length}</span>
              </button>
            ))}
          </div>
          <Catalog key={use} items={items} />
        </div>
      </section>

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
