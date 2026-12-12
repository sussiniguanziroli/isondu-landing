import { useLayoutEffect, useRef, useState } from 'react'

const KEY = 'isondu-intro'
const EASE_OUT = 'cubic-bezier(.16,1,.3,1)'
const EASE_IO = 'cubic-bezier(.76,0,.24,1)'

// ?intro en la URL la vuelve a mostrar; ?intro=slow (solo en desarrollo) la pasa en cámara lenta para revisarla.
const forced = () => typeof window !== 'undefined' && /[?&]intro\b/.test(location.search)
const slow = () => (import.meta.env.DEV && /[?&]intro=slow\b/.test(location.search) ? 6 : 1)

const shouldPlay = () => {
  if (typeof window === 'undefined') return false
  if (forced()) return true
  try { if (sessionStorage.getItem(KEY)) return false } catch { /* sin sessionStorage: se muestra igual */ }
  return !matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Bienvenida al abrir el sitio (una vez por sesión): pantalla negra, aparece el aro del logo,
// desde su centro se abre un portal que revela la página y el logo viaja a su lugar en la barra.
// Dura ~1,8 s. Cualquier clic, tecla o scroll la saltea. Con movimiento reducido no se muestra.
export default function Intro() {
  const [on, setOn] = useState(shouldPlay)
  const hole = useRef(null)
  const mark = useRef(null)
  const word = useRef(null)

  useLayoutEffect(() => {
    if (!on) return
    try { sessionStorage.setItem(KEY, '1') } catch { /* nada */ }
    const root = document.documentElement
    root.classList.add('intro-on')

    const k = slow()
    const S = Math.round(Math.min(168, innerWidth * 0.32))
    const cx = innerWidth / 2, cy = innerHeight / 2
    const far = Math.ceil(Math.hypot(cx, cy) * 2 + 80)
    const target = document.querySelector('header .logo svg')?.getBoundingClientRect()
    const tx = target ? target.left + target.width / 2 - cx : -cx + 40
    const ty = target ? target.top + target.height / 2 - cy : -cy + 36
    const ts = target ? target.width / S : 0.2

    const anims = [
      // 1. aparece el aro
      mark.current.animate(
        [{ opacity: 0, transform: 'translate(0,0) scale(.55)', filter: 'blur(10px)' }, { opacity: 1, transform: 'translate(0,0) scale(1)', filter: 'blur(0px)' }],
        { duration: 560 * k, easing: EASE_OUT, fill: 'both' }
      ),
      word.current.animate(
        [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none', offset: 0.45 }, { opacity: 1, transform: 'none', offset: 0.7 }, { opacity: 0, transform: 'translateY(-6px)' }],
        { duration: 1100 * k, easing: 'ease-out', fill: 'both' }
      ),
      // 2. se abre el portal desde el centro del aro
      hole.current.animate(
        [{ width: '0px', height: '0px', opacity: 1 }, { width: `${far}px`, height: `${far}px`, opacity: 1 }],
        { duration: 1050 * k, delay: 620 * k, easing: EASE_IO, fill: 'both' }
      ),
      // 3. el logo se aleja y se ubica en la barra
      mark.current.animate(
        [{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${tx}px,${ty}px) scale(${ts})` }],
        { duration: 980 * k, delay: 700 * k, easing: EASE_IO, fill: 'forwards', composite: 'replace' }
      ),
    ]
    const fade = mark.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160 * k, delay: 1560 * k, fill: 'forwards' })
    anims.push(fade)

    let done = false
    const end = () => {
      if (done) return
      done = true
      root.classList.remove('intro-on')
      removeEventListener('wheel', skip); removeEventListener('keydown', skip); removeEventListener('touchstart', skip)
      setOn(false)
    }
    const skip = () => { anims.forEach((a) => a.finish()); end() }
    fade.finished.then(end, end)
    const guard = setTimeout(end, 2600 * k) // por si la pestaña está en segundo plano y no corren las animaciones
    addEventListener('wheel', skip, { passive: true })
    addEventListener('keydown', skip)
    addEventListener('touchstart', skip, { passive: true })
    return () => { done = true; anims.forEach((a) => a.cancel()); clearTimeout(guard); removeEventListener('wheel', skip); removeEventListener('keydown', skip); removeEventListener('touchstart', skip); root.classList.remove('intro-on') }
  }, [on])

  if (!on) return null
  return (
    <div className="intro" aria-hidden="true" onPointerDown={() => { hole.current?.getAnimations().forEach((a) => a.finish()); mark.current?.getAnimations().forEach((a) => a.finish()); word.current?.getAnimations().forEach((a) => a.finish()) }}>
      <span className="intro-hole" ref={hole} />
      <svg className="intro-mark" ref={mark} viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="8.2" fill="none" stroke="#84b041" strokeWidth="3.4" />
        <circle cx="16" cy="16" r="3.4" fill="#84b041" />
      </svg>
      <span className="intro-word" ref={word}>is<em>On</em>Du</span>
    </div>
  )
}
