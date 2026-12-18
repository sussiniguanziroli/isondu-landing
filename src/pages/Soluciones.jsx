import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import Seo from '../components/Seo.jsx'
import PageHead from '../components/PageHead.jsx'
import Illustration from '../components/Illustration.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { models } from '../data/content.js'
import Name from '../components/Name.jsx'

const CASOS = [
  {
    id: 'planta', ill: 'planta', img: '/soluciones/planta.webp', pos: '45% 50%', posM: '69% 50%', title: 'Plantas e industrias',
    pain: 'Recargos por energía reactiva, picos de demanda que nadie ve venir y motores que se paran sin aviso.',
    gets: ['Demanda y factor de potencia en vivo', 'Alarma antes de pasarte de la potencia contratada', 'Marcha y parada de motores desde la app'],
    serv: ['Monitoreo y alarmas', 'Telecontrol', 'Estudios de calidad de energía'],
  },
  {
    id: 'coop', ill: 'cooperativa', img: '/soluciones/cooperativa.webp', pos: '62% 40%', posM: '62% 40%', title: 'Cooperativas eléctricas',
    pain: 'Reconectadores y bancos de capacitores repartidos en kilómetros de línea, y cada falla obliga a salir a recorrer.',
    gets: ['Estado de toda la red en una lista', 'Abrir y cerrar reconectadores a distancia', 'Funciona con 4G donde no llega internet'],
    serv: ['Telecontrol', 'Integración a medida', 'Soporte y mantenimiento'],
  },
  {
    id: 'casa', ill: 'hogar', img: '/soluciones/hogar.webp', pos: '46% 50%', posM: '66% 50%', title: 'Casas y comercios',
    pain: 'La factura llega y no sabés en qué se fue, o se corta la luz y te enterás cuando volvés.',
    gets: ['Cuánto consumís ahora y en el mes', 'Aviso si se corta la luz', 'Historial para comparar'],
    serv: ['Instalación y puesta en marcha', 'Monitoreo y alarmas'],
  },
]

export default function Soluciones() {
  // Recorrido panorámico: la ilustración ocupa toda la pantalla, queda anclada de fondo y cambia
  // según el caso; las tarjetas de texto pasan por encima.
  const [cur, setCur] = useState(0)
  const steps = useRef([])
  useEffect(() => {
    // El caso activo es el último cuya tarjeta ya entró bien en pantalla.
    // Se calcula directo en el scroll: son solo tres medidas y no depende de requestAnimationFrame.
    const pick = () => {
      // Se mide la tarjeta (no el bloque), así funciona igual con la tarjeta centrada (compu) o abajo (celular).
      const line = innerHeight * 0.82
      let k = 0
      steps.current.forEach((el, i) => { const c = el?.firstElementChild; if (c && c.getBoundingClientRect().top <= line) k = i })
      setCur(k)
    }
    pick()
    addEventListener('scroll', pick, { passive: true })
    addEventListener('resize', pick)
    return () => { removeEventListener('scroll', pick); removeEventListener('resize', pick) }
  }, [])
  return (
    <>
      <Seo title="Soluciones" description="isOnDu para plantas e industrias, cooperativas eléctricas y casas: qué problema resuelve en cada caso, con qué equipos y qué servicios." />
      <PageHead crumbs={[['/soluciones', 'Soluciones']]} title="Sirve para una casa o para toda una red" lead="Es la misma app. Cambia qué equipos ponemos y cuántos." />
      <section className="pano split" aria-label="Soluciones por tipo de cliente">
        <div className="pano-bg">
          {CASOS.map((c, k) => (
            <figure key={c.id} className="pano-ill" data-on={k === cur || undefined} aria-hidden="true">{c.img ? <img src={c.img} alt="" loading={k ? 'lazy' : 'eager'} decoding="async" style={{ '--pos': c.pos, '--pos-m': c.posM }} /> : <Illustration name={c.ill} />}</figure>
          ))}
          <span className="pano-shade" aria-hidden="true" />
          <nav className="pano-index" aria-label="Casos">
            {CASOS.map((c, k) => (
              <a key={c.id} href={`#${c.id}`} aria-current={k === cur || undefined} onClick={(e) => { e.preventDefault(); steps.current[k]?.scrollIntoView({ behavior: 'smooth' }) }}>{c.title}</a>
            ))}
          </nav>
        </div>
        <div className="pano-steps">
          {CASOS.map((c, k) => {
            const eq = models.filter((m) => m.uses.includes(c.id))
            return (
              <article key={c.id} id={c.id} className="pano-step" data-rail={c.title} ref={(el) => { steps.current[k] = el }}>
                <div className="pano-card">
                  <h2>{c.title}</h2>
                  <p className="pain">{c.pain}</p>
                  <ul className="ticks">{c.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                  <dl className="sol-dl">
                    <dt>Equipos</dt>
                    <dd>{eq.map((m, i) => <span key={m.id}>{i ? ' · ' : ''}<Link to={`/equipos/${m.id}`}><Name>{m.name}</Name></Link></span>)}</dd>
                    <dt>Servicios</dt>
                    <dd><Link to="/servicios">{c.serv.join(' · ')}</Link></dd>
                  </dl>
                </div>
              </article>
            )
          })}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
