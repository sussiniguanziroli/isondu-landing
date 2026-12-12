import Slot from './Slot.jsx'
import { team, groupPhoto, milestones } from '../data/content.js'
import { art } from '../data/art.js'

// Historia de la empresa y equipo técnico. El texto entre corchetes es de relleno.
export default function About() {
  return (
    <>
      <section className="band" id="historia">
        <div className="wrap about">
          <div className="lore">
            <h2>Nuestra historia</h2>
            <span className="todo">Texto de ejemplo · historia pendiente</span>
            <p className="lead2">[Frase de apertura: quiénes somos y por qué hacemos isOnDu, en una línea.]</p>
            <p>[Acá va la historia de la empresa: cómo empezó SF LightBug, qué problema vimos en los tableros y por qué decidimos resolverlo. Dos o tres oraciones.]</p>
            <p>[Segundo párrafo: qué nos diferencia, dónde estamos y a quiénes ya acompañamos.]</p>
            <ol className="miles">
              {milestones.map((m, i) => <li key={i}><b>{m.y}</b><span>{m.t}</span></li>)}
            </ol>
          </div>
          <Slot className="group" src={groupPhoto} alt="El equipo de isOnDu" label="Foto grupal del equipo" path="equipo/foto-grupal.jpg" art={art.groupic} />
        </div>
      </section>
      <section className="band paper" id="equipo-tecnico">
        <div className="wrap">
          <div className="team-h">
            <div><h2>Equipo técnico</h2><span className="todo" style={{ marginTop: 12 }}>Fotos y nombres de ejemplo</span></div>
            <p>Las personas que instalan, programan y te atienden cuando tocás el botón de ayuda.</p>
          </div>
          <div className="team">
            {team.map((p, i) => (
              <article className="person" key={i}>
                <Slot src={p.src} alt={p.name} label="Foto" path={p.img} art={art.person} />
                <h3>{p.name}</h3>
                <p>{p.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
