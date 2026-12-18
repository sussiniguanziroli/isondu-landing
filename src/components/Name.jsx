// Nombre de un equipo: la marca registrada (®) va chiquita, como superíndice.
export default function Name({ children }) {
  const s = String(children ?? '')
  if (!s.includes('®')) return s
  const parts = s.split('®')
  return parts.map((p, i) => (i < parts.length - 1 ? <span key={i}>{p}<sup className="reg">®</sup></span> : p))
}
