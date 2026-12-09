// Ilustraciones SVG propias (gateway, tablero, planta, cooperativa, hogar).
// Se cargan como texto y se insertan en línea para poder animar valores (por ejemplo el display del medidor).
const files = import.meta.glob('../assets/illustrations/*.svg', { query: '?raw', import: 'default', eager: true })
const byName = Object.fromEntries(
  Object.entries(files).map(([path, svg]) => [path.split('/').pop().replace('.svg', ''), svg])
)

export default function Illustration({ name }) {
  return <span className="ill" dangerouslySetInnerHTML={{ __html: byName[name] ?? '' }} />
}
