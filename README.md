# Landing de isOnDu (React + Vite)

Primera versión aprobada de la landing de isOnDu (antes SF LightBug), pasada a React.

## Cómo correrla

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run build    # genera la versión final en dist/
npm run preview  # sirve dist/ para revisarla
```

## Estructura

```
src/
  App.jsx                 orden de las secciones
  main.jsx                punto de entrada
  styles.css              estilos globales (paleta, tipografía Manrope, layout)
  hooks.js                useLiveKw (consumo en vivo), useReveal (animación al hacer scroll)
  components/
    Header.jsx            logo y menú
    Hero.jsx              tablero + celular con valores sincronizados
    Steps.jsx             los tres pasos
    AppScreens.jsx        lo que se ve en la app
    Control.jsx           maniobras remotas: abrir/cerrar, marcha/parada, conectar/desconectar
    Support.jsx           botón de ayuda y formas de soporte
    UseCases.jsx          plantas, cooperativas, casas
    Device.jsx            el equipo
    Faq.jsx               preguntas rápidas desplegables
    Contact.jsx           formulario de demo (todavía no envía)
    Footer.jsx
    Logo.jsx, Illustration.jsx
  assets/illustrations/   ilustraciones SVG (gateway, tablero, planta, cooperativa, hogar)
```

## Colores

| Uso | Color |
| --- | --- |
| Verde profundo (fondos) | `#122e1c` |
| Verde medio | `#3d6b48` |
| Lima (acciones) | `#a8c93a` |
| Verde del logo | `#84b041` |
| Papel | `#f4f7ea` |
| Alarmas | `#c8281c` |

Las variables están al principio de `src/styles.css`, con versión para modo oscuro.

## Pendiente

- Conectar el formulario de demo a un destino real (`Contact.jsx`, función `onSubmit`).
- Los valores de las pantallas son de ejemplo.

## Deploy

Netlify con `netlify.toml` (build `npm run build`, publica `dist/`).

La versión anterior (Tailwind, ES/EN) quedó en el commit `116324a` y en la carpeta `../isondu-landing-respaldo-2026-12-09`.
