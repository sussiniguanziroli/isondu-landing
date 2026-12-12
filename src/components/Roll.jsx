// Texto que "rueda" al pasar el mouse: la copia de abajo sube y reemplaza a la de arriba.
// La copia es un pseudo-elemento con texto alternativo vacío, así que los lectores de pantalla leen el texto una vez.
export default function Roll({ children }) {
  return <span className="roll" data-t={children}><span>{children}</span></span>
}
