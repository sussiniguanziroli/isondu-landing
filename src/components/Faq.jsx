
export default function Faq() {
  return (
<section className="band" id="preguntas">
  <div className="wrap">
    <div className="head"><h2>Preguntas rápidas</h2><p>Si te queda otra, escribinos o tocá el botón de ayuda en la app.</p></div>
    <div className="faq">
      <details className="q"><summary>¿Tengo que cambiar mis medidores?</summary><p>En la mayoría de los casos, no: el equipo lee los que ya tenés. Antes de instalar revisamos tu tablero y te decimos si hace falta sumar algo.</p></details>
      <details className="q"><summary>¿Puedo maniobrar equipos desde la app?</summary><p>Sí. Abrís y cerrás reconectadores, das marcha y parada a motores y conectás o desconectás etapas de capacitores. Cada orden pide confirmación y queda registrada.</p></details>
      <details className="q"><summary>¿Necesito internet en el tablero?</summary><p>Sí, Wi‑Fi o un cable de red. Si no llega la señal, te decimos cómo resolverlo.</p></details>
      <details className="q"><summary>¿Quién lo instala?</summary><p>Nuestro equipo, en una visita. Te dejamos la app configurada y te mostramos cómo usarla.</p></details>
      <details className="q"><summary>¿Puedo verlo desde la compu?</summary><p>Sí. La app funciona en el celular y en cualquier navegador, con el mismo usuario.</p></details>
      <details className="q"><summary>¿Qué pasa si tengo un problema?</summary><p>Tocás el botón de ayuda en la app: te responde el asistente al instante, o chateás con una persona de lunes a viernes de 8 a 18 h.</p></details>
    </div>
  </div>
</section>
  )
}
