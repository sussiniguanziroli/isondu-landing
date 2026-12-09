import Rail from './Rail.jsx'
import AppDemo from './AppDemo.jsx'

const ic = (paths) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a8c93a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
)

const CAPACIDADES = [
  { t: 'Abrir y cerrar reconectadores', p: 'Maniobrás la red desde donde estés.', i: ic(<><path d="M4 12h5M15 12h5M9 12l5-4" /><circle cx="9" cy="12" r="1.6" /><circle cx="15" cy="12" r="1.6" /></>) },
  { t: 'Marcha y parada de motores', p: 'Bombas, ventiladores y líneas de producción.', i: ic(<><circle cx="12" cy="12" r="7" /><path d="M12 5v3M12 16v3M5 12h3M16 12h3" /><circle cx="12" cy="12" r="2" /></>) },
  { t: 'Conectar capacitores', p: 'Sumás o sacás etapas del banco para cuidar el factor de potencia.', i: ic(<path d="M9 5v14M15 5v14M3 12h6M15 12h6" />) },
  { t: 'O que lo haga solo', p: 'Armás una regla y la acción se dispara sola cuando pasa algo.', i: ic(<><path d="M12 3v4M12 17v4M4.6 7l3 2M16.4 15l3 2M4.6 17l3-2M16.4 9l3-2" /><circle cx="12" cy="12" r="3" /></>) },
]

export default function Control() {
  return (
    <section className="band" id="control">
      <div className="wrap ctl">
        <div>
          <h2>Además de mirar, manejás tus equipos.</h2>
          <p style={{ color: 'var(--mut)', fontSize: 18, marginTop: 16, maxWidth: '34em' }}>Mandás la orden desde la app y el equipo la ejecuta en el tablero. Sin viajar y sin llamar a nadie.</p>
          <Rail className="can" label="Qué podés manejar">
            {CAPACIDADES.map((c) => (
              <div key={c.t}><i className="chip">{c.i}</i><span><h3>{c.t}</h3><p>{c.p}</p></span></div>
            ))}
          </Rail>
          <div className="safe">
            <span>Pide confirmación antes de cada orden</span>
            <span>Ves la respuesta del equipo en segundos</span>
            <span>Queda registrado quién y cuándo</span>
          </div>
        </div>
        <AppDemo />
      </div>
    </section>
  )
}
