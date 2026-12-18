// Genera las hojas de datos PDF de los equipos a partir de src/data/content.js.
// Uso:  npm run datasheets              -> todos los equipos que ya tienen ilustración en public/
//       npm run datasheets -- yvy-id    -> solo los ids indicados
// Salida: public/datasheets/<id>.pdf (el botón de la ficha lo descarga cuando `datasheet` no es null).
//
// Requiere: npm install (playwright y @fontsource/manrope están en devDependencies)
//           y una vez: npx playwright install chromium
import { readFile, writeFile, mkdir, access } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'
import { chromium } from 'playwright'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { models, services } = await import(pathToFileURL(join(root, 'src/data/content.js')).href)
const { art } = await import(pathToFileURL(join(root, 'src/data/art.js')).href)

const VERSION = 'v1.0'
const FECHA = new Intl.DateTimeFormat('es-AR', { month: 'long', year: 'numeric' }).format(new Date())
const AÑO = new Date().getFullYear()

const exists = (p) => access(p).then(() => true, () => false)
const reg = (t) => t.replace(/®/g, '<sup style="font-size:.45em;vertical-align:super;line-height:0">®</sup>')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const font = async (w) => (await readFile(join(root, `node_modules/@fontsource/manrope/files/manrope-latin-${w}-normal.woff2`))).toString('base64')

const LOGO = `<svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect x="0.5" y="0.5" width="31" height="31" rx="7.5" fill="#0e130f" stroke="#2c4a35"/><circle cx="16" cy="16" r="8.2" fill="none" stroke="#84b041" stroke-width="3.4"/><circle cx="16" cy="16" r="3.4" fill="#84b041"/></svg>`

function html(m, img, fonts) {
  const works = m.works.map((id) => models.find((x) => x.id === id)).filter(Boolean)
  const svcs = m.services.map((n) => services.find((s) => s.name === n)).filter(Boolean)
  const code = `DS-${m.code.toUpperCase()}`
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
${[500, 600, 700, 800].map((w) => `@font-face{font-family:Manrope;font-weight:${w};src:url(data:font/woff2;base64,${fonts[w]}) format('woff2')}`).join('\n')}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font:500 9.6pt/1.45 Manrope,sans-serif;color:#1d2a21;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;overflow:hidden;padding:14mm 15mm 22mm;position:relative}
header{display:flex;align-items:center;justify-content:space-between;padding-bottom:5mm;border-bottom:1.5pt solid #122e1c}
.brand{display:flex;align-items:center;gap:8px;font:800 17pt Manrope;letter-spacing:-.03em;color:#122e1c}
.brand em{font-style:normal;color:#5f8f2c}
.doc{text-align:right;font-size:8pt;color:#5a675e;line-height:1.35}
.doc b{display:block;font:800 10pt Manrope;color:#122e1c;letter-spacing:.04em;text-transform:uppercase}
.hero{display:grid;grid-template-columns:78mm 1fr;gap:8mm;margin-top:6mm;align-items:stretch}
.shot{border-radius:5mm;background:radial-gradient(60% 70% at 50% 60%,#2e5a3a 0,transparent 70%),#102818;display:grid;place-items:center;padding:4mm;min-height:62mm}
.shot{overflow:hidden}.shot svg{width:100%;height:auto;max-height:70mm;transform:scale(1.5)}.shot img{width:100%;height:auto;max-height:66mm;object-fit:contain;filter:drop-shadow(0 4mm 5mm rgba(0,0,0,.45))}
.mcode{margin-left:2.5mm;font:700 7pt Manrope;letter-spacing:.06em;color:#8a968d}
.chip{display:inline-block;font:800 7.5pt Manrope;letter-spacing:.08em;text-transform:uppercase;color:#3d6b48;background:#eef4e2;border-radius:99px;padding:1.2mm 3mm}
h1{font:800 22pt/1.08 Manrope;letter-spacing:-.02em;margin:3mm 0 1.5mm;color:#122e1c}
.for{color:#5a675e;font-weight:700;margin:0 0 3mm}
.lead{font-size:10.4pt;margin:0 0 4mm}
.hl{display:flex;flex-wrap:wrap;gap:2mm;margin:0 0 4mm;padding:0;list-style:none}
.hl li{font:700 8.4pt Manrope;border:1pt solid #c9d6c2;border-radius:99px;padding:1mm 3mm;color:#26332a}
h2{font:800 11pt Manrope;color:#122e1c;margin:0 0 2.5mm;letter-spacing:-.01em}
.ticks{margin:0;padding:0;list-style:none;display:grid;gap:1.4mm}
.ticks li{padding-left:5mm;position:relative}
.ticks li::before{content:"";position:absolute;left:0;top:1.5mm;width:2.4mm;height:2.4mm;border-radius:50%;background:#84b041}
.specs{margin-top:6mm;columns:2;column-gap:7mm}
table{width:100%;border-collapse:collapse;break-inside:avoid;margin:0 0 4mm}
caption{text-align:left;font:800 8pt Manrope;letter-spacing:.08em;text-transform:uppercase;color:#3d6b48;padding:0 0 1.5mm;border-bottom:1pt solid #122e1c}
th,td{text-align:left;vertical-align:top;padding:1.15mm 0;border-bottom:.6pt solid #dbe3d6}
th{font-weight:600;color:#5a675e;width:42%;padding-right:3mm}
td{font-weight:700}
.rel{display:grid;grid-template-columns:1fr 1fr;gap:7mm;margin-top:2mm;break-inside:avoid}
.rel ul{margin:0;padding:0;list-style:none;display:grid;gap:1.6mm}
.rel li b{display:block;font-weight:800}
.rel li span{color:#5a675e;font-size:8.6pt}
.note{margin:0 0 4mm;padding:2.4mm 3.4mm;border-radius:3mm;background:#eef4e2;font-size:8.6pt;line-height:1.4}
footer{position:absolute;left:15mm;right:15mm;bottom:9mm;display:flex;justify-content:space-between;gap:8mm;font-size:6.8pt;line-height:1.4;color:#7a857d;border-top:.6pt solid #dbe3d6;padding-top:2.5mm}
footer b{color:#3d6b48}
</style></head><body><div class="page">
<main class="c">
<header>
  <div class="brand">${LOGO}<span>is<em>On</em>Du</span></div>
  <div class="doc"><b>Hoja de datos</b>${code} · ${VERSION} · ${esc(FECHA)}</div>
</header>
<section class="hero">
  <div class="shot">${img}</div>
  <div>
    <span class="chip">${m.cat === 'gateway' ? 'Gateway' : 'Accesorio'}</span>${m.name.includes(m.code) ? '' : `<span class="mcode">Modelo ${esc(m.code)}</span>`}
    <h1>${reg(esc(m.fullName || m.name))}</h1>
    <p class="for">Para ${esc(m.for.toLowerCase())}</p>
    <p class="lead">${esc(m.text)}</p>
    <ul class="hl">${m.specs.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
    ${m.note ? `<p class="note">${esc(m.note)}</p>` : ''}
    <h2>Para qué sirve</h2>
    <ul class="ticks">${m.purpose.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
  </div>
</section>
<section class="specs">
${m.groups.map(([g, rows]) => `<table><caption>${esc(g)}</caption><tbody>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>`).join('\n')}
</section>
<section class="rel">
  <div><h2>Funciona con</h2><ul>${works.map((w) => `<li><b>${reg(esc(w.fullName || w.name))}</b><span>${esc(w.for)}</span></li>`).join('')}${m.existing ? `<li><b>Y con lo que ya tenés</b><span>${esc(m.existing)}</span></li>` : ''}</ul></div>
  <div><h2>Servicios que lo acompañan</h2><ul>${svcs.map((s) => `<li><b>${esc(s.name)}</b><span>${esc(s.mode)}</span></li>`).join('')}</ul></div>
</section>
</main>
<footer>
  <span>© ${AÑO} <b>isOnDu</b>. Todos los derechos reservados. Los valores indicados son típicos y pueden variar según la versión del equipo entregado. Las especificaciones pueden cambiar sin previo aviso. La instalación debe realizarla personal idóneo según la reglamentación eléctrica vigente.</span>
  <span style="white-space:nowrap">${code} ${VERSION}</span>
</footer>
</div></body></html>`
}

const only = process.argv.slice(2)
const fonts = Object.fromEntries(await Promise.all([500, 600, 700, 800].map(async (w) => [w, await font(w)])))
await mkdir(join(root, 'public/datasheets'), { recursive: true })
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
const page = await browser.newPage()
for (const m of models) {
  if (only.length && !only.includes(m.id)) continue
  const file = join(root, 'public', m.img)
  let img
  if (await exists(file) && file.endsWith('.svg')) img = await readFile(file, 'utf8')
  else if (await exists(file)) img = `<img src="data:image/${file.split('.').pop()};base64,${(await readFile(file)).toString('base64')}" alt="">`
  else if (only.includes(m.id)) img = art[m.kind]
  else { console.log(`· ${m.id}: sin ilustración en public/${m.img}, se saltea`); continue }
  await page.setContent(html(m, img, fonts), { waitUntil: 'load' })
  // Si el contenido no entra en una página, se achica un poco (nunca menos de 82 %).
  await page.evaluate(() => {
    const c = document.querySelector('.c'), f = document.querySelector('footer')
    for (let k = 1; k >= 0.82; k -= 0.02) {
      c.style.zoom = k
      if (c.getBoundingClientRect().bottom <= f.getBoundingClientRect().top - 8) break
    }
  })
  const out = join(root, 'public/datasheets', `${m.id}.pdf`)
  await writeFile(out, await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true }))
  console.log(`✓ public/datasheets/${m.id}.pdf`)
}
await browser.close()
