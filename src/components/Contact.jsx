import { useState } from 'react'

// El formulario todavía no tiene a dónde enviar: valida y muestra el mensaje de vista previa.
// Para conectarlo, reemplazá el cuerpo de onSubmit por el envío a tu API o servicio de formularios.
export default function Contact() {
  const [msg, setMsg] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    const f = e.currentTarget
    const nombre = f.elements.nombre.value.trim()
    const email = f.elements.email.value.trim()
    if (!nombre || !/^\S+@\S+\.\S+$/.test(email)) return setMsg('Completá tu nombre y un email válido.')
    setMsg(`Gracias, ${nombre}. En esta vista previa el pedido no se envía todavía.`)
  }

  return (
    <section className="band deep contact" id="contacto">
      <div className="wrap grid">
        <div>
          <h2>Pedí una demo</h2>
          <p>Te mostramos la app funcionando con equipos reales y vemos juntos qué necesita tu instalación. Sin compromiso.</p>
        </div>
        <form noValidate onSubmit={onSubmit}>
          <label htmlFor="f-nombre">Nombre<input id="f-nombre" name="nombre" autoComplete="name" required /></label>
          <label htmlFor="f-email">Email<input id="f-email" name="email" type="email" autoComplete="email" required /></label>
          <label htmlFor="f-tel">Teléfono (opcional)<input id="f-tel" name="tel" type="tel" autoComplete="tel" /></label>
          <label htmlFor="f-tipo">¿Para dónde es?
            <select id="f-tipo" name="tipo">
              <option>Planta o industria</option><option>Cooperativa eléctrica</option><option>Casa</option><option>Otro</option>
            </select>
          </label>
          <div className="fnote"><button className="btn pri" type="submit">Quiero la demo</button><span>Vista previa: este formulario todavía no envía mensajes.</span></div>
          <div className={`sent${msg ? ' show' : ''}`} role="status">{msg}</div>
        </form>
      </div>
    </section>
  )
}
