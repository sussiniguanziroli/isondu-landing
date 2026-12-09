import { useEffect, useState } from 'react'
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'

// Resorte críticamente amortiguado (sin rebote): seguimiento del puntero decorativo,
// que se acomoda solo y se puede interrumpir en cualquier momento.
export const POINTER_SPRING = { stiffness: 100, damping: 20, mass: 1 }

export function useMedia(query) {
  const get = () => typeof window !== 'undefined' && window.matchMedia(query).matches
  const [match, setMatch] = useState(get)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

// Posición del puntero sobre un elemento, normalizada a -0.5…0.5 y suavizada con un resorte.
// Solo con mouse o trackpad (no en pantallas táctiles) y nunca si el sistema pide menos movimiento.
export function usePointer(ref) {
  const reduce = useReducedMotion()
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const enabled = fine && !reduce
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, POINTER_SPRING)
  const sy = useSpring(y, POINTER_SPRING)

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    let rect = null
    const enter = () => { rect = el.getBoundingClientRect() }
    const move = (e) => {
      if (!rect) rect = el.getBoundingClientRect()
      x.set((e.clientX - rect.left) / rect.width - 0.5)
      y.set((e.clientY - rect.top) / rect.height - 0.5)
    }
    const leave = () => { rect = null; x.set(0); y.set(0) }
    const stale = () => { rect = null }
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', stale, { passive: true })
    return () => {
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', stale)
      x.set(0); y.set(0)
    }
  }, [enabled, ref, x, y])

  return { sx, sy, enabled }
}
