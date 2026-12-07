// Plataforma IOTadmin Panel. La raíz muestra el login si no hay sesión
// y entra directo al panel si ya la hay. Se puede pisar con VITE_PLATFORM_URL.
export const PLATFORM_URL = import.meta.env.VITE_PLATFORM_URL || 'https://sflightbug.com'

// Canales para solicitar una demo técnica.
// PLACEHOLDERS: completar `value` y `href` cuando se definan los contactos.
// Mientras `href` sea null, la tarjeta se muestra como "a definir".
export const CONTACTS = [
  { id: 'email', value: null, href: null },     // ej: 'demos@isondu.com' → 'mailto:demos@isondu.com'
  { id: 'whatsapp', value: null, href: null },  // ej: '+54 9 ...'       → 'https://wa.me/549...'
  { id: 'phone', value: null, href: null },     // ej: '+54 ...'         → 'tel:+54...'
]
