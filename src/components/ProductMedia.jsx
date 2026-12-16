import { useCallback, useEffect, useRef, useState } from 'react'

// Galería grande de la ficha: foto principal, vistas de cada lado y visor 3D.
// - Escenario ancho con flechas, contador y pantalla completa.
// - En las fotos: clic (o tocar) para ampliar 2,5× y recorrer moviendo el puntero.
// - El visor 3D (model-viewer + three) se descarga recién cuando se elige "3D".
export default function ProductMedia({ m }) {
  const items = [
    { key: 'foto', label: 'Foto', src: m.src, kind: 'photo' },
    ...(m.views || []).map((v) => ({ key: v.src, label: v.label, src: v.src, kind: 'view' })),
    ...(m.model3d ? [{ key: '3d', label: '3D', kind: '3d' }] : []),
  ]
  const [idx, setIdx] = useState(0)
  const [ready, setReady] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')
  const [full, setFull] = useState(false)
  const box = useRef(null)
  const sel = items[idx]

  const go = useCallback((d) => { setZoom(false); setIdx((i) => (i + d + items.length) % items.length) }, [items.length])

  useEffect(() => {
    if (sel.kind !== '3d' || ready) return
    let on = true
    import('@google/model-viewer').then(({ ModelViewerElement }) => {
      // Los GLB están comprimidos con meshopt; el decodificador ya viene en el bundle (ver public/vendor).
      ModelViewerElement.meshoptDecoderLocation = '/vendor/meshopt-decoder.js'
      if (on) setReady(true)
    })
    return () => { on = false }
  }, [sel.kind, ready])

  useEffect(() => {
    const f = () => setFull(document.fullscreenElement === box.current)
    document.addEventListener('fullscreenchange', f)
    return () => document.removeEventListener('fullscreenchange', f)
  }, [])

  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen?.()
    else box.current?.requestFullscreen?.().catch(() => {})
  }

  const onKey = (e) => {
    if (sel.kind === '3d' && e.target.tagName === 'MODEL-VIEWER') return
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
    if (e.key === 'Escape') setZoom(false)
  }

  const track = (e) => {
    if (!zoom) return
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <div className={`pm${full ? ' is-full' : ''}`} ref={box} onKeyDown={onKey}>
      <div className="pm-thumbs" role="tablist" aria-label={`Imágenes del ${m.name}`}>
        {items.map((it, k) => (
          <button key={it.key} type="button" role="tab" aria-selected={k === idx} className={`pm-th pm-th-${it.kind}`} onClick={() => { setZoom(false); setIdx(k) }}>
            {it.kind === '3d'
              ? <span className="pm-ico3d" aria-hidden="true">3D</span>
              : <img src={it.src} alt="" loading="lazy" />}
            <span>{it.kind === '3d' ? 'Ver en 3D' : it.label}</span>
          </button>
        ))}
      </div>

      <figure className={`pm-stage pm-${sel.kind}${zoom ? ' is-zoom' : ''}`} tabIndex={0} aria-roledescription="galería" aria-label={`${sel.label} (${idx + 1} de ${items.length})`}>
        {sel.kind === '3d' ? (
          ready ? (
            <model-viewer
              src={m.model3d}
              alt={`Modelo 3D del ${m.name}`}
              camera-controls=""
              auto-rotate=""
              auto-rotate-delay="1500"
              rotation-per-second="16deg"
              interaction-prompt="auto"
              shadow-intensity="0.9"
              shadow-softness="0.8"
              exposure="1.05"
              tone-mapping="neutral"
              environment-image="neutral"
              min-camera-orbit="auto auto 40%"
              camera-orbit={`${(m.model3dFront ?? 0) - 18}deg 76deg auto`}
              touch-action="pan-y"
            />
          ) : <span className="pm-load">Cargando el modelo 3D…</span>
        ) : (
          <button type="button" className="pm-zoom" onClick={(e) => { track(e); setZoom((z) => !z) }} onMouseMove={track} aria-label={zoom ? 'Alejar' : 'Ampliar la imagen'}>
            <img src={sel.src} alt={sel.kind === 'photo' ? m.name : `${m.name}: ${sel.label.toLowerCase()}`} style={{ transformOrigin: origin }} draggable="false" />
          </button>
        )}

        <span className="pm-count" aria-hidden="true">{sel.kind === '3d' ? 'Modelo 3D' : sel.label} · {idx + 1}/{items.length}</span>
        <button type="button" className="pm-nav pm-prev" onClick={() => go(-1)} aria-label="Imagen anterior">‹</button>
        <button type="button" className="pm-nav pm-next" onClick={() => go(1)} aria-label="Imagen siguiente">›</button>
        <button type="button" className="pm-full" onClick={toggleFull} aria-label={full ? 'Salir de pantalla completa' : 'Ver en pantalla completa'} title={full ? 'Salir de pantalla completa' : 'Pantalla completa'}>
          {full
            ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>
            : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>}
        </button>
        <figcaption>{sel.kind === '3d' ? 'Arrastrá para girarlo · pellizcá o usá la rueda para acercar' : zoom ? 'Mové el puntero para recorrer · clic para alejar' : 'Clic para ampliar'}</figcaption>
      </figure>
    </div>
  )
}
