import { useEffect } from 'react'
import { useLocation } from 'react-router'

// Al cambiar de página vuelve arriba; si el link trae #ancla, baja hasta esa sección.
// Las páginas se cargan a demanda, así que el ancla puede tardar unos cuadros en existir.
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return }
    const id = decodeURIComponent(hash.slice(1))
    let tries = 0, raf = 0
    const seek = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView()
      else if (tries++ < 60) raf = requestAnimationFrame(seek)
    }
    seek()
    return () => cancelAnimationFrame(raf)
  }, [pathname, hash])
  return null
}
