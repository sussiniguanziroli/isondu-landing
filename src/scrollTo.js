// Lleva la página a un punto dentro de una sección anclada (dial de servicios, recorrido de equipos).
// idx * perItemPx es cuánto hay que scrollear dentro de la sección para llegar a ese ítem.
export function jumpTo(section, idx, perItemPx, instant = false) {
  if (!section) return
  const top = section.getBoundingClientRect().top + scrollY + idx * perItemPx
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  scrollTo({ top: Math.round(top), behavior: instant || reduce ? 'instant' : 'smooth' })
}
