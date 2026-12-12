import { Link } from 'react-router'
import Seo from '../components/Seo.jsx'
import PageHead from '../components/PageHead.jsx'
import Illustration from '../components/Illustration.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { models } from '../data/content.js'

const CASOS = [
  {
    id: 'planta', ill: 'planta', title: 'Plantas e industrias',
    pain: 'Recargos por energía reactiva, picos de demanda que nadie ve venir y motores que se paran sin aviso.',
    gets: ['Demanda y factor de potencia en vivo', 'Alarma antes de pasarte de la potencia contratada', 'Marcha y parada de motores desde la app'],
    serv: ['Monitoreo y alarmas', 'Telecontrol', 'Estudios de calidad de energía'],
  },
  {
    id: 'coop', ill: 'cooperativa', title: 'Cooperativas eléctricas',
    pain: 'Reconectadores y bancos de capacitores repartidos en kilómetros de línea, y cada falla obliga a salir a recorrer.',
    gets: ['Estado de toda la red en una lista', 'Abrir y cerrar reconectadores a distancia', 'Funciona con 4G donde no llega internet'],
    serv: ['Telecontrol', 'Integración a medida', 'Soporte y mantenimiento'],
  },
  {
    id: 'casa', ill: 'hogar', title: 'Casas y comercios',
    pain: 'La factura llega y no sabés en qué se fue, o se corta la luz y te enterás cuando volvés.',
    gets: ['Cuánto consumís ahora y en el mes', 'Aviso si se corta la luz', 'Historial para comparar'],
    serv: ['Instalación y puesta en marcha', 'Monitoreo y alarmas'],
  },
]

export default function Soluciones() {
  return (
    <>
      <Seo title="Soluciones" description="isOnDu para plantas e industrias, cooperativas eléctricas y casas: qué problema resuelve en cada caso, con qué equipos y qué servicios." />
      <PageHead crumbs={[['/soluciones', 'Soluciones']]} title="Sirve para una casa o para toda una red" lead="Es la misma app. Cambia qué equipos ponemos y cuántos." />
      {CASOS.map((c, k) => {
        const eq = models.filter((m) => m.uses.includes(c.id))
        return (
          <section key={c.id} id={c.id} className={`band sol${k % 2 ? ' paper flip' : ''}`}>
            <div className="wrap sol-grid">
              <figure className="shot"><Illustration name={c.ill} /></figure>
              <div>
                <h2>{c.title}</h2>
                <p className="pain">{c.pain}</p>
                <ul className="ticks">{c.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                <dl className="sol-dl">
                  <dt>Equipos</dt>
                  <dd>{eq.map((m, i) => <span key={m.id}>{i ? ' · ' : ''}<Link to={`/equipos/${m.id}`}>{m.name}</Link></span>)}</dd>
                  <dt>Servicios</dt>
                  <dd><Link to="/servicios">{c.serv.join(' · ')}</Link></dd>
                </dl>
              </div>
            </div>
          </section>
        )
      })}
      <CtaBand />
    </>
  )
}
