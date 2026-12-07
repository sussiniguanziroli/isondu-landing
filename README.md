# isOnDu Landing

Landing de servicios y productos de isOnDu (separada de IOTadmin Panel).

Stack: Vite + React + Tailwind CSS 4. Deploy en Netlify (`netlify.toml`).

```bash
npm install
npm run dev     # desarrollo
npm run build   # genera dist/
```

Paleta y tipografía base en `src/index.css` (`@theme`).

## Variables de entorno

- `VITE_PLATFORM_URL` (opcional): URL de la plataforma. Por defecto `https://sflightbug.com`.
- Contactos para demos técnicas: placeholders en `src/config.js` (`CONTACTS`).

## Origen del estilo

Basado en la landing original de IOTadmin Panel (`src/features/landing/pages/LandingPage.jsx`, eliminada en el commit `f0d12a6`): tema claro/oscuro, ES/EN, hero con dashboard en vivo y parallax, contadores, tarjetas con hover y aparición al hacer scroll.
