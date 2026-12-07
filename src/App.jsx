import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Globe, Sun, Moon, Clock, Database, Zap, MapPin, ShieldAlert, Radio, Mail, MessageCircle, Phone } from 'lucide-react'
import { TRANSLATIONS } from './i18n'
import { PLATFORM_URL, CONTACTS } from './config'
import useTheme from './hooks/useTheme'
import { Reveal, usePointerTilt } from './components/motion'
import { Logo, Emblem, Dot, Kicker, HoverCard, StatCard, FeatureCard, MiniWidget } from './components/ui'

const CONTACT_ICONS = { email: Mail, whatsapp: MessageCircle, phone: Phone }
const BARS = [40, 60, 45, 70, 85, 60, 75, 50, 90, 65, 55, 80, 70, 60, 75, 85, 50, 65]
const iconBtn =
  'flex h-8 shrink-0 items-center justify-center gap-1 rounded-lg border border-line text-muted transition hover:border-accent-line hover:bg-accent-bg hover:text-accent'

export default function App() {
  const { isDark, toggle } = useTheme()
  const [lang, setLang] = useState('es')
  const [demo, setDemo] = useState({ temp: '45.0', power: 120, kwh: 1500 })
  const heroRef = useRef(null)
  const tilt = usePointerTilt(heroRef)
  const t = TRANSLATIONS[lang]

  useEffect(() => { document.documentElement.lang = lang }, [lang])

  useEffect(() => {
    const id = setInterval(() => {
      setDemo({
        temp: (40 + Math.random() * 15).toFixed(1),
        power: Math.floor(100 + Math.random() * 50),
        kwh: Math.floor(1450 + Math.random() * 100),
      })
    }, 2000)
    return () => clearInterval(id)
  }, [])

  const feats = [
    { icon: Clock, title: t.feat_realtime, desc: t.feat_realtime_desc },
    { icon: Globe, title: t.feat_remote, desc: t.feat_remote_desc },
    { icon: Database, title: t.feat_history, desc: t.feat_history_desc },
    { icon: Zap, title: t.feat_alerts, desc: t.feat_alerts_desc },
  ]
  const stats = [
    { to: 100, suffix: '%', label: t.stat_1_label },
    { display: t.stat_2_value, label: t.stat_2_label },
    { to: -60, suffix: '%', label: t.stat_3_label },
  ]

  return (
    <>
      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b border-line bg-nav backdrop-blur-lg">
        <div className="mx-auto flex h-[52px] max-w-[1120px] items-center justify-between px-5">
          <a href="#top"><Logo /></a>
          <div className="flex items-center gap-1.5">
            <a href="#servicios" className="mr-2 hidden text-[13px] font-semibold text-muted hover:text-accent sm:block">
              {t.nav_services}
            </a>
            <a href="#contacto" className="mr-3 hidden text-[13px] font-semibold text-muted hover:text-accent sm:block">
              {t.nav_contact}
            </a>
            <button onClick={toggle} className={`${iconBtn} w-8`} aria-label="Cambiar tema">
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <button
              onClick={() => setLang((l) => (l === 'es' ? 'en' : 'es'))}
              className={`${iconBtn} px-2 font-mono text-[11px] font-bold`}
              aria-label="Cambiar idioma"
            >
              <Globe size={12} /> <span className="hidden min-[480px]:inline">{lang.toUpperCase()}</span>
            </button>
            <a
              href={PLATFORM_URL}
              className="flex items-center gap-1 whitespace-nowrap rounded-[9px] bg-accent px-4 py-[7px] text-[13px] font-bold text-white transition hover:opacity-85"
            >
              {t.nav_login} <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </nav>

      <main id="top">
        {/* HERO */}
        <section
          ref={heroRef}
          className="mx-auto grid max-w-[1120px] items-center gap-10 px-5 pb-14 pt-12 md:grid-cols-2 md:gap-16 md:px-6 md:pb-16 md:pt-[72px]"
        >
          <div>
            <div className="mb-[22px] inline-flex items-center gap-[7px] rounded-full border border-accent-line bg-accent-bg px-3 py-[5px]">
              <Dot />
              <span className="text-[11px] font-bold tracking-wide text-accent">{t.hero_badge}</span>
            </div>
            <h1 className="text-[28px] font-extrabold leading-[1.1] tracking-[-0.02em] min-[480px]:text-[32px] md:text-[46px]">
              {t.hero_title}
              <span className="mt-1.5 block text-accent">{t.hero_accent}</span>
            </h1>
            <p className="mb-9 mt-[22px] max-w-[480px] text-sm leading-[1.75] text-muted md:text-[15px]">{t.hero_desc}</p>
            <div className="flex flex-col gap-2.5 md:max-w-[340px]">
              <a
                href={PLATFORM_URL}
                className="flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_8px_24px_var(--accent-line)] transition hover:-translate-y-px hover:opacity-90"
              >
                {t.cta_primary} <ArrowRight size={16} />
              </a>
              <a
                href="#contacto"
                className="flex items-center justify-center rounded-xl border border-line px-6 py-2.5 text-[13px] font-semibold text-muted transition hover:border-accent-line hover:text-accent"
              >
                {t.cta_secondary}
              </a>
            </div>
          </div>

          {/* Escenario: emblema detrás, panel delante, ambos con parallax */}
          <div className="relative isolate min-h-[260px] [perspective:1100px]">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-x-[22%] -inset-y-[28%] -z-10"
              style={{ background: 'radial-gradient(circle at 62% 38%, var(--glow) 0%, transparent 62%)' }}
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <Emblem
                className="drift w-[74%] text-fg md:w-[96%]"
                style={{
                  transform: `translate3d(${tilt.x * 26}px, ${tilt.y * 26}px, 0) rotateY(${tilt.x * 12}deg) rotateX(${-tilt.y * 12}deg)`,
                  transition: 'transform 0.35s cubic-bezier(.22,.61,.36,1)',
                  filter: 'drop-shadow(0 26px 60px var(--glow))',
                  opacity: 0.85,
                }}
              />
            </div>

            <div
              className="relative hidden md:block"
              style={{
                transform: `translate3d(${tilt.x * -14}px, ${tilt.y * -14}px, 0) rotateY(${tilt.x * -7}deg) rotateX(${tilt.y * 7}deg)`,
                transition: 'transform 0.35s cubic-bezier(.22,.61,.36,1)',
              }}
            >
              <div className="rounded-[18px] border border-[#2d2f2a] bg-[#151713] p-3.5 shadow-[0_32px_80px_rgba(0,0,0,0.35)]">
                <div className="mb-3 flex items-center gap-1.5 border-b border-white/5 pb-2.5">
                  {['#ef4444', '#f59e0b', '#10b981'].map((c) => (
                    <span key={c} className="h-[9px] w-[9px] rounded-full" style={{ backgroundColor: c }} />
                  ))}
                  <span className="ml-1 font-mono text-[10px] text-[#8a8a85]">{t.widget_title.toLowerCase()}</span>
                </div>
                <div className="mb-2 grid grid-cols-2 gap-2">
                  <MiniWidget title={t.widget_temp} value={demo.temp} unit="°C" color={isDark ? '#f87171' : '#ef4444'} />
                  <MiniWidget title={t.widget_power} value={demo.power} unit="kW" color={isDark ? '#34d399' : '#10b981'} />
                </div>
                <div className="rounded-[10px] border border-line bg-card/95 px-3.5 py-3">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="font-mono text-[9px] font-extrabold uppercase tracking-[0.12em] text-muted">{t.widget_hist}</span>
                    <span className="font-mono text-[13px] font-bold text-accent">{demo.kwh} kWh</span>
                  </div>
                  <div className="flex h-[52px] items-end gap-[3px]">
                    {BARS.map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-[3px] bg-accent" style={{ height: `${h}%`, opacity: 0.3 + (i / 17) * 0.7 }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="mx-auto grid max-w-[1120px] gap-2.5 px-5 pb-14 md:grid-cols-3 md:gap-4 md:px-6 md:pb-[72px]">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              {(visible) => <StatCard {...s} active={visible} />}
            </Reveal>
          ))}
        </section>

        {/* FEATURES */}
        <section id="servicios" className="scroll-mt-14 border-y border-line bg-section px-5 py-14 md:px-6 md:py-20">
          <div className="mx-auto max-w-[1120px]">
            <Reveal>
              <div className="mb-12 text-center">
                <Kicker>{t.feats_kicker}</Kicker>
                <h2 className="text-2xl font-extrabold tracking-[-0.01em] md:text-[30px]">{t.feats_title}</h2>
              </div>
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-[18px] lg:grid-cols-4">
              {feats.map((f, i) => (
                <Reveal key={f.title} delay={i * 90}>
                  <FeatureCard {...f} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ENTORNOS CRÍTICOS */}
        <section className="px-5 py-14 md:px-6 md:py-[88px]">
          <div className="mx-auto max-w-[1120px]">
            <Reveal>
              <div className="mb-10">
                <Kicker gold>{t.critical_kicker}</Kicker>
                <h2 className="text-2xl font-extrabold tracking-[-0.01em] md:text-[30px]">{t.critical_title}</h2>
              </div>
            </Reveal>
            <div className="grid gap-3.5 md:grid-cols-2 md:gap-5">
              <Reveal x={-16}>
                <HoverCard className="border-b-[3px] border-b-accent px-[26px] py-7">
                  <div className="mb-3.5 flex items-center gap-[9px]">
                    <ShieldAlert size={18} className="text-accent" />
                    <p className="text-base font-bold">{t.critical_1_title}</p>
                  </div>
                  <p className="text-sm leading-[1.75] text-muted">{t.critical_1_desc}</p>
                </HoverCard>
              </Reveal>
              <Reveal x={16} delay={90}>
                <HoverCard gold className="border-b-[3px] border-b-gold px-[26px] py-7">
                  <div className="mb-3.5 flex items-center gap-[9px]">
                    <Radio size={18} className="text-gold" />
                    <p className="text-base font-bold">{t.critical_2_title}</p>
                  </div>
                  <p className="text-sm leading-[1.75] text-muted">{t.critical_2_desc}</p>
                </HoverCard>
              </Reveal>
            </div>
          </div>
        </section>

        {/* UX / SIMPLEZA */}
        <section className="border-y border-line bg-section">
          <div className="mx-auto grid max-w-[1120px] items-center gap-8 px-5 py-14 md:grid-cols-2 md:gap-14 md:px-6 md:py-[88px]">
            <Reveal x={-24} y={0} className="order-2 md:order-1">
              <div className="relative overflow-hidden rounded-2xl border border-line bg-card p-6">
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage: 'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <div className="relative">
                  <div className="mb-5 flex items-center gap-[7px]">
                    <MapPin size={14} className="text-accent" />
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.12em] text-muted">{t.ux_widget_label}</span>
                  </div>
                  <div className="relative flex h-40 items-center justify-center">
                    <span className="pulse-dot absolute h-16 w-16 rounded-full border border-accent-line bg-accent-bg" />
                    <span className="relative h-4 w-4 rounded-full border-[3px] border-card bg-accent shadow-[0_0_0_2px_var(--accent)]" />
                  </div>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="font-mono text-[26px] font-extrabold text-accent">{t.ux_widget_value}</span>
                    <span className="text-xs text-muted">{t.ux_widget_caption}</span>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal x={24} y={0} delay={100} className="order-1 md:order-2">
              <Kicker>{t.ux_kicker}</Kicker>
              <h2 className="mb-4 text-2xl font-extrabold tracking-[-0.01em] md:text-[30px]">{t.ux_title}</h2>
              <p className="mb-5 text-[15px] leading-[1.8] text-muted">{t.ux_desc}</p>
              <p className="border-l-2 border-accent pl-3.5 text-[15px] font-semibold italic text-accent">{t.ux_quote}</p>
            </Reveal>
          </div>
        </section>

        {/* DEMO TÉCNICA + PLATAFORMA */}
        <section id="contacto" className="scroll-mt-14 px-5 py-14 md:px-6 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <Reveal>
              <div className="mx-auto mb-10 max-w-[560px] text-center">
                <Kicker>{t.cta_now_kicker}</Kicker>
                <h2 className="mb-3.5 text-[26px] font-extrabold tracking-[-0.02em] md:text-[34px]">{t.cta_now}</h2>
                <p className="text-sm leading-[1.75] text-muted">{t.cta_now_desc}</p>
              </div>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-3 sm:gap-[18px]">
              {CONTACTS.map((c, i) => {
                const Icon = CONTACT_ICONS[c.id]
                const body = (
                  <HoverCard gold className="flex h-full items-center gap-3.5 px-5 py-[22px]">
                    <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] border border-gold-line bg-gold-bg text-gold">
                      <Icon size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold">{t[`contact_${c.id}`]}</p>
                      <p className={`truncate text-[13px] ${c.href ? 'text-muted' : 'font-mono text-sub'}`}>{c.value ?? t.contact_tbd}</p>
                    </div>
                  </HoverCard>
                )
                return (
                  <Reveal key={c.id} delay={i * 90}>
                    {c.href ? <a href={c.href} target="_blank" rel="noreferrer" className="block h-full">{body}</a> : body}
                  </Reveal>
                )
              })}
            </div>

            <Reveal delay={150}>
              <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-accent-line bg-accent-bg px-6 py-7 text-center md:flex-row md:px-8 md:text-left">
                <div>
                  <Kicker>{t.platform_kicker}</Kicker>
                  <p className="text-[15px] text-muted">{t.platform_desc}</p>
                </div>
                <a
                  href={PLATFORM_URL}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-[15px] font-bold text-white shadow-[0_8px_24px_var(--accent-line)] transition hover:-translate-y-px hover:opacity-90"
                >
                  {t.cta_primary} <ArrowUpRight size={16} />
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-line px-6 py-6">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3.5">
          <div className="flex items-center gap-2">
            <Logo size={20} label={false} />
            <div>
              <p className="text-xs font-bold">isOnDu</p>
              <p className="text-[10px] text-sub">{t.footer_tag}</p>
            </div>
          </div>
          <p className="text-xs text-sub">© {new Date().getFullYear()} isOnDu · {t.footer}</p>
          <div className="flex items-center gap-1.5">
            <Dot className="bg-ok" />
            <span className="font-mono text-[11px] font-semibold text-ok">{t.system_ok}</span>
          </div>
        </div>
      </footer>
    </>
  )
}
