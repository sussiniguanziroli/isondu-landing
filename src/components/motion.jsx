import { useEffect, useRef, useState } from 'react'

// Aparece con fade + desplazamiento la primera vez que entra en pantalla.
// `children` puede ser una función (visible) => node para encadenar efectos
// (por ejemplo, arrancar un contador).
export function Reveal({ children, delay = 0, x = 0, y = 20, className }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let shown = false
    const show = () => {
      if (!shown) { shown = true; setVisible(true) }
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { show(); io.disconnect() }
    }, { threshold: 0.15 })
    io.observe(el)
    // Red de seguridad: el contenido nunca queda invisible.
    const fallback = setTimeout(show, 1500)
    return () => { io.disconnect(); clearTimeout(fallback) }
  }, [])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate(0,0)' : `translate(${x}px, ${y}px)`,
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {typeof children === 'function' ? children(visible) : children}
    </div>
  )
}

export function useCountUp(to, active, duration = 1100) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active || to === undefined) return
    const start = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      setVal(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, to, duration])
  return val
}

// Inclinación según la posición del puntero sobre `ref`. Se desactiva en
// pantallas táctiles y con prefers-reduced-motion.
export function usePointerTilt(ref) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setTilt({ x, y }))
    }
    const onLeave = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setTilt({ x: 0, y: 0 }))
    }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [ref])
  return tilt
}
