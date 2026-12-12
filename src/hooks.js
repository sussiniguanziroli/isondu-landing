import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Serie de consumo de ejemplo que se mueve cada 2 s. Es la única fuente del valor en kW,
// así el display del tablero y el celular muestran siempre lo mismo.
export function useLiveKw() {
  const seed = useRef(11)
  const rnd = () => (seed.current = (seed.current * 16807) % 2147483647) / 2147483647
  const [hist, setHist] = useState(() => {
    const h = []
    for (let i = 0; i < 30; i++) h.push(395 + Math.sin(i / 3.2) * 18 + rnd() * 14)
    h[29] = 412
    return h
  })
  useEffect(() => {
    if (prefersReducedMotion()) return
    const id = setInterval(() => {
      setHist((h) => {
        const last = h[h.length - 1]
        const next = Math.round(Math.max(380, Math.min(440, last + (rnd() - 0.5) * 12)))
        return [...h.slice(1), next]
      })
    }, 2000)
    return () => clearInterval(id)
  }, [])
  return { kw: Math.round(hist[hist.length - 1]), hist }
}

// Aparición al hacer scroll, una sola vez por bloque. Los hermanos de un mismo grupo entran
// en ola, con pausas que se acortan (no como metrónomo). Con "menos movimiento" solo hay
// un fundido corto, sin desplazamiento (lo resuelve el CSS).
const REVEAL = ['.head', '.step', '.tile', '.can>div', '.safe', '.ways .way', '.case', '.dev>*', '.q', '.ctl .phone', '.sup .phone', '.contact .grid>*', '.service', '.person', '.lore', '.group', '.team-h', '.process>li', '.sol-grid>*', '.specgrid>*', '.pdp>*']
const delayFor = (i) => {
  let d = 0
  for (let k = 0; k < i; k++) d += Math.max(20, 70 - k * 20)
  return d
}
export function useReveal(key) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    // Inicio es sobrio a propósito: todo está en su lugar desde el principio, sin entradas al scrollear.
    if (key === '/') return
    document.documentElement.classList.add('js')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return
        // En un carrusel (celular) las tarjetas de al lado están fuera de la pantalla en horizontal:
        // aparecen junto con la primera, así al deslizar ya están ahí.
        const p = e.target.parentNode
        const group = p.classList.contains('rail') && p.scrollWidth > p.clientWidth + 1 ? [...p.children] : [e.target]
        group.forEach((el) => { el.classList.add('in'); io.unobserve(el) })
      }),
      { rootMargin: '0px 0px -10% 0px' }
    )
    REVEAL.forEach((sel) => {
      const seen = new Map()
      document.querySelectorAll(sel).forEach((el) => {
        const i = seen.get(el.parentNode) ?? 0
        seen.set(el.parentNode, i + 1)
        el.classList.add('rv')
        el.style.setProperty('--d', delayFor(i) + 'ms')
        io.observe(el)
      })
    })
    return () => io.disconnect()
  }, [key])
}
