# Hábito

App móvil/PWA de hábitos, agua, proteína y estadísticas.

## Archivos principales

- `index.html`: app completa con estilos y JavaScript integrados.
- `manifest.json`: configuración PWA.
- `service-worker.js`: cache básico offline.
- `assets/icons/`: iconos finales del branding.
- `icon-1024.png`, `icon-512.png`, `icon-192.png`, `apple-touch-icon.png`: app icons finales.

## Publicar en Netlify

Arrastra el ZIP `habito-netlify-final.zip` en Netlify usando **Add new site > Deploy manually**.

## Publicar en GitHub Pages

Sube todos los archivos de este ZIP a la raíz del repositorio y activa Pages desde **Settings > Pages > Deploy from branch > main / root**.

## Notas

- La app guarda primero en `localStorage`.
- El botón **Guardar y sincronizar** queda al final de la app.
- Las alarmas funcionan mientras la app está abierta o activa. En iPhone, las notificaciones exactas en segundo plano dependen de las limitaciones del navegador/PWA.
