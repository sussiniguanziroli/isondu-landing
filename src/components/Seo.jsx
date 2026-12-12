// Título y descripción de cada página. React 19 los sube solo al <head>.
const SITE = 'isOnDu'

export default function Seo({ title, description }) {
  const full = title ? `${title} · ${SITE}` : `${SITE} · Tu tablero eléctrico, en el celular`
  return (
    <>
      <title>{full}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={full} />
      {description && <meta property="og:description" content={description} />}
    </>
  )
}
