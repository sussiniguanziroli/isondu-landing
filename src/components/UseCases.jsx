import Rail from './Rail.jsx'
import Illustration from './Illustration.jsx'

export default function UseCases() {
  return (
<section className="band" id="para">
  <div className="wrap">
    <div className="head">
      <h2>Sirve para una casa o para toda una red</h2>
      <p>Es la misma app. Cambia cuántos equipos ponemos.</p>
    </div>
    <Rail className="cases" label="Usos">
      <article className="case"><figure className="shot"><Illustration name="planta" /></figure><div className="txt"><h3>Plantas e industrias</h3><p>Controlá la demanda y evitá recargos por energía reactiva.</p></div></article>
      <article className="case"><figure className="shot"><Illustration name="cooperativa" /></figure><div className="txt"><h3>Cooperativas eléctricas</h3><p>Mirá reconectadores y capacitores de toda tu red sin salir a recorrerla.</p></div></article>
      <article className="case"><figure className="shot"><Illustration name="hogar" /></figure><div className="txt"><h3>Casas</h3><p>Sabé cuánto gastás y enterate si se corta la luz mientras no estás.</p></div></article>
    </Rail>
  </div>
</section>
  )
}
