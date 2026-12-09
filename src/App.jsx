import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Steps from './components/Steps.jsx'
import AppScreens from './components/AppScreens.jsx'
import Control from './components/Control.jsx'
import Support from './components/Support.jsx'
import UseCases from './components/UseCases.jsx'
import Device from './components/Device.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useReveal } from './hooks.js'

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Steps />
        <AppScreens />
        <Control />
        <Support />
        <UseCases />
        <Device />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
