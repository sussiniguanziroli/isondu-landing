import Seo from '../components/Seo.jsx'
import PageHead from '../components/PageHead.jsx'
import About from '../components/About.jsx'
import CtaBand from '../components/CtaBand.jsx'

export default function Nosotros() {
  return (
    <>
      <Seo title="Quiénes somos" description="La historia de isOnDu, antes SF LightBug, y el equipo técnico que instala, programa y da soporte." />
      <PageHead crumbs={[['/nosotros', 'Quiénes somos']]} title="Quiénes somos" lead="isOnDu, antes SF LightBug. Un equipo técnico que lleva el tablero eléctrico al celular." />
      <About />
      <CtaBand title="Conocenos en una demo" text="Te mostramos la app con equipos reales y te presentamos a quien te va a acompañar." />
    </>
  )
}
