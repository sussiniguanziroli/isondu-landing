import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import ScrollRail from './components/ScrollRail.jsx'
import Intro from './components/Intro.jsx'
import Home from './pages/Home.jsx'
const Equipos = lazy(() => import('./pages/Equipos.jsx'))
const EquipoDetalle = lazy(() => import('./pages/EquipoDetalle.jsx'))
const Servicios = lazy(() => import('./pages/Servicios.jsx'))
const Soluciones = lazy(() => import('./pages/Soluciones.jsx'))
const Nosotros = lazy(() => import('./pages/Nosotros.jsx'))
const Soporte = lazy(() => import('./pages/Soporte.jsx'))
const Contacto = lazy(() => import('./pages/Contacto.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
import { useReveal } from './hooks.js'

export default function App() {
  const { pathname } = useLocation()
  useReveal(pathname)
  return (
    <>
      <Intro />
      <ScrollManager />
      <Header />
      <ScrollRail />
      <main>
        <Suspense fallback={<div className="band pagehead" style={{ minHeight: '40vh' }} />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/equipos" element={<Equipos />} />
          <Route path="/equipos/:slug" element={<EquipoDetalle />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/soluciones" element={<Soluciones />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/soporte" element={<Soporte />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
