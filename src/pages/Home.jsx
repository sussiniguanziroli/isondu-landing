import { Link } from 'react-router'
import Seo from '../components/Seo.jsx'
import Hero from '../components/Hero.jsx'
import Steps from '../components/Steps.jsx'
import AppScreens from '../components/AppScreens.jsx'
import Control from '../components/Control.jsx'
import Support from '../components/Support.jsx'
import UseCases from '../components/UseCases.jsx'
import Device from '../components/Device.jsx'
import Contact from '../components/Contact.jsx'

export default function Home() {
  return (
    <>
      <Seo description="isOnDu pone un equipo chico en tu tablero eléctrico: ves el consumo en vivo, recibís alarmas y manejás reconectadores, motores y capacitores desde el celular." />
      <Hero />
      <Steps />
      <AppScreens />
      <Control />
      <Device />
      <UseCases />
      <Support more={<Link className="btn ghost" to="/soporte">Ver soporte y preguntas</Link>} />
      <Contact />
    </>
  )
}
