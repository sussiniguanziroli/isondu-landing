import { useRef } from 'react'
import { m as motion, useTransform } from 'motion/react'
import { Link } from 'react-router'
import Illustration from './Illustration.jsx'
import { usePointer } from '../motion.js'

export default function Device() {
  const zone = useRef(null)
  const { sx, sy } = usePointer(zone)
  const rotateY = useTransform(sx, (v) => v * 8)
  const rotateX = useTransform(sy, (v) => v * -6)
  const glareX = useTransform(sx, (v) => `${v * 50}%`)
  const glareY = useTransform(sy, (v) => `${v * 50}%`)
  return (
<section className="band paper" id="equipo">
  <div className="wrap dev">
    <div className="lyr lyr-dev" ref={zone}>
      <motion.figure className="shot" style={{ rotateY, rotateX }}>
        <Illustration name="gateway" />
        <motion.span className="glare" aria-hidden="true" style={{ x: glareX, y: glareY }} />
      </motion.figure>
    </div>
    <div>
      <h2>El equipo es chico y va en tu tablero</h2>
      <p style={{color:"var(--mut)",fontSize:"18px",marginTop:"14px"}}>Lo instalamos nosotros, al lado de tus medidores. No hace falta cambiar nada de lo que ya tenés.</p>
      <dl className="specs">
        <dt>Tamaño</dt><dd>Como una térmica, va en tu tablero</dd>
        <dt>Se conecta a</dt><dd>Medidores, motores, reconectadores y bancos de capacitores, también los que ya tenés</dd>
        <dt>Se conecta</dt><dd>Por Wi‑Fi o por cable de red</dd>
        <dt>Actualizaciones</dt><dd>Se actualiza solo, sin visitas</dd>
      </dl>
      <div className="ctas"><Link className="btn pri" to="/equipos">Ver todos los equipos</Link><Link className="btn ghost" to="/equipos/bichiot-brd">Conocé el Bichiot Riel DIN</Link></div>
    </div>
  </div>
</section>
  )
}
