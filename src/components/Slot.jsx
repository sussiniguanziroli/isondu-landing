// Lugar para una foto o render que todavía no existe.
// Con `src` muestra la imagen; sin `src` muestra un placeholder con el dibujo de relleno y la ruta sugerida.
export default function Slot({ src, alt = '', label, path, art, className = '' }) {
  return (
    <figure className={`slot ${className}`.trim()} data-asset={path}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" />
      ) : (
        <span className="ph-l">
          {art && <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: art }} />}
          <span>{label}</span>
          <code>public/{path}</code>
        </span>
      )}
    </figure>
  )
}
