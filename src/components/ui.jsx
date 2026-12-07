import { useCountUp } from './motion'

// Componentes a nivel de módulo a propósito: la portada se re-renderiza cada
// 2 s con los valores en vivo y no queremos remontar (y re-animar) nada.

export function Emblem({ className = '', style }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden>
      <defs>
        <radialGradient id="emb-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7fb238" />
          <stop offset="100%" stopColor="#3d6b48" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="4 10" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="3" />
      <path d="M100 30 A70 70 0 0 1 170 100" fill="none" stroke="#7fb238" strokeWidth="6" strokeLinecap="round" />
      <circle cx="100" cy="100" r="44" fill="none" stroke="url(#emb-core)" strokeWidth="14" />
      <circle cx="100" cy="100" r="14" fill="#7fb238" />
    </svg>
  )
}

export function Logo({ size = 28, label = true }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden>
        <rect width="32" height="32" rx="8" fill="#0e1310" />
        <circle cx="16" cy="16" r="7" fill="none" stroke="#7fb238" strokeWidth="3" />
        <circle cx="16" cy="16" r="2.5" fill="#7fb238" />
      </svg>
      {label && (
        <span className="text-[15px] font-extrabold tracking-tight">
          is<span className="text-accent">On</span>Du
        </span>
      )}
    </span>
  )
}

export function Dot({ className = 'bg-accent' }) {
  return <span className={`pulse-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full ${className}`} />
}

export function Kicker({ children, gold = false }) {
  return (
    <p className={`mb-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.15em] ${gold ? 'text-gold' : 'text-accent'}`}>
      {children}
    </p>
  )
}

// Tarjeta que se eleva y toma el color de acento (o dorado) al pasar el mouse.
export function HoverCard({ children, gold = false, className = '' }) {
  const glow = gold
    ? 'hover:border-gold hover:shadow-[0_16px_32px_rgba(201,162,39,0.14)]'
    : 'hover:border-accent hover:shadow-[0_16px_32px_var(--accent-line)]'
  return (
    <div className={`group rounded-[14px] border border-line bg-card transition duration-250 hover:-translate-y-[5px] ${glow} ${className}`}>
      {children}
    </div>
  )
}

export function StatCard({ to, suffix = '', display, label, active }) {
  const val = useCountUp(to, active)
  const shown = display ?? `${to < 0 ? '−' : ''}${Math.abs(val)}${suffix}`
  return (
    <HoverCard className="px-5 py-[22px] text-center">
      <p className="mb-1 font-mono text-[32px] font-extrabold tracking-tight text-accent">{shown}</p>
      <p className="text-xs font-semibold text-muted">{label}</p>
    </HoverCard>
  )
}

export function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <HoverCard className="h-full px-5 py-[22px]">
      <div className="mb-3.5 flex h-[34px] w-[34px] items-center justify-center rounded-[9px] border border-accent-line bg-accent-bg text-accent transition duration-250 group-hover:bg-accent group-hover:text-white">
        <Icon size={16} />
      </div>
      <p className="mb-[7px] text-sm font-bold">{title}</p>
      <p className="text-[13px] leading-[1.7] text-muted">{desc}</p>
    </HoverCard>
  )
}

export function MiniWidget({ title, value, unit, color }) {
  return (
    <div className="rounded-[10px] border border-line bg-card/95 px-3.5 py-3 backdrop-blur">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[9px] font-extrabold uppercase tracking-[0.12em] text-muted">{title}</span>
        <Dot className="bg-ok" />
      </div>
      <p className="font-mono text-xl font-bold" style={{ color }}>
        {value} <span className="text-[11px] font-normal text-muted">{unit}</span>
      </p>
    </div>
  )
}
