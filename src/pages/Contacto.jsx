import Seo from '../components/Seo.jsx'
import PageHead from '../components/PageHead.jsx'
import Contact from '../components/Contact.jsx'

export default function Contacto() {
  return (
    <>
      <Seo title="Contacto y demo" description="Pedí una demo de isOnDu: te mostramos la app con equipos reales y vemos juntos qué necesita tu instalación." />
      <PageHead crumbs={[['/contacto', 'Contacto']]} title="Hablemos de tu tablero" lead="Pedí una demo o consultá por tu instalación. Te respondemos en un día hábil.">
        <ul className="channels">
          <li><b>Email</b><span className="todo">[contacto@isondu.com]</span></li>
          <li><b>WhatsApp</b><span className="todo">[+54 9 …]</span></li>
          <li><b>Horario</b><span>Lunes a viernes, 8 a 18 h</span></li>
        </ul>
      </PageHead>
      <Contact />
    </>
  )
}
