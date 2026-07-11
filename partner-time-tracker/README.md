# Nosotros · Tiempo

PWA para trackear en qué se va el tiempo de tu pareja: contigo, en el trabajo, y en otras cosas. Categorías personalizables.

## Archivos

- `index.html`, `styles.css`, `app.js`: la app.
- `manifest.json`, `service-worker.js`, `icon.svg`: soporte PWA (instalable, offline).

## Uso

- **Hoy**: inicia/detén un cronómetro por categoría, o agrega tiempo manualmente. Ve el resumen del día en un donut con porcentajes.
- **Historial**: entradas de los últimos 7/30 días o todo el historial. Toca una entrada para editarla o borrarla.
- **Stats**: barra apilada de los últimos 7 días y resumen del mes actual.
- **Categorías**: agrega, edita o elimina categorías (nombre, emoji, color). Viene con Conmigo / Trabajo / Otros por defecto.

Los datos se guardan solo en `localStorage` del navegador (sin backend). Para publicar, sube esta carpeta a Netlify o GitHub Pages como sitio estático.
