import Rail from './Rail.jsx'

export default function Steps() {
  return (
<section className="band" id="como">
  <div className="wrap">
    <div className="head">
      <h2>Funciona en tres pasos</h2>
      <p>Vos no tenés que configurar nada. Nosotros instalamos, conectamos y te dejamos la app andando.</p>
    </div>
    <Rail className="steps" label="Pasos">
      <div className="step">
        <span className="no" aria-hidden="true">01</span>
        <span className="ic"><svg width="34" height="34" viewBox="0 0 34 34"><rect x="11" y="6" width="12" height="24" rx="2" fill="#fff" /><rect x="13" y="10" width="8" height="14" rx="1" fill="#122e1c" /><circle cx="17" cy="15" r="2.6" fill="none" stroke="#84b041" strokeWidth="1.6" /><path d="M2 18h9M23 18h9" stroke="#a8c93a" strokeWidth="2.4" /></svg></span>
        <h3>Instalamos el equipo</h3>
        <p>Va en tu tablero, junto al medidor. Es del tamaño de una térmica.</p>
        <span className="when">En una visita</span>
      </div>
      <div className="step">
        <span className="no" aria-hidden="true">02</span>
        <span className="ic"><svg width="34" height="34" viewBox="0 0 34 34"><path d="M8 22a12 12 0 0 1 18 0M11.5 18.5a7 7 0 0 1 11 0" fill="none" stroke="#a8c93a" strokeWidth="2.6" strokeLinecap="round" /><circle cx="17" cy="25" r="2.6" fill="#fff" /><path d="M5 14a17 17 0 0 1 24 0" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /></svg></span>
        <h3>Lee tus medidores solo</h3>
        <p>Toma los datos de tus equipos cada pocos segundos y los manda a la nube por Wi‑Fi o cable.</p>
        <span className="when">Sin que hagas nada</span>
      </div>
      <div className="step">
        <span className="no" aria-hidden="true">03</span>
        <span className="ic"><svg width="34" height="34" viewBox="0 0 34 34"><rect x="10" y="3" width="14" height="28" rx="3" fill="#fff" /><path d="M13 21l3-4 3 2 3-5" fill="none" stroke="#3d6b48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="25" cy="7" r="5" fill="#c8281c" /></svg></span>
        <h3>Lo ves en la app</h3>
        <p>Consumo, alarmas e historial en el celular o la compu. Y desde ahí abrís un reconectador o das marcha y parada a un motor.</p>
        <span className="when">Desde cualquier lugar</span>
      </div>
    </Rail>
  </div>
</section>
  )
}
