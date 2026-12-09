import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import '../appdemo.css'

// Réplica visual de los paneles operativos de la app (RecloserPanel, MotorPanel y la misma franja
// operativa para un banco de capacitores), con datos de ejemplo. Solo estética y estructura:
// no hay Firebase, MQTT ni backend. Las pantallas se dibujan a 360 px de ancho, como en un
// teléfono, y se escalan para entrar en el marco del celular de la landing.

const APP_W = 360
const MANDO = { marcha: '#10b981', parada: '#ef4444', falla: '#f97316' }
const T = { ok: '#10b981', danger: '#ef4444', dim: '#52524e', muted: '#7d7d77' }

const EQUIPOS = [
  {
    id: 'rc', kind: 'Reconectador', name: 'Reconectador LMT', tag: 'RC-01', caption: 'Interruptor',
    on: true, onState: 'CERRADO', offState: 'ABIERTO', onColor: T.danger, offColor: T.ok,
    onCmd: 'CERRAR (I)', offCmd: 'ABRIR (O)', fault: 'RESET', settings: true,
    signals: 'Sin fallas · 12 alarmas y protecciones',
    meta: [['Tag', 'RC-01'], ['Salida', 'Norte 13,2 kV']],
    done: ['abierto', 'cerrado'], n: 'el reconectador',
    rows: [['Tensión L1-L2', '13,21', 'kV'], ['Corriente L1', '182', 'A'], ['Corriente L2', '176', 'A'], ['Corriente L3', '180', 'A']],
    hero: [['Potencia activa', '4,12', 'MW'], ['Factor de potencia', '0,97', '']],
    states: [['Falla a tierra (EF)', 'Normal'], ['Sobrecorriente (50/51)', 'Normal'], ['Recierre (79)', 'Habilitado'], ['Modo local', 'No'], ['Batería', 'OK']],
    events: [['09:58', 'CERRAR (I) · orden desde la app'], ['09:41', 'ABRIR (O) · orden desde la app'], ['07:15', 'Recierre exitoso · 1 intento'], ['Ayer', 'Falla a tierra (EF) · normalizada']],
  },
  {
    id: 'mt', kind: 'Motor', name: 'Bomba de riego 2', tag: 'M-02', caption: 'Motor',
    on: false, onState: 'EN MARCHA', offState: 'DETENIDO', onColor: T.ok, offColor: T.dim,
    onCmd: 'MARCHA', offCmd: 'PARADA', fault: 'FALLA', hours: true,
    signals: 'Sin fallas · 6 alarmas y protecciones',
    meta: [['Tag', 'M-02'], ['Potencia', '15 kW']],
    done: ['detenida', 'en marcha'], n: 'la bomba',
    rows: [['Corriente L1', '0,0', 'A'], ['Corriente L2', '0,0', 'A'], ['Corriente L3', '0,0', 'A'], ['Temperatura bobinado', '31', '°C']],
    hero: [['Horas este mes', '182 h', ''], ['Arranques hoy', '4', '']],
    states: [['Térmico', 'Normal'], ['Falta de fase', 'Normal'], ['Nivel de pozo', 'OK'], ['Selector', 'Remoto']],
    events: [['08:30', 'PARADA · orden desde la app'], ['06:00', 'MARCHA · automatización «Riego mañana»'], ['Ayer', 'PARADA · nivel bajo de pozo']],
  },
  {
    id: 'cb', kind: 'Capacitores', name: 'Banco de capacitores', tag: 'BC-01', caption: 'Etapa 3 · 25 kVAr',
    on: true, onState: 'CONECTADA', offState: 'DESCONECTADA', onColor: T.ok, offColor: T.dim,
    onCmd: 'CONECTAR', offCmd: 'DESCONECTAR', fault: null,
    signals: 'Sin fallas · 4 alarmas y protecciones',
    meta: [['Tag', 'BC-01'], ['Etapas', '3 de 4 conectadas']],
    done: ['desconectada', 'conectada'], n: 'la etapa 3',
    rows: [['Reactiva', '38', 'kVAr'], ['Corriente etapa 3', '34', 'A'], ['Temperatura', '36', '°C'], ['Tensión', '398', 'V']],
    hero: [['Factor de potencia', '0,96', ''], ['Compensación', '75', 'kVAr']],
    states: [['Sobretemperatura', 'Normal'], ['Contactor E3', 'Cerrado'], ['Desbalance', 'Normal']],
    events: [['09:58', 'CONECTAR etapa 3 · orden desde la app'], ['09:20', 'Regulador automático · etapa 2'], ['Ayer', 'DESCONECTAR etapa 4 · orden desde la app']],
  },
]

const hhmm = () => {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

/* ---- íconos (trazos al estilo lucide, sin dependencias) ---- */
const Ico = ({ d, size = 16, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{d}</svg>
)
const ICONS = {
  cpu: <><rect x="5" y="5" width="14" height="14" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /></>,
  back: <path d="M15 18l-6-6 6-6" />,
  down: <path d="M6 9l6 6 6-6" />,
  right: <path d="M9 18l6-6-6-6" />,
  spin: <><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></>,
  gauge: <><path d="M12 14l4-4" /><path d="M3.3 19a10 10 0 1 1 17.4 0" /></>,
  history: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></>,
  activity: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  sliders: <><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" /></>,
  check: <path d="M20 6L9 17l-5-5" />,
  x: <path d="M18 6L6 18M6 6l12 12" />,
}

/* ---- piezas de la franja operativa ---- */
function CornerTicks() {
  return (
    <span className="ad-ticks" aria-hidden="true"><i /><i /><i /><i /></span>
  )
}

function StatusHero({ eq, on, pending }) {
  const color = on ? eq.onColor : eq.offColor
  return (
    <div className="ad-plate" style={{ '--c': color }}>
      <span className="ad-plate-l">
        <span style={{ color }}>{on ? eq.onState : eq.offState}</span>
        {pending && <Ico d={ICONS.spin} size={15} className="ad-spin" />}
      </span>
      <span className="ad-plate-c">{pending ? 'Enviando orden…' : eq.caption}</span>
    </div>
  )
}

function Mando({ variant, label, actionable, disabled, armed, onClick }) {
  const color = MANDO[variant]
  return (
    <button type="button" className={`ad-mando${actionable ? ' on' : ''}${armed ? ' armed' : ''}`} style={{ '--c': color }} disabled={disabled} onClick={onClick}>
      <span className="ad-mando-o"><span className="ad-mando-i" /></span>
      <span className="ad-mando-l">{armed ? 'CONFIRMAR' : label}</span>
    </button>
  )
}

// Confirmación deslizable (SlideToConfirm de la app). Con teclado: Enter, Espacio o → confirman; Esc cancela.
function SlideToConfirm({ label, color, onConfirm, onCancel }) {
  const track = useRef(null)
  const handle = useRef(null)
  const start = useRef(0)
  const [x, setX] = useState(0)
  const [drag, setDrag] = useState(false)
  const [done, setDone] = useState(false)
  const max = () => Math.max(0, (track.current?.clientWidth ?? 0) - 46)

  useEffect(() => { handle.current?.focus({ preventScroll: true }) }, [])

  const finish = (ok) => {
    setDrag(false)
    setDone(ok)
    setX(ok ? max() : 0)
    setTimeout(() => (ok ? onConfirm() : onCancel()), ok ? 280 : 200)
  }

  return (
    <div className="ad-stc" onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); onCancel() } }}>
      <div className="ad-stc-card" style={{ '--c': color }}>
        <span className="ad-stc-t"><i />{label}</span>
        <div className="ad-stc-track" ref={track}>
          <span className="ad-stc-fill" style={{ transform: `scaleX(${max() ? x / max() : 0})`, transition: drag ? 'none' : undefined }} />
          <span className="ad-stc-hint" style={{ opacity: Math.max(0, 1 - (max() ? x / max() : 0) * 1.6) }}>
            <Ico d={ICONS.right} size={14} /> DESLIZÁ PARA CONFIRMAR
          </span>
          <button
            type="button" ref={handle} className="ad-stc-h"
            aria-label={`Confirmar ${label}: deslizá o presioná Enter`}
            style={{ transform: `translateX(${x}px)`, transition: drag ? 'none' : undefined }}
            onPointerDown={(e) => { if (done) return; start.current = e.clientX - x; setDrag(true); e.currentTarget.setPointerCapture?.(e.pointerId) }}
            onPointerMove={(e) => { if (drag) setX(Math.min(Math.max(0, e.clientX - start.current), max())) }}
            onPointerUp={() => { if (drag) finish(max() > 0 && x / max() >= 0.9) }}
            onPointerCancel={() => finish(false)}
            onKeyDown={(e) => { if (['Enter', ' ', 'ArrowRight', 'End'].includes(e.key)) { e.preventDefault(); finish(true) } }}
          >
            <Ico d={done ? ICONS.check : ICONS.right} size={20} />
          </button>
        </div>
        <button type="button" className="ad-stc-x" onClick={onCancel}><Ico d={ICONS.x} size={13} /> Cancelar</button>
      </div>
    </div>
  )
}

function Tick() {
  return (
    <div className="ad-tick" aria-hidden="true">
      <svg width="72" height="72" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r="32" fill="none" stroke="#10b981" strokeWidth="2.5" opacity=".35" />
        <path d="M20 37 L31 48 L52 24" fill="none" stroke="#10b981" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
      </svg>
      <span>Confirmado</span>
    </div>
  )
}

function Hours() {
  // Mapa de calor del mes (MotorHoursPanel): intensidad = horas de marcha del día.
  const days = Array.from({ length: 31 }, (_, i) => (i > 23 ? -1 : [5, 7, 6, 8, 2, 0, 0, 6, 7, 7, 8, 6, 1, 0, 7, 8, 8, 6, 7, 2, 0, 6, 7, 8][i]))
  return (
    <div className="ad-hours">
      <div className="ad-stats">
        <div><small>Este mes</small><b>182 h 30 min</b></div>
        <div><small>Promedio</small><b>7 h 36 min/día</b></div>
      </div>
      <div className="ad-cal">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <span key={i} className="ad-wd">{d}</span>)}
        <span /><span />
        {days.map((h, i) => (
          <span key={i} className={`ad-day${h < 0 ? ' fut' : h === 0 ? ' zero' : ''}`} style={h > 0 ? { '--a': 0.14 + 0.86 * (h / 8), color: h > 4 ? '#fff' : undefined } : undefined}>{i + 1}</span>
        ))}
      </div>
    </div>
  )
}

function Screen({ eq, st, scale, onArm, onConfirm, onCancel, setTab, toggleSettings, inert }) {
  const { on, pending, armed, tick, tab, settings } = st
  const tabs = [['metrologia', 'Metrología', ICONS.gauge], ['eventos', 'Eventos', ICONS.history], ['senales', 'Estados lógicos', ICONS.activity], ...(eq.hours ? [['horas', 'Horas', ICONS.clock]] : [])]
  const canOn = !on && !pending
  const canOff = on && !pending

  return (
    <div className="ad-app" style={{ zoom: scale }} inert={inert}>
      <div className="ad-sb"><span>10:24</span><span>● ● ●</span></div>
      <div className="ad-head">
        <span className="ad-head-acc" />
        <span className="ad-back" aria-hidden="true"><Ico d={ICONS.back} size={16} /></span>
        <span className="ad-ico"><Ico d={ICONS.cpu} size={16} /></span>
        <span className="ad-id"><b>{eq.name}<Ico d={ICONS.down} size={13} /></b><small>Planta Norte · {eq.kind}</small></span>
        <span className="ad-badge"><i />OK</span>
      </div>

      <div className="ad-shell">
        <div className="ad-card">
          <span className="ad-card-acc" />
          <CornerTicks />
          <div className={`ad-strip${armed !== null ? ' armed' : ''}`}>
            <StatusHero eq={eq} on={on} pending={pending} />
            <div className="ad-cmds">
              <Mando variant="marcha" label={eq.onCmd} actionable={canOn} disabled={!canOn} armed={armed === true} onClick={() => onArm(true)} />
              <Mando variant="parada" label={eq.offCmd} actionable={canOff} disabled={!canOff} armed={armed === false} onClick={() => onArm(false)} />
              {eq.fault && <span className="ad-sep"><Mando variant="falla" label={eq.fault} disabled /></span>}
            </div>
            <div className="ad-sig">
              <span><i />{eq.signals}</span>
              <button type="button" className="ad-txt" onClick={() => setTab('senales')}>Ver todos →</button>
            </div>
            <div className="ad-meta">{eq.meta.map(([k, v]) => <span key={k}><span>{k}</span><b>{v}</b></span>)}</div>
            {armed !== null && (
              <SlideToConfirm label={armed ? eq.onCmd : eq.offCmd} color={armed ? MANDO.marcha : MANDO.parada} onConfirm={onConfirm} onCancel={onCancel} />
            )}
            {tick && <Tick />}
          </div>
          {eq.settings && (
            <div className="ad-set">
              <button type="button" aria-expanded={settings} onClick={toggleSettings}>
                <Ico d={ICONS.sliders} size={15} className="ad-acc-c" /><span>Ajustes</span>
                <Ico d={ICONS.down} size={15} className="ad-chev" />
              </button>
              {settings && (
                <div className="ad-set-body">
                  {[['Recierre (79)', 'ON'], ['Sobrecorriente (50/51)', 'ON'], ['Falla a tierra (EF)', 'ON'], ['Grupo activo', '1']].map(([k, v]) => (
                    <span key={k}><span>{k}</span><b>{v}</b></span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="ad-tabs" role="tablist" aria-label="Secciones del equipo">
          {tabs.map(([id, label, icon]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
              <Ico d={icon} size={17} />{label}
            </button>
          ))}
        </div>

        <div className="ad-body" role="tabpanel">
          {tab === 'metrologia' && (
            <>
              <div className="ad-heroes">{eq.hero.map(([k, v, u]) => <div key={k}><small>{k}</small><span><b>{v}</b>{u && <em>{u}</em>}</span></div>)}</div>
              <div className="ad-rows">{eq.rows.map(([k, v, u]) => <div key={k}><span>{k}</span><b>{v}</b><em>{u}</em></div>)}</div>
            </>
          )}
          {tab === 'eventos' && <div className="ad-ev">{eq.events.map(([h, e]) => <div key={h + e}><span>{h}</span><b>{e}</b></div>)}</div>}
          {tab === 'senales' && <div className="ad-st">{eq.states.map(([k, v]) => <div key={k}><i />{k}<b>{v}</b></div>)}</div>}
          {tab === 'horas' && <Hours />}
        </div>
      </div>
    </div>
  )
}

export default function AppDemo() {
  const reduce = useReducedMotion()
  const track = useRef(null)
  const timers = useRef([])
  const [cur, setCur] = useState(0)
  const [scale, setScale] = useState(1)
  const [st, setSt] = useState(() => EQUIPOS.map((e) => ({ on: e.on, pending: false, armed: null, tick: false, tab: 'metrologia', settings: false })))
  const [log, setLog] = useState('Última orden: etapa 3 conectada desde la app, 09:58.')

  const patch = (i, p) => setSt((s) => s.map((x, k) => (k === i ? { ...x, ...p } : x)))
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // Escala: las pantallas miden 360 px como en un teléfono; se achican al ancho del marco.
  useEffect(() => {
    const el = track.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / APP_W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Pantalla visible (al deslizar con el dedo o con las flechas).
  useEffect(() => {
    const el = track.current
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setCur(Number(e.target.dataset.i)) }), { root: el, threshold: 0.6 })
    ;[...el.children].forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [])

  const go = (k) => {
    const n = (k + EQUIPOS.length) % EQUIPOS.length
    const el = track.current
    el.scrollTo({ left: el.children[n].offsetLeft, behavior: reduce ? 'auto' : 'smooth' })
    setCur(n)
  }

  const confirm = (i) => {
    const eq = EQUIPOS[i]
    const target = st[i].armed
    patch(i, { armed: null, pending: true })
    setLog(`Orden enviada a ${eq.n}…`)
    const wait = reduce ? 0 : 1400
    timers.current.push(setTimeout(() => {
      patch(i, { on: target, pending: false, tick: true })
      setLog(`Listo: ${eq.n} quedó ${eq.done[target ? 1 : 0]}. Orden tuya, ${hhmm()}.`)
      timers.current.push(setTimeout(() => patch(i, { tick: false }), reduce ? 600 : 1600))
    }, wait))
  }

  return (
    <div className="ad">
      <div className="phone ad-phone">
        <div className="screen">
          <span className="island" aria-hidden="true" />
          <div
            className="ad-track" ref={track} tabIndex={0}
            role="region" aria-roledescription="carrusel" aria-label="Pantallas de la app de isOnDu, con datos de ejemplo"
            onKeyDown={(e) => {
              if (e.target !== e.currentTarget) return
              if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1) }
              if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1) }
            }}
          >
            {EQUIPOS.map((eq, i) => (
              <div key={eq.id} className="ad-slide" data-i={i} role="group" aria-roledescription="pantalla" aria-label={`${i + 1} de ${EQUIPOS.length}: ${eq.name}`}>
                <Screen
                  eq={eq} st={st[i]} scale={scale} inert={i !== cur}
                  onArm={(target) => patch(i, { armed: target })}
                  onConfirm={() => confirm(i)}
                  onCancel={() => patch(i, { armed: null })}
                  setTab={(tab) => patch(i, { tab })}
                  toggleSettings={() => patch(i, { settings: !st[i].settings })}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="ad-nav">
        <button type="button" className="ad-arrow" aria-label="Pantalla anterior" onClick={() => go(cur - 1)}><Ico d={ICONS.back} size={20} /></button>
        <div className="ad-dots">
          <span className="ad-now" aria-live="polite">{EQUIPOS[cur].kind}</span>
          <span className="ad-dotrow">
            {EQUIPOS.map((eq, i) => (
              <button key={eq.id} type="button" aria-label={`Ver ${eq.kind}`} aria-current={i === cur || undefined} onClick={() => go(i)} />
            ))}
          </span>
        </div>
        <button type="button" className="ad-arrow" aria-label="Pantalla siguiente" onClick={() => go(cur + 1)}><Ico d={ICONS.right} size={20} /></button>
      </div>
      <p className="log ad-log" role="status">{log}</p>
    </div>
  )
}
