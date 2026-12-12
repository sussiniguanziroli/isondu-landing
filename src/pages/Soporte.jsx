import { Link } from 'react-router'
import Seo from '../components/Seo.jsx'
import PageHead from '../components/PageHead.jsx'
import Support from '../components/Support.jsx'
import Faq from '../components/Faq.jsx'

export default function Soporte() {
  return (
    <>
      <Seo title="Soporte" description="Cómo te ayudamos: asistente con IA, chat con una persona de lunes a viernes de 8 a 18 h, videollamadas y seguimiento de consultas. Preguntas frecuentes." />
      <PageHead crumbs={[['/soporte', 'Soporte']]} title="Te ayudamos desde la app" lead="El botón de ayuda está en todas las pantallas. Si todavía no sos cliente, escribinos desde la página de contacto." >
        <div className="ctas"><Link className="btn pri" to="/contacto">Escribinos</Link><a className="btn ghost" href="#preguntas">Preguntas frecuentes</a></div>
      </PageHead>
      <Support />
      <Faq />
    </>
  )
}
