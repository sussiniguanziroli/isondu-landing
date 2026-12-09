import Rail from './Rail.jsx'

export default function AppScreens() {
  return (
<section className="band paper" id="ves">
  <div className="wrap">
    <div className="head">
      <h2>Lo que vas a ver en la app</h2>
      <p>Pantallas simples, con los números que importan y en tu idioma. Valores de ejemplo.</p>
    </div>
    <Rail className="see" label="Pantallas de la app">
      <article className="tile">
        <h3>Cuánto consumís, ahora</h3>
        <p>La tensión de cada fase y el pico del mes, sin planillas.</p>
        <div className="demo">
          <div className="ph"><span>L1</span><span className="tr"><i style={{width:"78%"}}></i></span><span className="num">231 V</span></div>
          <div className="ph"><span>L2</span><span className="tr"><i className="al" style={{width:"61%"}}></i></span><span className="num bad">196 V</span></div>
          <div className="ph"><span>L3</span><span className="tr"><i style={{width:"76%"}}></i></span><span className="num">229 V</span></div>
        </div>
      </article>
      <article className="tile">
        <h3>Un aviso cuando algo falla</h3>
        <p>Elegís qué controlar y a quién avisar. Te llega un email en el momento.</p>
        <div className="demo">
          <div className="msg al"><b>Tensión baja en L2</b>Menos de 198 V durante 2 minutos. Avisamos a mantenimiento.</div>
        </div>
      </article>
      <article className="tile">
        <h3>Te explica qué pasó</h3>
        <p>Un asistente con IA te dice en palabras simples qué significa la alarma y qué revisar.</p>
        <div className="demo">
          <div className="msg"><b>Asistente</b>El banco de capacitores no está compensando. Revisá el contactor de la etapa 2.</div>
        </div>
      </article>
      <article className="tile">
        <h3>Todos tus lugares en una lista</h3>
        <p>Si tenés varias plantas o casas, ves de un vistazo cuál anda bien.</p>
        <div className="demo">
          <table className="list"><tbody>
            <tr><td>Planta Norte</td><td className="ok dot">En línea</td></tr>
            <tr><td>Subestación Ruta 12</td><td className="ok dot">En línea</td></tr>
            <tr><td>Casa Fernández</td><td className="bad dot">Sin señal</td></tr>
          </tbody></table>
        </div>
      </article>
    </Rail>
  </div>
</section>
  )
}
