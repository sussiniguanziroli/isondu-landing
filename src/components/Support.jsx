import Rail from './Rail.jsx'

export default function Support({ more }) {
  return (
<section className="band deep" id="soporte">
  <div className="wrap sup">
    <div className="phone" role="img" aria-label="Menú de ayuda de la app: asistente IA, hablar con soporte, agendar videollamada, reportar un problema y mis consultas.">
      <div className="screen">
        <span className="island" aria-hidden="true" />
        <div className="sb"><span>10:24</span><span>● ● ●</span></div>
        <div className="menu">
          <h4>¿En qué te ayudamos?</h4>
          <p className="ctx">Desde: Unifilar · Planta Norte</p>
          <div className="opt"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3d6b48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" /><path d="M18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z" /></svg></i><span><b>Asistente IA</b><small>Respuesta al instante</small></span></div>
          <div className="opt"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3d6b48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /></svg></i><span><b>Hablar con soporte</b><small>En línea · lun a vie, 8 a 18 h</small></span></div>
          <div className="opt"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3d6b48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="12" height="12" rx="2" /><path d="M15 10l6-3v10l-6-3z" /></svg></i><span><b>Agendar videollamada</b><small>Elegís día y horario</small></span></div>
          <div className="opt"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3d6b48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 16H3z" /><path d="M12 10v4M12 16.5v.5" /></svg></i><span><b>Reportar un problema</b><small>Algo no funciona como debería</small></span></div>
          <div className="opt"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3d6b48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" /></svg></i><span><b>Mis consultas<span className="new">1</span></b><small>1 respuesta nueva</small></span></div>
        </div>
      </div>
    </div>
    <div>
      <h2>¿Una duda? Tocás el botón de ayuda.</h2>
      <p className="lead" style={{color:"#cfdccb",fontSize:"19px",marginTop:"16px",maxWidth:"34em"}}>Está en todas las pantallas de la app. Elegís cómo querés que te ayudemos y te atiende una persona del equipo.</p>
      <Rail className="ways" label="Formas de ayuda">
        <div className="way"><i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#122e1c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" /><path d="M18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z" /></svg></i><div><h3>Asistente IA</h3><p>Te responde al instante, a cualquier hora.</p></div></div>
        <div className="way"><i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#122e1c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /></svg></i><div><h3>Chat con soporte</h3><p>Hablás con una persona, de lunes a viernes de 8 a 18 h.</p></div></div>
        <div className="way"><i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#122e1c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="12" height="12" rx="2" /><path d="M15 10l6-3v10l-6-3z" /></svg></i><div><h3>Videollamada</h3><p>30 minutos por Google Meet, el día y horario que elijas.</p></div></div>
        <div className="way"><i><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#122e1c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 16H3z" /><path d="M12 10v4M12 16.5v.5" /></svg></i><div><h3>Reportar un problema</h3><p>Contás qué pasó y listo: la pantalla y el equipo se adjuntan solos.</p></div></div>
      </Rail>
      <p style={{marginTop:"28px",color:"#cfdccb"}}>En <b style={{color:"#fff"}}>Mis consultas</b> seguís cada pedido hasta que queda resuelto.</p>
      {more && <div className="ctas">{more}</div>}
    </div>
  </div>
</section>
  )
}
